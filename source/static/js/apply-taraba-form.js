/* =========================================================
   Traction Outsourcing Limited — Taraba State Electricity Regulatory Commission (TSERC) roles Application Form
   Used on the four pages under /apply/taraba/: Chief Executive Officer and the Executive Commissioner roles
   (Legal, Engineering & Standards, Finance & Economic Affairs). Same questions on every page, plus one role question each.
   Needs /js/apply-fields.js loaded first (digits-only phone + PDF check).

   Submits to the SAME Google Apps Script Web App as the other job
   application forms, but with formType "apply-taraba-roles". The script
   files each role on its own tab ("Taraba - CEO", "Taraba - Legal",
   "Taraba - Engineering", "Taraba - Finance") in the same Google Sheet and saves the uploaded
   CV (PDF only) to Google Drive. The role is chosen from the page address below.

   See /docs/apply-form-backend-setup.md for the Apps Script code (it must
   include the "apply-taraba-roles" handler) and how to redeploy.
   ========================================================= */

const TARABA_FORM_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx0ZVyCU3EUcVB4BSzBbV1UIZy0a0ThpmoTk0Up0CeffTmE6QmhWNQR8gLxrojcqpKL/exec";
const ROLE_BY_PATH = {
    "/apply/taraba/chief-executive-officer/": "Chief Executive Officer",
    "/apply/taraba/executive-commissioner-legal/": "Executive Commissioner - Legal",
    "/apply/taraba/executive-commissioner-engineering-standards/": "Executive Commissioner - Engineering & Standards",
    "/apply/taraba/executive-commissioner-finance-economic-affairs/": "Executive Commissioner - Finance & Economic Affairs"
};
const TARABA_ROLE_TITLE = ROLE_BY_PATH[window.location.pathname.replace(/index\.html$/, "")] || "";
const TARABA_MAX_CV_BYTES = 5 * 1024 * 1024; // 5MB
const TARABA_PHONE_DIGITS = 11;

document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('applyForm');
    if (!form) return;

    const submitBtn = form.querySelector('button[type="submit"]');
    const statusEl = document.getElementById('applyFormStatus');
    const successModal = document.getElementById('applyFormSuccessModal');
    const defaultBtnText = submitBtn.innerText;

    if (successModal) {
        successModal.addEventListener('click', function (e) {
            if (e.target === successModal) successModal.close();
        });
        successModal.querySelectorAll('[data-close-success-modal]').forEach(function (btn) {
            btn.addEventListener('click', function () { successModal.close(); });
        });
    }

    function setStatus(message, isError) {
        statusEl.textContent = message;
        statusEl.style.color = isError ? "#c0392b" : "#1e7e34";
    }

    function resetButton() {
        submitBtn.disabled = false;
        submitBtn.innerText = defaultBtnText;
    }

    // Reject anything that isn't a real PDF (or is too big) the moment it is chosen.
    function checkCvFile(file) {
        if (!file) return Promise.resolve("");
        if (file.size > TARABA_MAX_CV_BYTES) {
            return Promise.resolve("Your CV is too large. Please upload a PDF under 5MB.");
        }
        return window.applyFields.isPdf(file).then(function (ok) {
            return ok ? "" : "Only PDF files are accepted. Please upload your CV as a PDF (not a picture or Word document).";
        });
    }

    form.cv.addEventListener('change', function () {
        statusEl.textContent = "";
        const file = form.cv.files[0];
        if (!file) return;
        checkCvFile(file).then(function (problem) {
            if (problem) {
                form.cv.value = "";
                setStatus(problem, true);
            }
        });
    });

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        // Spam guard: hidden trap field + speed check (see /js/form-guard.js).
        if (window.formGuard && window.formGuard.blocked(form, statusEl)) return;

        const cvFile = form.cv.files[0];

        const data = {
            formType: "apply-taraba-roles",
            role: TARABA_ROLE_TITLE,
            sourcePage: window.location.pathname,
            fullName: form.fullName.value.trim(),
            gender: form.gender.value.trim(),
            phone: form.phone.value.trim(),
            email: form.email.value.trim(),
            tarabaIndigene: form.tarabaIndigene.value.trim(),
            yearsExperience: form.yearsExperience.value.trim(),
            currentPosition: form.currentPosition.value.trim().slice(0, 150),
            highestQualification: form.highestQualification.value.trim(),
            roleAnswer: form.roleAnswer.value.trim() // the one question that is different for each role
        };
        if (window.formGuard) Object.assign(data, window.formGuard.fields(form));

        if (!TARABA_ROLE_TITLE) {
            setStatus("This form is not set up for this page. Please refresh and try again.", true);
            return;
        }

        if (!(data.fullName && data.gender && data.phone && data.email
              && data.tarabaIndigene && data.yearsExperience && data.currentPosition.length >= 2
              && data.highestQualification && data.roleAnswer && cvFile)) {
            setStatus("Please fill in every field and attach your CV before submitting.", true);
            return;
        }

        if (!new RegExp('^[0-9]{' + TARABA_PHONE_DIGITS + '}$').test(data.phone)) {
            setStatus("Phone number must be exactly 11 digits, numbers only (e.g. 08052033145).", true);
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) {
            setStatus("Please enter a valid email address.", true);
            return;
        }

        // Legal Executive Commissioner only: the year called to the Bar must be a real year.
        if (TARABA_ROLE_TITLE === "Executive Commissioner - Legal") {
            const yearNum = Number(data.roleAnswer);
            if (!/^[0-9]{4}$/.test(data.roleAnswer) || yearNum < 1970 || yearNum > new Date().getFullYear()) {
                setStatus("Please enter the year you were called to the Bar as four digits (e.g. 2018).", true);
                return;
            }
        }

        submitBtn.disabled = true;
        submitBtn.innerText = "Checking...";
        statusEl.textContent = "";

        checkCvFile(cvFile).then(function (problem) {
            if (problem) {
                form.cv.value = "";
                setStatus(problem, true);
                resetButton();
                return;
            }

            submitBtn.innerText = "Uploading...";
            const reader = new FileReader();

            reader.onload = function () {
                // result looks like "data:application/pdf;base64,JVBERi0xLj..."
                data.cvFileName = cvFile.name;
                data.cvMimeType = "application/pdf";
                data.cvBase64 = reader.result.split(',')[1];

                submitBtn.innerText = "Submitting...";

                fetch(TARABA_FORM_SCRIPT_URL, {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                    body: JSON.stringify(data)
                })
                .then(function () {
                    statusEl.textContent = "";
                    form.reset();
                    resetButton();
                    if (successModal) {
                        successModal.showModal();
                    } else {
                        setStatus("Thank you for your application. We will reach out to qualified candidates.", false);
                    }
                })
                .catch(function () {
                    setStatus("Something went wrong. Please try again or reach us on WhatsApp.", true);
                    resetButton();
                });
            };

            reader.onerror = function () {
                setStatus("We couldn't read your CV file. Please try again.", true);
                resetButton();
            };

            reader.readAsDataURL(cvFile);
        });
    });
});
