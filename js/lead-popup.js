/* =========================================================
   Traction Outsourcing Limited — "Request A Free Consultation" pop-up form
   Used on the service pages whose JSON has a "lead_popup" block
   (Corporate Restructuring, Business Advisory, Startup Structuring,
   home, events, partnerships, Recruitment Services). Any button marked data-open-lead-popup opens it.

   Submits to the SAME Google Apps Script Web App and with the SAME fields
   as the lead form (see /js/lead-form.js), so every enquiry lands on the
   Leads tab of "Traction Outsourcing Leads" and sends the usual email.
   sourcePage is the page the visitor was on, plus " | <subject>" when the
   button names a property, plot or plan (data-popup-subject). Load /js/form-guard.js first.

   EMAIL BOOKINGS: links in Traction Outsourcing emails carry
   ?utm_medium=email&es=<campaign ID>&est=<email subject>&ec=<contact ID>, and the
   "Book a free call" button adds book=1. On arrival the pop-up opens by itself,
   shows "From our email: <subject>", and sourcePage becomes
   "<page> | Email: <subject> | <campaign ID> | <contact ID>" so the email
   system can match the booking to the email and the person. The email details
   are kept for the visit (sessionStorage), so a booking made later on the same
   visit is still credited to the email.

   REAL ESTATE (/real-estate/ pages): the page JSON's lead_popup has a
   "product_page" (House for rent, House for sale, Land for sale), so the
   dialog carries data-lead-sheet="real-estate". Those enquiries go to the
   separate "Traction Properties Leads" sheet (REAL_ESTATE_SCRIPT_URL) with
   five extra fields: section (the part of the page the button was in),
   productPage, productType, productCode (short code, e.g. R-100AB) and
   productName. Company Name is not asked for on those pages.
   Enquiry links: /real-estate/<page>/?enquire=<short code> opens the form
   for that listing straight away (used in llms.txt and listing schema so
   AI assistants can send people to the right form).
   ========================================================= */
(function () {
    var LEAD_FORM_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyeu2T0WE1M-4d2erYY9IUazEKTsWPmuG9cnIYK61PQkdfY8OqvvOTubLFcFJRfdL5iVw/exec";
    // Traction Properties Leads sheet (see docs/real-estate-lead-handler.gs).
    // While empty, real estate enquiries fall back to the main Leads sheet.
    var REAL_ESTATE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzW009rBKYJoN5D2nx04rw9eIivet3vcedJn4cUfaqR0AZb-oZPedHg8vLZx4aIGBUc/exec";

    function $(id) { return document.getElementById(id); }
    var modal = $('leadPopupModal');
    var success = $('leadPopupSuccess');
    var form = $('leadPopupForm');
    if (!modal || !form) return;

    var statusEl = $('leadPopupStatus');
    var submitBtn = $('leadPopupSubmit');
    var defaultBtnText = submitBtn.innerText;
    var subjectEl = $('leadPopupSubject');
    var subject = '';   // what the visitor is enquiring about (a property, plot or plan), if the button says
    var isRealEstate = modal.getAttribute('data-lead-sheet') === 'real-estate';
    var productPage = modal.getAttribute('data-product-page') || '';
    var product = { code: '', type: '', name: '', section: '', area: '' };

    // The part of the page the button sits in: its section heading, or Hero / Menu / Footer.
    function sectionOf(el) {
        var marked = el.closest('[data-lead-section]');
        if (marked) return marked.getAttribute('data-lead-section');
        if (el.closest('.hero, .page-hero')) return 'Hero';
        if (el.closest('.final-cta, .cta-band')) return 'Final call to action';
        if (el.closest('header, nav')) return 'Menu';
        if (el.closest('footer')) return 'Footer';
        var sec = el.closest('section');
        if (!sec) return 'Page';
        var h = sec.querySelector('h1, h2');
        var t = h ? h.innerHTML.replace(/<br\s*\/?>/gi, ' - ').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim() : '';
        return (t || sec.id || 'Page').slice(0, 120);
    }
    function readProduct(opener) {
        var card = opener.closest('[data-property-id]');
        return {
            code: opener.getAttribute('data-product-code') || (card ? card.getAttribute('data-property-id') : '') || '',
            type: opener.getAttribute('data-product-type') || '',
            name: opener.getAttribute('data-product-name') || '',
            area: opener.getAttribute('data-product-area') || '',
            section: sectionOf(opener)
        };
    }

    // ---- Email campaign reference ----
    var EMAIL_KEY = 'toEmailRef';
    function clean(v) { return String(v || '').replace(/\|/g, '-').trim().slice(0, 160); }
    var emailRef = null;
    try {
        var qs = new URLSearchParams(window.location.search);
        if (qs.get('utm_medium') === 'email' && qs.get('es')) {
            emailRef = { id: clean(qs.get('es')), subject: clean(qs.get('est')), contact: clean(qs.get('ec')) };
            sessionStorage.setItem(EMAIL_KEY, JSON.stringify(emailRef));
        } else {
            emailRef = JSON.parse(sessionStorage.getItem(EMAIL_KEY) || 'null');
        }
    } catch (err) { emailRef = null; }
    function emailTag() {
        return emailRef ? ' | Email: ' + (emailRef.subject || emailRef.id) + ' | ' + emailRef.id + ' | ' + (emailRef.contact || '') : '';
    }
    function showSubject(label, text) {
        if (!subjectEl) return;
        subjectEl.textContent = '';
        subjectEl.hidden = !text;
        if (!text) return;
        var b = document.createElement('strong');
        b.textContent = text;
        subjectEl.appendChild(document.createTextNode(label));
        subjectEl.appendChild(b);
    }
    function openPopup() {
        if (subject) showSubject('Enquiring about: ', subject);
        else if (emailRef) showSubject('From our email: ', emailRef.subject || emailRef.id);
        else showSubject('', '');
        statusEl.textContent = '';
        submitBtn.disabled = false;
        submitBtn.innerText = defaultBtnText;
        modal.showModal();
    }

    function close(dlg) { if (dlg && dlg.open) dlg.close(); }

    document.querySelectorAll('dialog [data-close-dialog]').forEach(function (b) {
        b.addEventListener('click', function () { close(b.closest('dialog')); });
    });
    [modal, success].forEach(function (dlg) {
        if (dlg) dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    });

    document.addEventListener('click', function (e) {
        var opener = e.target.closest('[data-open-lead-popup]');
        if (!opener) return;
        e.preventDefault();
        subject = (opener.getAttribute('data-popup-subject') || '').trim();
        product = readProduct(opener);
        openPopup();
    });

    // Arrived from an email's "Book a free call" button: open the form straight away,
    // then remove book=1 from the address bar so a refresh does not reopen it.
    try {
        var params = new URLSearchParams(window.location.search);
        var enquire = (params.get('enquire') || '').trim().toUpperCase();
        var target = enquire && /^[A-Z]-?\d{3}[A-Z]{2}$/.test(enquire) ? document.querySelector('[data-open-lead-popup][data-product-code="' + enquire + '"]') : null;
        if (target) {
            subject = (target.getAttribute('data-popup-subject') || '').trim();
            product = readProduct(target);
            product.section = 'Enquiry link (' + (params.get('utm_source') || 'direct') + ')';
            var card = target.closest('[data-property-id]');
            if (card && card.scrollIntoView) card.scrollIntoView({ block: 'center' });
            setTimeout(openPopup, 500);
        } else if (enquire && isRealEstate) {
            subject = '';
            product = { code: /^[A-Z]-?\d{3}[A-Z]{2}$/.test(enquire) ? enquire : '', type: '', name: '', area: '', section: 'Enquiry link (' + (params.get('utm_source') || 'direct') + ')' };
            setTimeout(openPopup, 500);
        }
        if (params.get('book') === '1') {
            subject = '';
            setTimeout(openPopup, 400);
            params.delete('book');
            var q = params.toString();
            history.replaceState(null, '', window.location.pathname + (q ? '?' + q : '') + window.location.hash);
        }
    } catch (err) { /* older browsers: the visitor can still click any booking button */ }

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        // Spam guard: hidden trap field + speed check (see /js/form-guard.js).
        if (window.formGuard && window.formGuard.blocked(form, statusEl)) return;

        var data = {
            // The property, plot or plan is added to sourcePage so it shows in the Leads sheet and email.
            sourcePage: window.location.pathname + emailTag() + (subject ? ' | ' + subject : ''),
            name: form.name.value.trim(),
            phone: form.phone.value.trim(),
            companyName: form.companyName ? form.companyName.value.trim() : '',
            email: form.email.value.trim(),
            message: form.message ? form.message.value.trim() : ''
        };
        if (isRealEstate) {
            data.formType = 'real-estate';
            data.section = product.section || 'Page';
            data.productPage = productPage;
            data.productType = product.type;
            data.productCode = product.code;
            data.productName = product.name || subject;
            data.area = product.area || modal.getAttribute('data-area') || '';
            data.pageUrl = window.location.href.split('#')[0];
        }
        if (window.formGuard) Object.assign(data, window.formGuard.fields(form));

        if (!(data.name && data.phone && (data.companyName || !form.companyName) && data.email)) {
            statusEl.textContent = 'Please fill in every field before submitting.';
            statusEl.style.color = '#c0392b';
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) {
            statusEl.textContent = 'Please enter a valid email address.';
            statusEl.style.color = '#c0392b';
            return;
        }

        submitBtn.disabled = true;
        submitBtn.innerText = 'Submitting...';
        statusEl.textContent = '';

        fetch((isRealEstate && REAL_ESTATE_SCRIPT_URL) || LEAD_FORM_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(data)
        })
        .then(function () {
            form.reset();
            modal.close();
            success.showModal();
        })
        .catch(function () {
            statusEl.textContent = 'Something went wrong. Please try again in a moment.';
            statusEl.style.color = '#c0392b';
            submitBtn.disabled = false;
            submitBtn.innerText = defaultBtnText;
        });
    });
})();
