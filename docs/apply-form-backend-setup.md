# Careers / Apply Page — Google Sheet & Drive Setup Guide

This is a **brand new, standalone** Google Sheet and Apps Script Web App,
separate from the "Traction Outsourcing Leads" sheet and the T-ICR events
sheet used by the other forms on the site. It powers:

- `/apply/real-estate-sales-manager-100/` — the job application form (currently the **Real Estate Sales
  Manager** role, 7 fields: Full Name, Gender, Phone, Location in Abuja,
  Years of Experience, Sales Experience, and a CV upload).
- `/apply/storekeeping-assistant-kuje/` — the **Storekeeping Assistant (Kuje)** application, 9 fields (First
  Name, Last Name, Phone, Email, Gender, Where do you live in Abuja, Date of Birth, Can you
  resume immediately, CV upload as PDF). Its entries are saved on a separate tab
  named **Storekeeper Kuje** in the same Sheet (see "Storekeeper Kuje tab" below).
- `/apply/sales-assistant/` — the **Sales Assistant (Wuse 2)** application, 9 fields (Full Name, Gender,
  Age as at 31 October 2026, Phone, Email, Can you resume immediately, Do you live in Abuja,
  Do you speak Hausa, CV upload as PDF). Its entries are saved on a separate tab named
  **Sales Assistant** in the same Sheet.
- `/apply/pastry-chef-assistant/`, `/apply/chef/` and `/apply/sous-chef/` — the **Maitama restaurant** roles, 9 fields
  (Full Name, Gender, Age as at 31 October 2026, Phone, Email, Can you resume immediately,
  Do you live in Abuja, Years of experience 2 to 10, CV upload as PDF). Both use the formType
  `apply-restaurant-maitama`; each role is saved on its own tab (**Pastry Chef (Assistant)**,
  **Chef** and **Sous Chef**) in the same Sheet. The script only accepts those three role names plus Bartender and Real Estate Sales Executive (see below).
  (The Chef page used to be the Wuse 2 hotel role with the plain `apply` form; entries from that
  period are on the original applications tab.)
- `/apply/social-media-manager/` — the **Social Media Manager (Kado Estate)** application, 9 questions (Full Name,
  Gender, Age as at 31 October 2026, Phone, Email, Can you resume immediately, Do you live in Abuja,
  Skills as tick boxes, CV upload as PDF). formType `apply-social-media-manager`; entries are saved on
  their own tab named **Social Media Manager**. The ticked skills are saved together in one **Skills**
  cell, separated by commas.
- `/apply/salon-manager/` — the **Salon Manager (NAF Valley, Asokoro)** application, 9 questions (Full Name,
  Gender, Age as at 31 October 2026, Phone, Email, Can you resume immediately, Where do you live in Abuja
  as an Area Council dropdown, Have you worked in a salon before Yes/No, CV upload as PDF). formType
  `apply-salon-manager`; entries are saved on their own tab named **Salon Manager**.
- `/apply/operations-manager/` and `/apply/customer-service/` — the two **Wuse 2 health and wellness**
  roles, 9 questions each (Full Name, Gender, Age as at 31 October 2026, Phone, Email, Can you resume
  immediately, Do you currently live in Abuja, Years of experience 2 to 5 or Above 5, CV upload as PDF).
  Both use formType `apply-wellness-wuse2`; entries are saved on their own tabs named **Operations Manager**
  and **Customer Service**.
- `/apply/bartender/` — the **Bartender (Wuse 2, Abuja)** role for a client (added 31 Dec 2026), same 9 questions as the restaurant roles but its own years-of-bartending options (Less than 1, 1 to 2, 3 to 5, More than 5) and no Graduation Class. It shares `apply-restaurant-maitama-form.js` and formType `apply-restaurant-maitama`; entries go to its own tab **Bartender**.
- `/apply/real-estate-sales-executive/` — the **Real Estate Sales Executive (Kado Estate, Abuja)** role for a client (added 1 Jan 2027), same questions as the restaurant roles but its own years-of-real-estate-sales options (Less than 1, 1, 2, 3, More than 3), no Graduation Class, plus two extra questions added 1 Jan 2027: "Can you speak?" tick boxes (English, Hausa; at least one) and "State of origin" (36 states plus FCT). The answers go to two extra columns at the end of its tab (**Languages Spoken**, **State of Origin**); the script keeps only those known values. It shares `apply-restaurant-maitama-form.js` and formType `apply-restaurant-maitama`; entries go to its own tab **Real Estate Sales Executive**. (A separate, older role, Real Estate Sales Manager, uses its own form.)
- `/apply/accountant-kado-estate/` — the **Accountant (Kado Estate, Abuja)** role for a client (added 31 Dec 2026), same questions as the Gwarimpa Accountant (name, gender, age, phone, email, resume immediately, lives in Abuja, ICAN certified Yes/No, years of accounting experience Less than 2 / 2 to 3 / 4 to 5 / More than 5, Graduation Class, CV PDF). It shares `apply-accountant-form.js` and formType `apply-accountant`; entries go to its own tab **Accountant (Kado Estate)**.
- `/apply/office-manager/` — the **Office Manager (Wuse 2, Abuja)** role for a client (added 31 Dec 2026), the same
  questions as the two roles above plus Graduation Class, but its own years-of-experience options (Less than 2,
  2 to 3, 4 to 5, More than 5; the question says office management or administration experience). It shares the
  form script `apply-wellness-form.js` and formType `apply-wellness-wuse2`; entries are saved on its own tab
  named **Office Manager**. The client is not named on the site.
- `/apply/credit-officer/`, `/apply/front-desk-receptionist/`, `/apply/risk-analyst-compliance-officer/`,
  `/apply/personal-assistant/` and `/apply/experienced-lawyer/` — the five **Wuye, Abuja office roles** (added 14 Dec 2026),
  10 questions each (Full Name, Gender, Age, Phone, Email, Can you resume immediately, Do you currently live in Abuja,
  Years of experience with options fitted to the role, one role question, CV upload as PDF). The role question is
  "Have you worked in a bank or lending institution" (Credit Officer, Risk Analyst), "Have you worked in a front desk,
  customer service or office role" (Front Desk Receptionist), "Have you worked as a personal or executive assistant
  before" (Personal Assistant) and "Year you were called to the Bar" (Experienced Lawyer, a four-digit year). All five
  use formType `apply-wuye-office-roles` and one shared form script (`/js/apply-wuye-office-form.js`, which picks the role
  from the page address); entries are saved on their own tabs named **Credit Officer**, **Front Desk Receptionist**,
  **Risk Analyst - Compliance Officer**, **Personal Assistant** and **Experienced Lawyer**.
- `/apply/taraba/chief-executive-officer/`, `/apply/taraba/executive-commissioner-legal/`,
  `/apply/taraba/executive-commissioner-engineering-standards/` and
  `/apply/taraba/executive-commissioner-finance-economic-affairs/` — the four **Taraba State Electricity Regulatory
  Commission (TSERC)** positions (added 17 Dec 2026; the employer is shown as TSERC and the recruiting client is never named).
  Questions: Full Name, Gender, Phone, Email, Are you an indigene of Taraba State, Years of relevant professional experience
  (Less than 15 years, 15 to 19, 20 to 24, 25 or more), Current or most recent position and organisation, Highest qualification,
  one role question (CEO: years in senior leadership; Legal: year called to the Nigerian Bar; Engineering & Standards: COREN
  registered Yes/No; Finance & Economic Affairs: professional certification ICAN / ACCA / CFA / Other / None) and a CV as a PDF.
  There is no age, no Graduation Class and no other document upload. All four use formType `apply-taraba-roles` and one shared
  form script (`/js/apply-taraba-form.js`, which picks the role from the page address); entries are saved on their own tabs
  named **Taraba - CEO**, **Taraba - Legal**, **Taraba - Engineering** and **Taraba - Finance** (12 columns, the role question
  is column 11, CV Link is column 12). The page shows no deadline and no client email address on purpose.
- **Graduation Class (added 14 Dec 2026):** these forms have a compulsory dropdown "Graduation Class" (First class, Second Class
  Upper, Second Class Lower, Lower Class, Pass, Not applicable (no degree)), placed just above the CV upload and sent as
  `graduationClass`: Credit Officer, Front Desk Receptionist, Risk Analyst / Compliance Officer, Personal Assistant,
  Experienced Lawyer, Field Sales Officer, Paid Internship Programme, Sports Sales Manager, Operations Manager, Customer
  Service, Salon Manager, Social Media Manager, Real Estate Sales Manager, Accountant, Tech Sales Closer and Sales
  Assistant. NOT on: Personal Driver, Storekeeping Assistant, Home Chef, Chef, Sous Chef, Pastry Chef (Assistant), Mining
  Internship, Sales Communications Interns and the closed Business Strategy Officer. Each tab gets a NEW LAST column
  **Graduation Class** (after CV Link; the header row adds itself on the first new application and old rows stay as they
  were). Real Estate Sales Manager and Tech Sales Closer (formType `apply`, no header row) save it in column J of the
  first sheet, and the script writes the header "Graduation Class" in J1 if that cell is empty.
- `/apply/sports-product-manager/` — the **Sports Sales Manager (Wuye, Abuja, full time)** application (this role was called
  Sports Product Manager until 24 Nov 2026; the page address and formType kept the old name), 12 questions
  (Full Name, Gender, Age as at 31 October 2026, Phone, Email, Can you resume immediately, Do you currently live
  in Abuja, Do you have sales experience Yes/No, E-commerce experience Yes/No, Can you use Microsoft Excel and
  Google Sheets Yes/No, Instagram handle, CV upload as PDF). formType `apply-sports-product-manager`; entries are
  saved on their own tab named **Sports Sales Manager** (applications received before 24 Nov 2026 stay on the
  old **Sports Product Manager** tab, which has different columns).
- `/apply/paid-internship/` — the **Paid Internship Programme (real estate client)** application, 11 questions
  (Full Name, Gender, Age as at 31 October 2026, Phone, Email, LinkedIn URL (optional), Can you resume
  immediately, Choose your location (Lagos (Ibeju - Lekki), Lagos (Epe) or Abuja), Year of graduation 2023 to 2026, University
  of graduation (searchable dropdown of Nigerian universities plus "Other", which shows a text box), CV upload
  as PDF). formType `apply-paid-internship`; entries are saved on
  their own tab named **Paid Internship**.
- `/apply/home-chef/` — the **Home Chef (Wuye and Wuse 2, Abuja)** application, 12 questions (Full Name, Gender, Age as at
  31 October 2026, Phone, Email, Can you resume immediately, Do you currently live in Abuja, Choose a location (Wuye or Wuse 2), Years of experience
  2 to 10, Do you have a culinary school certificate Yes/No, Instagram page handle, CV upload as PDF). formType
  `apply-home-chef`; entries are saved on their own tab named **Home Chef**. The Instagram handle is saved as
  `@name` (or `None` if the candidate has no page).
- `/apply/field-sales-officer/` — the **Field Sales Officer (Abuja)** application, 9 questions (Full Name, Gender, Age,
  Phone, Email, Can you resume immediately, Do you currently live in Abuja, Years of sales experience, CV upload as
  PDF). formType `apply-field-sales-officer`; entries are saved on their own tab named **Field Sales Officer**.

- `/apply/sales-communications-interns/` — the **Sales Communications Interns (Lagos and Abuja)** application, 10 questions (Full Name,
  Gender, Age 18 or above, Phone, Email, Can you resume immediately Yes/No, Choose preferred location (Abuja or Lagos),
  Have you served (NYSC) Yes/No, Choose an industry (Real Estate, Construction or Mining), CV upload as PDF,
  COMPULSORY, max 5MB). formType `apply-sales-communications-interns`; entries are saved on their own tab named
  **Sales Communications Interns**.
- `/apply/mining-internship/` — the **Mining Internship (Bauchi, Jos and Nasarawa)** application, 10 questions (Full Name,
  Gender, Age 18 or above, Phone, Email, Which location do you prefer (Bauchi, Jos or Nasarawa), Your current city and
  state, Highest qualification (SSCE, OND, HND, Bachelor's degree, Master's degree), Are you willing to live in the
  site accommodation provided Yes/No, CV upload as PDF, OPTIONAL). formType `apply-mining-internship`; entries are
  saved on their own tab named **Mining Internship**. If no CV is attached the CV Link cell stays empty.
- `/apply/personal-driver/` — the **Personal Driver (Kado Estate, Abuja)** application, 10 questions (Full Name, Gender, Age
  18 or above, Phone, Email, Where do you live in Abuja as an Area Council dropdown, Do you live near Kado Yes/No, Years
  of driving experience, Do you have a valid driver's license as two tick boxes Yes/No where only one can be ticked,
  CV upload as PDF, COMPULSORY, max 5MB).
  formType `apply-personal-driver`; entries are saved on their
  own tab named **Personal Driver**.

Every submission is saved as a row in a Google Sheet, and the uploaded CV
is saved as a PDF file in a dedicated Google Drive folder, with a link to
that file placed in the Sheet row. No automated email or WhatsApp message
is sent to the applicant or the team — you'll check the Sheet directly (an
optional notification tip is at the bottom of this doc).

Because the role title is sent along with every submission, this same
Sheet and Apps Script can be reused for future job postings — you'd just
duplicate `/apply/real-estate-sales-manager-100/` into a new page for the new role and point it at the
same Web App URL. No changes needed on the Apps Script side for that.

## What you will end up with

- A Google Sheet in the **tractionoutsourcing@gmail.com** Google account,
  titled **"Traction Outsourcing – Job Applications"** — already created,
  see Part A below.
- A Google Drive folder, also in that account, titled **"Traction
  Outsourcing - Job Applications"**, where every uploaded CV is saved as
  a PDF. The Apps Script creates this automatically the first time
  someone applies — nothing to set up for it ahead of time.
- A new Apps Script project (bound to the Sheet) deployed as a Web App
  that appends each submission as a new row and saves the CV to Drive.

---

## Part A — The Google Sheet (already created)

I have live access to your Google Drive, so I created this one directly
instead of walking you through it:

**[Open the Sheet](https://docs.google.com/spreadsheets/d/1vQKpYHWfG15E7PSY4_wZEWKigWiuyDNcEiBOMt1h76k/edit)**

Row 1 already has the headers:
`Timestamp | Role | Full Name | Gender | Phone | Location (Area Council) | Years of Experience | Sales Experience | CV Link`

The single tab is whatever Google Sheets named it by default (it doesn't
matter what — the Apps Script below always writes to "the first sheet in
this spreadsheet," not a specific tab name, so there's nothing to rename).

## Part B — Add the Apps Script

I don't have Apps Script API access either, so this part is manual too —
but it's just copy-paste:

1. Open the Sheet from Part A, then go to **Extensions → Apps Script**. (Doing
   it from inside this exact Sheet is what binds the script to it — no
   need to enter a Spreadsheet ID anywhere in the code.)
2. Delete anything in the editor and paste the code below.
3. Click the save icon, name the project **Job Applications Handler**.

```javascript
function doPost(e) {
  if (!e || !e.postData || !e.postData.contents) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: 'error', message: 'No form data received. This function only works when called from the website form, not when run manually in the editor.' })
    ).setMimeType(ContentService.MimeType.JSON);
  }

  var data = JSON.parse(e.postData.contents);

  var spam = checkSpam(data);
  if (spam) {
    logBlocked('Job application', spam, data);
    return okResponse();
  }

  if (data.formType === 'apply') {
    return handleApply(data);
  }

  if (data.formType === 'apply-storekeeper') {
    return handleApplyStorekeeper(data);
  }

  if (data.formType === 'apply-strategy-officer') {
    return handleApplyStrategyOfficer(data);
  }

  if (data.formType === 'apply-sales-assistant') {
    return handleApplySalesAssistant(data);
  }

  if (data.formType === 'apply-restaurant-maitama') {
    return handleApplyRestaurantMaitama(data);
  }

  if (data.formType === 'apply-social-media-manager') {
    return handleApplySocialMediaManager(data);
  }

  if (data.formType === 'apply-salon-manager') {
    return handleApplySalonManager(data);
  }

  if (data.formType === 'apply-wellness-wuse2') {
    return handleApplyWellnessWuse2(data);
  }

  if (data.formType === 'apply-wuye-office-roles') {
    return handleApplyWuyeOfficeRoles(data);
  }

  if (data.formType === 'apply-taraba-roles') {
    return handleApplyTarabaRoles(data);
  }

  if (data.formType === 'apply-sports-product-manager') {
    return handleApplySportsProductManager(data);
  }

  if (data.formType === 'apply-paid-internship') {
    return handleApplyPaidInternship(data);
  }

  if (data.formType === 'apply-accountant') {
    return handleApplyAccountant(data);
  }

  if (data.formType === 'apply-home-chef') {
    return handleApplyHomeChef(data);
  }

  if (data.formType === 'apply-field-sales-officer') {
    return handleApplyFieldSalesOfficer(data);
  }

  if (data.formType === 'apply-mining-internship') {
    return handleApplyMiningInternship(data);
  }

  if (data.formType === 'apply-personal-driver') {
    return handleApplyPersonalDriver(data);
  }

  if (data.formType === 'apply-sales-communications-interns') {
    return handleApplySalesCommunicationsInterns(data);
  }

  return ContentService.createTextOutput(
    JSON.stringify({ status: 'error', message: 'Unknown form type.' })
  ).setMimeType(ContentService.MimeType.JSON);
}

/* ============================== APPLICATION ============================== */

function handleApply(data) {
  // The first (only) sheet in this spreadsheet — not tied to a specific
  // tab name, so renaming the tab later won't break this.
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];

  var role = (data.role || '').toString().trim();
  var fullName = (data.fullName || '').toString().trim();
  var gender = (data.gender || '').toString().trim();
  var phone = (data.phone || '').toString().trim();
  var location = (data.location || '').toString().trim();
  var yearsExperience = (data.yearsExperience || '').toString().trim();
  var salesExperience = (data.salesExperience || '').toString().trim();

  var graduationClass = (data.graduationClass || '').toString().trim();

  // If the CV fails to save for any reason, we still record the
  // applicant's details rather than losing the submission — the Sheet
  // row just notes that the upload needs to be re-requested.
  var cvLink = '';
  try {
    cvLink = saveCvToDrive(data.cvBase64, data.cvFileName, data.cvMimeType, fullName);
  } catch (err) {
    Logger.log('CV upload failed: ' + err);
    cvLink = 'Upload failed - contact applicant for CV';
  }

  sheet.appendRow([new Date(), role, fullName, gender, phone, location, yearsExperience, salesExperience, cvLink, graduationClass]);
  // Column J is the newer 'Graduation Class' column: label it once if the header cell is still empty.
  if (sheet.getRange(1, 10).getValue() === '') sheet.getRange(1, 10).setValue('Graduation Class').setFontWeight('bold');

  return ContentService.createTextOutput(
    JSON.stringify({ status: 'success' })
  ).setMimeType(ContentService.MimeType.JSON);
}

/* ===================== STOREKEEPING ASSISTANT (KUJE) ===================== */

// Entries go to their own tab, "Storekeeper Kuje", in the same spreadsheet,
// and the CV (PDF only) is saved in the same Drive folder as the other CVs.
// The tab and its header row are created / topped up automatically, so there
// is nothing to set up by hand.
var STOREKEEPER_HEADERS = [
  'Timestamp', 'Role', 'First Name', 'Last Name', 'Gender',
  'Where in Abuja (Area Council)', 'Date of Birth', 'Can Resume Immediately',
  'Phone Number', 'Email', 'CV Link'
];

function getStorekeeperSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Storekeeper Kuje');
  if (!sheet) sheet = ss.insertSheet('Storekeeper Kuje');

  // Write or complete the header row (also upgrades a tab made by the earlier,
  // 8-column version of this script).
  var current = sheet.getLastColumn() > 0 ? sheet.getRange(1, 1, 1, STOREKEEPER_HEADERS.length).getValues()[0] : [];
  if (current.join('|') !== STOREKEEPER_HEADERS.join('|')) {
    sheet.getRange(1, 1, 1, STOREKEEPER_HEADERS.length).setValues([STOREKEEPER_HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    // Phone column is plain text so the leading 0 (e.g. 08052033145) is kept.
    sheet.getRange(2, 9, sheet.getMaxRows() - 1, 1).setNumberFormat('@');
  }
  return sheet;
}

function handleApplyStorekeeper(data) {
  var sheet = getStorekeeperSheet();

  var role = (data.role || '').toString().trim();
  var firstName = (data.firstName || '').toString().trim();
  var lastName = (data.lastName || '').toString().trim();
  var gender = (data.gender || '').toString().trim();
  var location = (data.location || '').toString().trim();
  var resumeImmediately = (data.resumeImmediately || '').toString().trim();
  var phone = (data.phone || '').toString().replace(/\D/g, '');
  var email = (data.email || '').toString().trim();

  // dob arrives as YYYY-MM-DD. Store it as a real date so it sorts and filters properly.
  var dob = (data.dob || '').toString().trim();
  var dobValue = dob;
  var m = dob.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) dobValue = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));

  // CV: PDF only. Anything that is not a real PDF is not saved to Drive, and
  // the row says so (the website already blocks these; this is the backstop).
  var cvLink = '';
  try {
    cvLink = saveCvToDrive(data.cvBase64, data.cvFileName, 'application/pdf', firstName + ' ' + lastName, true);
  } catch (err) {
    Logger.log('CV upload failed: ' + err);
    cvLink = 'Upload failed or not a PDF - contact applicant for CV';
  }

  sheet.appendRow([new Date(), role, firstName, lastName, gender, location, dobValue, resumeImmediately, phone, email, cvLink]);
  var row = sheet.getLastRow();
  if (m) sheet.getRange(row, 7).setNumberFormat('dd mmm yyyy');
  sheet.getRange(row, 9).setNumberFormat('@').setValue(phone);

  return ContentService.createTextOutput(
    JSON.stringify({ status: 'success' })
  ).setMimeType(ContentService.MimeType.JSON);
}

/* ====================== BUSINESS STRATEGY OFFICER ====================== */

// Entries go to their own tab, "Business Strategy Officer", in the same
// spreadsheet. The tab and its header row are created automatically on the
// first submission. CV is PDF only, saved in the same Drive folder.
var STRATEGY_HEADERS = [
  'Timestamp', 'Role', 'Full Name', 'Email Address', 'Phone Number',
  'Location (Area Council)', 'Years of Work Experience',
  'Organizational Design Essay', 'Essay Word Count', 'CV Link'
];

function getStrategySheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Business Strategy Officer');
  if (!sheet) sheet = ss.insertSheet('Business Strategy Officer');

  var current = sheet.getLastColumn() > 0 ? sheet.getRange(1, 1, 1, STRATEGY_HEADERS.length).getValues()[0] : [];
  if (current.join('|') !== STRATEGY_HEADERS.join('|')) {
    sheet.getRange(1, 1, 1, STRATEGY_HEADERS.length).setValues([STRATEGY_HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    // Phone column is plain text so the leading 0 is kept; essay column wraps.
    sheet.getRange(2, 5, sheet.getMaxRows() - 1, 1).setNumberFormat('@');
    sheet.getRange(2, 8, sheet.getMaxRows() - 1, 1).setWrap(true);
    sheet.setColumnWidth(8, 420);
  }
  return sheet;
}

function handleApplyStrategyOfficer(data) {
  var sheet = getStrategySheet();

  var role = (data.role || '').toString().trim();
  var fullName = (data.fullName || '').toString().trim();
  var email = (data.email || '').toString().trim();
  var phone = (data.phone || '').toString().replace(/\D/g, '');
  var location = (data.location || '').toString().trim();
  var years = (data.yearsExperience || '').toString().trim();

  // Essay: the website stops at 150 words; this is the backstop. Anything past
  // the 150th word is dropped.
  var essay = (data.essay || '').toString().trim();
  var words = essay.split(/\s+/).filter(function (w) { return w; });
  if (words.length > 150) {
    essay = words.slice(0, 150).join(' ');
    words = words.slice(0, 150);
  }

  var cvLink = '';
  try {
    cvLink = saveCvToDrive(data.cvBase64, data.cvFileName, 'application/pdf', fullName, true);
  } catch (err) {
    Logger.log('CV upload failed: ' + err);
    cvLink = 'Upload failed or not a PDF - contact applicant for CV';
  }

  sheet.appendRow([new Date(), role, fullName, email, phone, location, years, essay, words.length, cvLink]);
  var row = sheet.getLastRow();
  sheet.getRange(row, 5).setNumberFormat('@').setValue(phone);
  sheet.getRange(row, 7).setNumberFormat('@').setValue(years);
  sheet.getRange(row, 8).setWrap(true);

  return ContentService.createTextOutput(
    JSON.stringify({ status: 'success' })
  ).setMimeType(ContentService.MimeType.JSON);
}

/* ========================= SALES ASSISTANT (WUSE 2) ========================= */

// Entries go to their own tab, "Sales Assistant", in the same spreadsheet. The
// tab and its header row are created automatically on the first submission.
// CV is PDF only, saved in the same Drive folder as the other CVs.
var SALES_ASSISTANT_HEADERS = [
  'Timestamp', 'Role', 'Full Name', 'Gender', 'Age (as at 31 Oct 2026)',
  'Phone Number', 'Email', 'Can Resume Immediately', 'Lives in Abuja',
  'Speaks Hausa', 'CV Link', 'Graduation Class'
];

function getSalesAssistantSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Sales Assistant');
  if (!sheet) sheet = ss.insertSheet('Sales Assistant');

  var current = sheet.getLastColumn() > 0 ? sheet.getRange(1, 1, 1, SALES_ASSISTANT_HEADERS.length).getValues()[0] : [];
  if (current.join('|') !== SALES_ASSISTANT_HEADERS.join('|')) {
    sheet.getRange(1, 1, 1, SALES_ASSISTANT_HEADERS.length).setValues([SALES_ASSISTANT_HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    // Phone column is plain text so the leading 0 (e.g. 08052033145) is kept.
    sheet.getRange(2, 6, sheet.getMaxRows() - 1, 1).setNumberFormat('@');
  }
  return sheet;
}

function handleApplySalesAssistant(data) {
  var sheet = getSalesAssistantSheet();

  var role = (data.role || '').toString().trim();
  var fullName = (data.fullName || '').toString().trim();
  var gender = (data.gender || '').toString().trim();
  var age = Number((data.age || '').toString().replace(/\D/g, '')) || '';
  var phone = (data.phone || '').toString().replace(/\D/g, '');
  var email = (data.email || '').toString().trim();
  var resumeImmediately = (data.resumeImmediately || '').toString().trim();
  var livesInAbuja = (data.livesInAbuja || '').toString().trim();
  var speaksHausa = (data.speaksHausa || '').toString().trim();

  var graduationClass = (data.graduationClass || '').toString().trim();

  // CV: PDF only. Anything that is not a real PDF is not saved to Drive, and
  // the row says so (the website already blocks these; this is the backstop).
  var cvLink = '';
  try {
    cvLink = saveCvToDrive(data.cvBase64, data.cvFileName, 'application/pdf', fullName, true);
  } catch (err) {
    Logger.log('CV upload failed: ' + err);
    cvLink = 'Upload failed or not a PDF - contact applicant for CV';
  }

  sheet.appendRow([new Date(), role, fullName, gender, age, phone, email, resumeImmediately, livesInAbuja, speaksHausa, cvLink, graduationClass]);
  var row = sheet.getLastRow();
  sheet.getRange(row, 6).setNumberFormat('@').setValue(phone);

  return ContentService.createTextOutput(
    JSON.stringify({ status: 'success' })
  ).setMimeType(ContentService.MimeType.JSON);
}

/* ===================== MAITAMA RESTAURANT ROLES (PASTRY CHEF ASSISTANT, CHEF, SOUS CHEF), WUSE 2 BARTENDER AND KADO ESTATE REAL ESTATE SALES EXECUTIVE ===================== */

// All these roles ask the same questions, so one handler serves them all. Each role
// gets its own tab in this spreadsheet ("Pastry Chef (Assistant)", "Chef", "Sous Chef", "Bartender" and "Real Estate Sales Executive"),
// created automatically with its header row on the first application.
// Only the role names below are accepted, so nobody can create stray tabs.
// CV is PDF only, saved in the same Drive folder as the other CVs.
var RESTAURANT_ROLES = ['Pastry Chef (Assistant)', 'Chef', 'Sous Chef', 'Bartender', 'Real Estate Sales Executive'];
var RESTAURANT_HEADERS = [
  'Timestamp', 'Role', 'Full Name', 'Gender', 'Age (as at 31 Oct 2026)',
  'Phone Number', 'Email', 'Can Resume Immediately', 'Lives in Abuja',
  'Years of Experience', 'CV Link'
];

// The Real Estate Sales Executive form asks two more questions: which languages the
// applicant speaks (English, Hausa tick boxes) and their state of origin. They are saved
// in two extra columns at the END of that role's tab, so the other roles are unchanged.
var RESTAURANT_EXTRA_ROLES = ['Real Estate Sales Executive'];
var RESTAURANT_EXTRA_HEADERS = ['Languages Spoken', 'State of Origin'];
var RESTAURANT_LANGUAGES = ['English', 'Hausa'];
var NIGERIA_STATES = ['Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'Federal Capital Territory (FCT)', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara'];

function restaurantHeadersFor_(role) {
  return RESTAURANT_EXTRA_ROLES.indexOf(role) === -1 ? RESTAURANT_HEADERS : RESTAURANT_HEADERS.concat(RESTAURANT_EXTRA_HEADERS);
}

function getRestaurantSheet(role) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(role);
  if (!sheet) sheet = ss.insertSheet(role);

  var headers = restaurantHeadersFor_(role);
  var current = sheet.getLastColumn() > 0 ? sheet.getRange(1, 1, 1, headers.length).getValues()[0] : [];
  if (current.join('|') !== headers.join('|')) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    // Phone column is plain text so the leading 0 (e.g. 08052033145) is kept.
    sheet.getRange(2, 6, sheet.getMaxRows() - 1, 1).setNumberFormat('@');
  }
  return sheet;
}

function handleApplyRestaurantMaitama(data) {
  var role = (data.role || '').toString().trim();
  if (RESTAURANT_ROLES.indexOf(role) === -1) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: 'error', message: 'Unknown role.' })
    ).setMimeType(ContentService.MimeType.JSON);
  }
  var sheet = getRestaurantSheet(role);

  var fullName = (data.fullName || '').toString().trim();
  var gender = (data.gender || '').toString().trim();
  var age = Number((data.age || '').toString().replace(/\D/g, '')) || '';
  var phone = (data.phone || '').toString().replace(/\D/g, '');
  var email = (data.email || '').toString().trim();
  var resumeImmediately = (data.resumeImmediately || '').toString().trim();
  var livesInAbuja = (data.livesInAbuja || '').toString().trim();
  var yearsExperience = (data.yearsExperience || '').toString().trim();

  // CV: PDF only. Anything that is not a real PDF is not saved to Drive, and
  // the row says so (the website already blocks these; this is the backstop).
  var cvLink = '';
  try {
    cvLink = saveCvToDrive(data.cvBase64, data.cvFileName, 'application/pdf', fullName, true);
  } catch (err) {
    Logger.log('CV upload failed: ' + err);
    cvLink = 'Upload failed or not a PDF - contact applicant for CV';
  }

  var row = [new Date(), role, fullName, gender, age, phone, email, resumeImmediately, livesInAbuja, yearsExperience, cvLink];
  if (RESTAURANT_EXTRA_ROLES.indexOf(role) !== -1) {
    // Only known values are saved (English / Hausa and the 36 states plus FCT), so nothing else can get in.
    var spoken = (data.languages || '').toString().split(',').map(function (s) { return s.trim(); })
      .filter(function (s, i, all) { return RESTAURANT_LANGUAGES.indexOf(s) !== -1 && all.indexOf(s) === i; });
    var stateOfOrigin = (data.stateOfOrigin || '').toString().trim();
    if (NIGERIA_STATES.indexOf(stateOfOrigin) === -1) stateOfOrigin = '';
    row.push(spoken.join(', '), stateOfOrigin);
  }
  sheet.appendRow(row);
  var row = sheet.getLastRow();
  sheet.getRange(row, 6).setNumberFormat('@').setValue(phone);

  return ContentService.createTextOutput(
    JSON.stringify({ status: 'success' })
  ).setMimeType(ContentService.MimeType.JSON);
}

/* ===================== SOCIAL MEDIA MANAGER (KADO ESTATE) ===================== */

// Own tab "Social Media Manager", created automatically with its header row on the
// first application. The skills question is tick boxes; the website sends the ticked
// ones as one comma-separated text, saved as-is in the "Skills" column.
// CV is PDF only, saved in the same Drive folder as the other CVs.
var SMM_ROLE = 'Social Media Manager';
var SMM_HEADERS = [
  'Timestamp', 'Role', 'Full Name', 'Gender', 'Age (as at 31 Oct 2026)',
  'Phone Number', 'Email', 'Can Resume Immediately', 'Lives in Abuja',
  'Skills', 'CV Link', 'Graduation Class'
];

function getSocialMediaManagerSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SMM_ROLE);
  if (!sheet) sheet = ss.insertSheet(SMM_ROLE);

  var current = sheet.getLastColumn() > 0 ? sheet.getRange(1, 1, 1, SMM_HEADERS.length).getValues()[0] : [];
  if (current.join('|') !== SMM_HEADERS.join('|')) {
    sheet.getRange(1, 1, 1, SMM_HEADERS.length).setValues([SMM_HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    // Phone column is plain text so the leading 0 (e.g. 08052033145) is kept.
    sheet.getRange(2, 6, sheet.getMaxRows() - 1, 1).setNumberFormat('@');
  }
  return sheet;
}

function handleApplySocialMediaManager(data) {
  var sheet = getSocialMediaManagerSheet();

  var fullName = (data.fullName || '').toString().trim();
  var gender = (data.gender || '').toString().trim();
  var age = Number((data.age || '').toString().replace(/\D/g, '')) || '';
  var phone = (data.phone || '').toString().replace(/\D/g, '');
  var email = (data.email || '').toString().trim();
  var resumeImmediately = (data.resumeImmediately || '').toString().trim();
  var livesInAbuja = (data.livesInAbuja || '').toString().trim();
  var skills = (data.skills || '').toString().trim();

  var graduationClass = (data.graduationClass || '').toString().trim();

  // CV: PDF only. Anything that is not a real PDF is not saved to Drive, and
  // the row says so (the website already blocks these; this is the backstop).
  var cvLink = '';
  try {
    cvLink = saveCvToDrive(data.cvBase64, data.cvFileName, 'application/pdf', fullName, true);
  } catch (err) {
    Logger.log('CV upload failed: ' + err);
    cvLink = 'Upload failed or not a PDF - contact applicant for CV';
  }

  sheet.appendRow([new Date(), SMM_ROLE, fullName, gender, age, phone, email, resumeImmediately, livesInAbuja, skills, cvLink, graduationClass]);
  var row = sheet.getLastRow();
  sheet.getRange(row, 6).setNumberFormat('@').setValue(phone);

  return ContentService.createTextOutput(
    JSON.stringify({ status: 'success' })
  ).setMimeType(ContentService.MimeType.JSON);
}

/* ===================== SALON MANAGER (NAF VALLEY, ASOKORO) ===================== */

// Own tab "Salon Manager", created automatically with its header row on the first
// application. "Where do you live in Abuja?" is an Area Council dropdown (Abaji, Abuja
// Municipal (AMAC), Bwari, Gwagwalada, Kuje, Kwali) and "Have you worked in a salon
// before?" is Yes/No; both are saved as sent.
// CV is PDF only, saved in the same Drive folder as the other CVs.
var SALON_ROLE = 'Salon Manager';
var SALON_HEADERS = [
  'Timestamp', 'Role', 'Full Name', 'Gender', 'Age (as at 31 Oct 2026)',
  'Phone Number', 'Email', 'Can Resume Immediately', 'Area Council (LGA)',
  'Worked in a Salon Before', 'CV Link', 'Graduation Class'
];

function getSalonManagerSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SALON_ROLE);
  if (!sheet) sheet = ss.insertSheet(SALON_ROLE);

  var current = sheet.getLastColumn() > 0 ? sheet.getRange(1, 1, 1, SALON_HEADERS.length).getValues()[0] : [];
  if (current.join('|') !== SALON_HEADERS.join('|')) {
    sheet.getRange(1, 1, 1, SALON_HEADERS.length).setValues([SALON_HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    // Phone column is plain text so the leading 0 (e.g. 08052033145) is kept.
    sheet.getRange(2, 6, sheet.getMaxRows() - 1, 1).setNumberFormat('@');
  }
  return sheet;
}

function handleApplySalonManager(data) {
  var sheet = getSalonManagerSheet();

  var fullName = (data.fullName || '').toString().trim();
  var gender = (data.gender || '').toString().trim();
  var age = Number((data.age || '').toString().replace(/\D/g, '')) || '';
  var phone = (data.phone || '').toString().replace(/\D/g, '');
  var email = (data.email || '').toString().trim();
  var resumeImmediately = (data.resumeImmediately || '').toString().trim();
  var areaCouncil = (data.areaCouncil || '').toString().trim();
  var workedInSalon = (data.workedInSalon || '').toString().trim();

  var graduationClass = (data.graduationClass || '').toString().trim();

  // CV: PDF only. Anything that is not a real PDF is not saved to Drive, and
  // the row says so (the website already blocks these; this is the backstop).
  var cvLink = '';
  try {
    cvLink = saveCvToDrive(data.cvBase64, data.cvFileName, 'application/pdf', fullName, true);
  } catch (err) {
    Logger.log('CV upload failed: ' + err);
    cvLink = 'Upload failed or not a PDF - contact applicant for CV';
  }

  sheet.appendRow([new Date(), SALON_ROLE, fullName, gender, age, phone, email, resumeImmediately, areaCouncil, workedInSalon, cvLink, graduationClass]);
  var row = sheet.getLastRow();
  sheet.getRange(row, 6).setNumberFormat('@').setValue(phone);

  return ContentService.createTextOutput(
    JSON.stringify({ status: 'success' })
  ).setMimeType(ContentService.MimeType.JSON);
}

/* ===================== WUSE 2 HEALTH & WELLNESS ROLES (OPERATIONS MANAGER, CUSTOMER SERVICE, OFFICE MANAGER) ===================== */

// These roles ask the same questions, so one handler serves them. Each role gets its own
// tab in this spreadsheet ("Operations Manager", "Customer Service" and "Office Manager"), created
// automatically with its header row on the first application. Only the two role names
// below are accepted, so nobody can create stray tabs.
// "Years of Experience" is saved as sent: 2, 3, 4, 5 or Above 5 (Office Manager: Less than 2, 2 to 3, 4 to 5, More than 5).
// CV is PDF only, saved in the same Drive folder as the other CVs.
var WELLNESS_ROLES = ['Operations Manager', 'Customer Service', 'Office Manager'];
var WELLNESS_HEADERS = [
  'Timestamp', 'Role', 'Full Name', 'Gender', 'Age (as at 31 Oct 2026)',
  'Phone Number', 'Email', 'Can Resume Immediately', 'Lives in Abuja',
  'Years of Experience', 'CV Link', 'Graduation Class'
];

function getWellnessSheet(role) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(role);
  if (!sheet) sheet = ss.insertSheet(role);

  var current = sheet.getLastColumn() > 0 ? sheet.getRange(1, 1, 1, WELLNESS_HEADERS.length).getValues()[0] : [];
  if (current.join('|') !== WELLNESS_HEADERS.join('|')) {
    sheet.getRange(1, 1, 1, WELLNESS_HEADERS.length).setValues([WELLNESS_HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    // Phone column is plain text so the leading 0 (e.g. 08052033145) is kept.
    sheet.getRange(2, 6, sheet.getMaxRows() - 1, 1).setNumberFormat('@');
  }
  return sheet;
}

function handleApplyWellnessWuse2(data) {
  var role = (data.role || '').toString().trim();
  if (WELLNESS_ROLES.indexOf(role) === -1) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: 'error', message: 'Unknown role.' })
    ).setMimeType(ContentService.MimeType.JSON);
  }
  var sheet = getWellnessSheet(role);

  var fullName = (data.fullName || '').toString().trim();
  var gender = (data.gender || '').toString().trim();
  var age = Number((data.age || '').toString().replace(/\D/g, '')) || '';
  var phone = (data.phone || '').toString().replace(/\D/g, '');
  var email = (data.email || '').toString().trim();
  var resumeImmediately = (data.resumeImmediately || '').toString().trim();
  var livesInAbuja = (data.livesInAbuja || '').toString().trim();
  var yearsExperience = (data.yearsExperience || '').toString().trim();

  var graduationClass = (data.graduationClass || '').toString().trim();

  // CV: PDF only. Anything that is not a real PDF is not saved to Drive, and
  // the row says so (the website already blocks these; this is the backstop).
  var cvLink = '';
  try {
    cvLink = saveCvToDrive(data.cvBase64, data.cvFileName, 'application/pdf', fullName, true);
  } catch (err) {
    Logger.log('CV upload failed: ' + err);
    cvLink = 'Upload failed or not a PDF - contact applicant for CV';
  }

  sheet.appendRow([new Date(), role, fullName, gender, age, phone, email, resumeImmediately, livesInAbuja, yearsExperience, cvLink, graduationClass]);
  var row = sheet.getLastRow();
  sheet.getRange(row, 6).setNumberFormat('@').setValue(phone);
  // Keep "2", "3", "2 to 3"... as text so Sheets never turns the answer into a number or date.
  sheet.getRange(row, 10).setNumberFormat('@').setValue(yearsExperience);

  return ContentService.createTextOutput(
    JSON.stringify({ status: 'success' })
  ).setMimeType(ContentService.MimeType.JSON);
}

/* ===================== WUYE OFFICE ROLES (CREDIT OFFICER, FRONT DESK RECEPTIONIST, RISK ANALYST / COMPLIANCE OFFICER, PERSONAL ASSISTANT, EXPERIENCED LAWYER) ===================== */

// The five Wuye, Abuja office roles share one handler. Each role gets its own tab in this
// spreadsheet, created automatically with its header row on the first application. Only the
// five role names below are accepted, so nobody can create stray tabs. Each role has one extra
// question (column "Role Question") whose heading is different per role.
// "Years of Experience" is saved as sent (for example "2 to 3 years"). CV is PDF only.
var WUYE_OFFICE_ROLES = {
  'Credit Officer': { tab: 'Credit Officer', question: 'Worked in a Bank or Lender' },
  'Front Desk Receptionist': { tab: 'Front Desk Receptionist', question: 'Front Desk / Office Experience' },
  'Risk Analyst / Compliance Officer': { tab: 'Risk Analyst - Compliance Officer', question: 'Worked in a Bank or Lender' },
  'Personal Assistant': { tab: 'Personal Assistant', question: 'Assistant Experience' },
  'Experienced Lawyer': { tab: 'Experienced Lawyer', question: 'Year Called to the Bar' }
};

function getWuyeOfficeSheet(config) {
  var headers = [
    'Timestamp', 'Role', 'Full Name', 'Gender', 'Age (as at 14 Dec 2026)',
    'Phone Number', 'Email', 'Can Resume Immediately', 'Lives in Abuja',
    'Years of Experience', config.question, 'CV Link', 'Graduation Class'
  ];
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(config.tab);
  if (!sheet) sheet = ss.insertSheet(config.tab);

  var current = sheet.getLastColumn() > 0 ? sheet.getRange(1, 1, 1, headers.length).getValues()[0] : [];
  if (current.join('|') !== headers.join('|')) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    // Phone column is plain text so the leading 0 (e.g. 08052033145) is kept.
    sheet.getRange(2, 6, sheet.getMaxRows() - 1, 1).setNumberFormat('@');
  }
  return sheet;
}

function handleApplyWuyeOfficeRoles(data) {
  var role = (data.role || '').toString().trim();
  if (!Object.prototype.hasOwnProperty.call(WUYE_OFFICE_ROLES, role)) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: 'error', message: 'Unknown role.' })
    ).setMimeType(ContentService.MimeType.JSON);
  }
  var sheet = getWuyeOfficeSheet(WUYE_OFFICE_ROLES[role]);

  var fullName = (data.fullName || '').toString().trim();
  var gender = (data.gender || '').toString().trim();
  var age = Number((data.age || '').toString().replace(/\D/g, '')) || '';
  var phone = (data.phone || '').toString().replace(/\D/g, '');
  var email = (data.email || '').toString().trim();
  var resumeImmediately = (data.resumeImmediately || '').toString().trim();
  var livesInAbuja = (data.livesInAbuja || '').toString().trim();
  var yearsExperience = (data.yearsExperience || '').toString().trim();
  var roleAnswer = (data.roleAnswer || '').toString().trim();

  var graduationClass = (data.graduationClass || '').toString().trim();

  // CV: PDF only. Anything that is not a real PDF is not saved to Drive, and
  // the row says so (the website already blocks these; this is the backstop).
  var cvLink = '';
  try {
    cvLink = saveCvToDrive(data.cvBase64, data.cvFileName, 'application/pdf', fullName, true);
  } catch (err) {
    Logger.log('CV upload failed: ' + err);
    cvLink = 'Upload failed or not a PDF - contact applicant for CV';
  }

  sheet.appendRow([new Date(), role, fullName, gender, age, phone, email, resumeImmediately, livesInAbuja, yearsExperience, roleAnswer, cvLink, graduationClass]);
  var row = sheet.getLastRow();
  sheet.getRange(row, 6).setNumberFormat('@').setValue(phone);
  // Keep the answers as text so Sheets never turns "2 to 3 years" or a year into a date or number.
  sheet.getRange(row, 10).setNumberFormat('@').setValue(yearsExperience);
  sheet.getRange(row, 11).setNumberFormat('@').setValue(roleAnswer);

  return ContentService.createTextOutput(
    JSON.stringify({ status: 'success' })
  ).setMimeType(ContentService.MimeType.JSON);
}

/* ===================== TARABA STATE ELECTRICITY REGULATORY COMMISSION (TSERC) ROLES ===================== */

// The four Taraba positions (Chief Executive Officer and three Executive Commissioners) share one
// handler. Each role gets its own tab in this spreadsheet, created automatically with its header row
// on the first application. Only the four role names below are accepted, so nobody can create stray
// tabs. Each role has one extra question (column "Role Question") whose heading differs per role.
// The free-text and dropdown answers are stored as text so Sheets never turns them into dates,
// numbers or formulas. CV is PDF only, saved in the same Drive folder as the other CVs.
var TARABA_ROLES = {
  'Chief Executive Officer': { tab: 'Taraba - CEO', question: 'Years in Senior Leadership' },
  'Executive Commissioner - Legal': { tab: 'Taraba - Legal', question: 'Year Called to the Bar' },
  'Executive Commissioner - Engineering & Standards': { tab: 'Taraba - Engineering', question: 'COREN Registered' },
  'Executive Commissioner - Finance & Economic Affairs': { tab: 'Taraba - Finance', question: 'Professional Certification' }
};

function getTarabaSheet(config) {
  var headers = [
    'Timestamp', 'Role', 'Full Name', 'Gender', 'Phone Number', 'Email', 'Taraba State Indigene',
    'Years of Experience', 'Current Position and Organisation', 'Highest Qualification', config.question, 'CV Link'
  ];
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(config.tab);
  if (!sheet) sheet = ss.insertSheet(config.tab);

  var current = sheet.getLastColumn() > 0 ? sheet.getRange(1, 1, 1, headers.length).getValues()[0] : [];
  if (current.join('|') !== headers.join('|')) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    // Phone column is plain text so the leading 0 (e.g. 08052033145) is kept.
    sheet.getRange(2, 5, sheet.getMaxRows() - 1, 1).setNumberFormat('@');
  }
  return sheet;
}

function handleApplyTarabaRoles(data) {
  var role = (data.role || '').toString().trim();
  if (!Object.prototype.hasOwnProperty.call(TARABA_ROLES, role)) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: 'error', message: 'Unknown role.' })
    ).setMimeType(ContentService.MimeType.JSON);
  }
  var sheet = getTarabaSheet(TARABA_ROLES[role]);

  var fullName = (data.fullName || '').toString().trim();
  var gender = (data.gender || '').toString().trim();
  var phone = (data.phone || '').toString().replace(/\D/g, '');
  var email = (data.email || '').toString().trim();
  var indigene = (data.tarabaIndigene || '').toString().trim();
  var yearsExperience = (data.yearsExperience || '').toString().trim();
  var currentPosition = (data.currentPosition || '').toString().trim().slice(0, 150);
  var highestQualification = (data.highestQualification || '').toString().trim();
  var roleAnswer = (data.roleAnswer || '').toString().trim();

  // CV: PDF only. Anything that is not a real PDF is not saved to Drive, and
  // the row says so (the website already blocks these; this is the backstop).
  var cvLink = '';
  try {
    cvLink = saveCvToDrive(data.cvBase64, data.cvFileName, 'application/pdf', fullName, true);
  } catch (err) {
    Logger.log('CV upload failed: ' + err);
    cvLink = 'Upload failed or not a PDF - contact applicant for CV';
  }

  // The typed answers are written to text-formatted cells (not appended), so a value that starts with
  // "=" or "+" is kept as plain text and never runs as a formula.
  var row = sheet.getLastRow() + 1;
  sheet.getRange(row, 2, 1, 11).setNumberFormat('@');
  sheet.getRange(row, 2, 1, 11).setValues([[role, fullName, gender, phone, email, indigene,
    yearsExperience, currentPosition, highestQualification, roleAnswer, cvLink]]);
  sheet.getRange(row, 1).setNumberFormat('yyyy-mm-dd hh:mm:ss').setValue(new Date());

  return ContentService.createTextOutput(
    JSON.stringify({ status: 'success' })
  ).setMimeType(ContentService.MimeType.JSON);
}

/* ===================== SPORTS SALES MANAGER (WUYE, ABUJA) ===================== */

// Own tab in this spreadsheet ("Sports Sales Manager"), created automatically with its
// header row on the first application. The experience and Excel/Sheets questions are Yes/No and
// saved as sent; the Instagram handle arrives from the website already cleaned up as "@name" (or
// "None"). CV is PDF only, saved in the same Drive folder as the other CVs.
// (The role was called "Sports Product Manager" until 24 Nov 2026; those earlier applications stay
// on the old "Sports Product Manager" tab, which has different columns. The function names and the
// formType "apply-sports-product-manager" were kept so nothing else has to change.)
var SPM_ROLE = 'Sports Sales Manager';
var SPM_HEADERS = [
  'Timestamp', 'Role', 'Full Name', 'Gender', 'Age (as at 31 Oct 2026)',
  'Phone Number', 'Email', 'Can Resume Immediately', 'Lives in Abuja',
  'Sales Experience', 'E-commerce Experience', 'Excel and Google Sheets', 'Instagram Handle', 'CV Link', 'Graduation Class'
];

function getSportsProductManagerSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SPM_ROLE);
  if (!sheet) sheet = ss.insertSheet(SPM_ROLE);

  var current = sheet.getLastColumn() > 0 ? sheet.getRange(1, 1, 1, SPM_HEADERS.length).getValues()[0] : [];
  if (current.join('|') !== SPM_HEADERS.join('|')) {
    sheet.getRange(1, 1, 1, SPM_HEADERS.length).setValues([SPM_HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    // Phone column is plain text so the leading 0 (e.g. 08052033145) is kept.
    sheet.getRange(2, 6, sheet.getMaxRows() - 1, 1).setNumberFormat('@');
  }
  return sheet;
}

function handleApplySportsProductManager(data) {
  var sheet = getSportsProductManagerSheet();

  var fullName = (data.fullName || '').toString().trim();
  var gender = (data.gender || '').toString().trim();
  var age = Number((data.age || '').toString().replace(/\D/g, '')) || '';
  var phone = (data.phone || '').toString().replace(/\D/g, '');
  var email = (data.email || '').toString().trim();
  var resumeImmediately = (data.resumeImmediately || '').toString().trim();
  var livesInAbuja = (data.livesInAbuja || '').toString().trim();
  var salesExperience = (data.salesExperience || '').toString().trim();
  var ecommerceExperience = (data.ecommerceExperience || '').toString().trim();
  var excelSheets = (data.excelSheets || '').toString().trim();
  var instagramHandle = (data.instagramHandle || '').toString().trim();

  var graduationClass = (data.graduationClass || '').toString().trim();

  // CV: PDF only. Anything that is not a real PDF is not saved to Drive, and
  // the row says so (the website already blocks these; this is the backstop).
  var cvLink = '';
  try {
    cvLink = saveCvToDrive(data.cvBase64, data.cvFileName, 'application/pdf', fullName, true);
  } catch (err) {
    Logger.log('CV upload failed: ' + err);
    cvLink = 'Upload failed or not a PDF - contact applicant for CV';
  }

  sheet.appendRow([new Date(), SPM_ROLE, fullName, gender, age, phone, email, resumeImmediately, livesInAbuja, salesExperience, ecommerceExperience, excelSheets, instagramHandle, cvLink, graduationClass]);
  var row = sheet.getLastRow();
  sheet.getRange(row, 6).setNumberFormat('@').setValue(phone);
  // Keep the handle as text so "@name" is never read as a formula.
  sheet.getRange(row, 13).setNumberFormat('@').setValue(instagramHandle);

  return ContentService.createTextOutput(
    JSON.stringify({ status: 'success' })
  ).setMimeType(ContentService.MimeType.JSON);
}

/* ===================== ACCOUNTANT (GWARIMPA AND KADO ESTATE, ABUJA) ===================== */

// Own tab in this spreadsheet ("Accountant"), created automatically with its header row on the
// first application. Yes/No answers and the years of experience (5 to 12) are saved as sent.
// Years are stored as text so Sheets never turns them into a date. CV is PDF only, saved in the
// same Drive folder as the other CVs. (Older Accountant applications, sent before 6 Nov 2026 with
// the old form, stay on the original applications tab.)
var ACC_ROLE = 'Accountant';
// The Kado Estate Accountant (added 31 Dec 2026) has the same questions and its own tab.
var ACC_ROLES = ['Accountant', 'Accountant (Kado Estate)'];
var ACC_HEADERS = [
  'Timestamp', 'Role', 'Full Name', 'Gender', 'Age (as at 31 Oct 2026)',
  'Phone Number', 'Email', 'Can Resume Immediately', 'Lives in Abuja',
  'ICAN Certified', 'Total Years of Experience (post NYSC)', 'CV Link', 'Graduation Class'
];

function getAccountantSheet(role) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(role);
  if (!sheet) sheet = ss.insertSheet(role);

  var current = sheet.getLastColumn() > 0 ? sheet.getRange(1, 1, 1, ACC_HEADERS.length).getValues()[0] : [];
  if (current.join('|') !== ACC_HEADERS.join('|')) {
    sheet.getRange(1, 1, 1, ACC_HEADERS.length).setValues([ACC_HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    // Phone column is plain text so the leading 0 (e.g. 08052033145) is kept.
    sheet.getRange(2, 6, sheet.getMaxRows() - 1, 1).setNumberFormat('@');
  }
  return sheet;
}

function handleApplyAccountant(data) {
  var role = (data.role || ACC_ROLE).toString().trim();
  if (ACC_ROLES.indexOf(role) === -1) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: 'error', message: 'Unknown role.' })
    ).setMimeType(ContentService.MimeType.JSON);
  }
  var sheet = getAccountantSheet(role);

  var fullName = (data.fullName || '').toString().trim();
  var gender = (data.gender || '').toString().trim();
  var age = Number((data.age || '').toString().replace(/\D/g, '')) || '';
  var phone = (data.phone || '').toString().replace(/\D/g, '');
  var email = (data.email || '').toString().trim();
  var resumeImmediately = (data.resumeImmediately || '').toString().trim();
  var livesInAbuja = (data.livesInAbuja || '').toString().trim();
  var icanCertified = (data.icanCertified || '').toString().trim();
  var yearsExperience = (data.yearsExperience || '').toString().trim();

  var graduationClass = (data.graduationClass || '').toString().trim();

  // CV: PDF only. Anything that is not a real PDF is not saved to Drive, and
  // the row says so (the website already blocks these; this is the backstop).
  var cvLink = '';
  try {
    cvLink = saveCvToDrive(data.cvBase64, data.cvFileName, 'application/pdf', fullName, true);
  } catch (err) {
    Logger.log('CV upload failed: ' + err);
    cvLink = 'Upload failed or not a PDF - contact applicant for CV';
  }

  sheet.appendRow([new Date(), role, fullName, gender, age, phone, email, resumeImmediately, livesInAbuja, icanCertified, yearsExperience, cvLink, graduationClass]);
  var row = sheet.getLastRow();
  sheet.getRange(row, 6).setNumberFormat('@').setValue(phone);
  // Keep "5", "6"... as text so Sheets never turns the answer into a number or date.
  sheet.getRange(row, 11).setNumberFormat('@').setValue(yearsExperience);

  return ContentService.createTextOutput(
    JSON.stringify({ status: 'success' })
  ).setMimeType(ContentService.MimeType.JSON);
}

/* ================= FIELD SALES OFFICER (ABUJA) ================= */

// Own tab in this spreadsheet ("Field Sales Officer"), created automatically with its header row
// on the first application. Years of sales experience is a drop-down answer ("None", "Less than
// 1 year", "1 to 2 years", ...) saved as text so Sheets never turns it into a date. CV is PDF
// only, saved in the same Drive folder as the other CVs.
var FSO_ROLE = 'Field Sales Officer';
var FSO_HEADERS = [
  'Timestamp', 'Role', 'Full Name', 'Gender', 'Age',
  'Phone Number', 'Email', 'Can Resume Immediately', 'Lives in Abuja',
  'Years of Sales Experience', 'CV Link', 'Graduation Class'
];

function getFieldSalesOfficerSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(FSO_ROLE);
  if (!sheet) sheet = ss.insertSheet(FSO_ROLE);

  var current = sheet.getLastColumn() > 0 ? sheet.getRange(1, 1, 1, FSO_HEADERS.length).getValues()[0] : [];
  if (current.join('|') !== FSO_HEADERS.join('|')) {
    sheet.getRange(1, 1, 1, FSO_HEADERS.length).setValues([FSO_HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    // Phone column is plain text so the leading 0 (e.g. 08052033145) is kept.
    sheet.getRange(2, 6, sheet.getMaxRows() - 1, 1).setNumberFormat('@');
  }
  return sheet;
}

function handleApplyFieldSalesOfficer(data) {
  var sheet = getFieldSalesOfficerSheet();

  var fullName = (data.fullName || '').toString().trim();
  var gender = (data.gender || '').toString().trim();
  var age = Number((data.age || '').toString().replace(/\D/g, '')) || '';
  var phone = (data.phone || '').toString().replace(/\D/g, '');
  var email = (data.email || '').toString().trim();
  var resumeImmediately = (data.resumeImmediately || '').toString().trim();
  var livesInAbuja = (data.livesInAbuja || '').toString().trim();
  var yearsExperience = (data.yearsExperience || '').toString().trim();

  var graduationClass = (data.graduationClass || '').toString().trim();

  // CV: PDF only. Anything that is not a real PDF is not saved to Drive, and
  // the row says so (the website already blocks these; this is the backstop).
  var cvLink = '';
  try {
    cvLink = saveCvToDrive(data.cvBase64, data.cvFileName, 'application/pdf', fullName, true);
  } catch (err) {
    Logger.log('CV upload failed: ' + err);
    cvLink = 'Upload failed or not a PDF - contact applicant for CV';
  }

  sheet.appendRow([new Date(), FSO_ROLE, fullName, gender, age, phone, email, resumeImmediately, livesInAbuja, yearsExperience, cvLink, graduationClass]);
  var row = sheet.getLastRow();
  sheet.getRange(row, 6).setNumberFormat('@').setValue(phone);
  sheet.getRange(row, 10).setNumberFormat('@').setValue(yearsExperience);

  return ContentService.createTextOutput(
    JSON.stringify({ status: 'success' })
  ).setMimeType(ContentService.MimeType.JSON);
}

/* ================= MINING INTERNSHIP (BAUCHI, JOS AND NASARAWA) ================= */

// Own tab in this spreadsheet ("Mining Internship"), created automatically with its header row on the
// first application. The CV is OPTIONAL: when one is attached it must be a real PDF and is saved in the
// same Drive folder as the other CVs; when there is none the CV Link cell is left empty.
// Free-text answers are kept as plain text so nothing a visitor types can run as a formula.
var MI_ROLE = 'Mining Internship';
var MI_HEADERS = [
  'Timestamp', 'Role', 'Full Name', 'Gender', 'Age',
  'Phone Number', 'Email', 'Preferred Location', 'Current City and State',
  'Highest Qualification', 'Willing to Live at Site Accommodation', 'CV Link'
];

function getMiningInternshipSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(MI_ROLE);
  if (!sheet) sheet = ss.insertSheet(MI_ROLE);

  var current = sheet.getLastColumn() > 0 ? sheet.getRange(1, 1, 1, MI_HEADERS.length).getValues()[0] : [];
  if (current.join('|') !== MI_HEADERS.join('|')) {
    sheet.getRange(1, 1, 1, MI_HEADERS.length).setValues([MI_HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    // Phone column is plain text so the leading 0 (e.g. 08052033145) is kept.
    sheet.getRange(2, 6, sheet.getMaxRows() - 1, 1).setNumberFormat('@');
  }
  return sheet;
}

function handleApplyMiningInternship(data) {
  var sheet = getMiningInternshipSheet();

  var fullName = (data.fullName || '').toString().trim().slice(0, 120);
  var gender = (data.gender || '').toString().trim();
  var age = Number((data.age || '').toString().replace(/\D/g, '')) || '';
  var phone = (data.phone || '').toString().replace(/\D/g, '');
  var email = (data.email || '').toString().trim().slice(0, 200);
  var preferredLocation = (data.preferredLocation || '').toString().trim();
  var currentLocation = (data.currentLocation || '').toString().trim().slice(0, 120);
  var qualification = (data.qualification || '').toString().trim();
  var siteAccommodation = (data.siteAccommodation || '').toString().trim();

  // Never let a typed answer turn into a formula.
  if (/^[=+\-@]/.test(fullName)) fullName = "'" + fullName;
  if (/^[=+\-@]/.test(currentLocation)) currentLocation = "'" + currentLocation;

  // CV (optional): PDF only. Anything that is not a real PDF is not saved to Drive, and
  // the row says so (the website already blocks these; this is the backstop).
  var cvLink = '';
  if (data.cvBase64) {
    try {
      cvLink = saveCvToDrive(data.cvBase64, data.cvFileName, 'application/pdf', fullName, true);
    } catch (err) {
      Logger.log('CV upload failed: ' + err);
      cvLink = 'Upload failed or not a PDF - contact applicant for CV';
    }
  }

  sheet.appendRow([new Date(), MI_ROLE, fullName, gender, age, phone, email, preferredLocation, currentLocation, qualification, siteAccommodation, cvLink]);
  var row = sheet.getLastRow();
  sheet.getRange(row, 6).setNumberFormat('@').setValue(phone);

  return ContentService.createTextOutput(
    JSON.stringify({ status: 'success' })
  ).setMimeType(ContentService.MimeType.JSON);
}

/* ================= PERSONAL DRIVER (KADO ESTATE, ABUJA) ================= */

// Own tab in this spreadsheet ("Personal Driver"), created automatically with its header row on the
// first application. The CV is compulsory (PDF only, saved in the same Drive folder as the other CVs). "Where do you live in Abuja?" is an Area Council
// dropdown (Abaji, Abuja Municipal (AMAC), Bwari, Gwagwalada, Kuje, Kwali); "Do you live near Kado?"
// is Yes/No; years of driving experience is a drop-down answer ("Less than 1 year", "1 to 2 years",
// ...) saved as text so Sheets never turns it into a date. "Valid driver's license" is two tick boxes
// on the website (only one can be ticked) and arrives as "Yes" or "No".
var PD_ROLE = 'Personal Driver';
var PD_HEADERS = [
  'Timestamp', 'Role', 'Full Name', 'Gender', 'Age',
  'Phone Number', 'Email', 'Area Council (LGA)', 'Lives Near Kado',
  'Years of Driving Experience', 'Valid Driver\'s License', 'CV Link'
];

function getPersonalDriverSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(PD_ROLE);
  if (!sheet) sheet = ss.insertSheet(PD_ROLE);

  var current = sheet.getLastColumn() > 0 ? sheet.getRange(1, 1, 1, PD_HEADERS.length).getValues()[0] : [];
  if (current.join('|') !== PD_HEADERS.join('|')) {
    sheet.getRange(1, 1, 1, PD_HEADERS.length).setValues([PD_HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    // Phone column is plain text so the leading 0 (e.g. 08052033145) is kept.
    sheet.getRange(2, 6, sheet.getMaxRows() - 1, 1).setNumberFormat('@');
  }
  return sheet;
}

function handleApplyPersonalDriver(data) {
  var sheet = getPersonalDriverSheet();

  var fullName = (data.fullName || '').toString().trim().slice(0, 120);
  var gender = (data.gender || '').toString().trim();
  var age = Number((data.age || '').toString().replace(/\D/g, '')) || '';
  var phone = (data.phone || '').toString().replace(/\D/g, '');
  var email = (data.email || '').toString().trim().slice(0, 200);
  var areaCouncil = (data.areaCouncil || '').toString().trim();
  var livesNearKado = (data.livesNearKado || '').toString().trim();
  var yearsExperience = (data.yearsExperience || '').toString().trim();
  var validLicense = (data.validLicense || '').toString().trim();   // "Yes" or "No"

  // CV: PDF only. Anything that is not a real PDF is not saved to Drive, and
  // the row says so (the website already blocks these; this is the backstop).
  var cvLink = '';
  try {
    cvLink = saveCvToDrive(data.cvBase64, data.cvFileName, 'application/pdf', fullName, true);
  } catch (err) {
    Logger.log('CV upload failed: ' + err);
    cvLink = 'Upload failed or not a PDF - contact applicant for CV';
  }

  // Never let a typed answer turn into a formula.
  if (/^[=+\-@]/.test(fullName)) fullName = "'" + fullName;

  sheet.appendRow([new Date(), PD_ROLE, fullName, gender, age, phone, email, areaCouncil, livesNearKado, yearsExperience, validLicense, cvLink]);
  var row = sheet.getLastRow();
  sheet.getRange(row, 6).setNumberFormat('@').setValue(phone);
  sheet.getRange(row, 10).setNumberFormat('@').setValue(yearsExperience);

  return ContentService.createTextOutput(
    JSON.stringify({ status: 'success' })
  ).setMimeType(ContentService.MimeType.JSON);
}

/* ================= SALES COMMUNICATIONS INTERNS (LAGOS AND ABUJA) ================= */

// Own tab in this spreadsheet ("Sales Communications Interns"), created automatically with its header row on
// the first application. The CV is compulsory (PDF only, saved in the same Drive folder as the other CVs).
// Preferred location is Abuja or Lagos, NYSC served and Can resume immediately are Yes/No, and the industry
// is Real Estate, Construction or Mining. Typed answers are kept as plain text so nothing can run as a formula.
var SCI_ROLE = 'Sales Communications Interns';
var SCI_HEADERS = [
  'Timestamp', 'Role', 'Full Name', 'Gender', 'Age',
  'Phone Number', 'Email', 'Can Resume Immediately', 'Preferred Location',
  'NYSC Served', 'Industry', 'CV Link'
];

function getSalesCommunicationsInternsSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SCI_ROLE);
  if (!sheet) sheet = ss.insertSheet(SCI_ROLE);

  var current = sheet.getLastColumn() > 0 ? sheet.getRange(1, 1, 1, SCI_HEADERS.length).getValues()[0] : [];
  if (current.join('|') !== SCI_HEADERS.join('|')) {
    sheet.getRange(1, 1, 1, SCI_HEADERS.length).setValues([SCI_HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    // Phone column is plain text so the leading 0 (e.g. 08052033145) is kept.
    sheet.getRange(2, 6, sheet.getMaxRows() - 1, 1).setNumberFormat('@');
  }
  return sheet;
}

function handleApplySalesCommunicationsInterns(data) {
  var sheet = getSalesCommunicationsInternsSheet();

  var fullName = (data.fullName || '').toString().trim().slice(0, 120);
  var gender = (data.gender || '').toString().trim();
  var age = Number((data.age || '').toString().replace(/\D/g, '')) || '';
  var phone = (data.phone || '').toString().replace(/\D/g, '');
  var email = (data.email || '').toString().trim().slice(0, 200);
  var resumeImmediately = (data.resumeImmediately || '').toString().trim();
  var preferredLocation = (data.preferredLocation || '').toString().trim();
  var nyscServed = (data.nyscServed || '').toString().trim();
  var industry = (data.industry || '').toString().trim();

  // CV: PDF only. Anything that is not a real PDF is not saved to Drive, and
  // the row says so (the website already blocks these; this is the backstop).
  var cvLink = '';
  try {
    cvLink = saveCvToDrive(data.cvBase64, data.cvFileName, 'application/pdf', fullName, true);
  } catch (err) {
    Logger.log('CV upload failed: ' + err);
    cvLink = 'Upload failed or not a PDF - contact applicant for CV';
  }

  // Never let a typed answer turn into a formula.
  if (/^[=+\-@]/.test(fullName)) fullName = "'" + fullName;

  sheet.appendRow([new Date(), SCI_ROLE, fullName, gender, age, phone, email, resumeImmediately, preferredLocation, nyscServed, industry, cvLink]);
  var row = sheet.getLastRow();
  sheet.getRange(row, 6).setNumberFormat('@').setValue(phone);

  return ContentService.createTextOutput(
    JSON.stringify({ status: 'success' })
  ).setMimeType(ContentService.MimeType.JSON);
}

/* ================= HOME CHEF (WUYE AND WUSE 2, ABUJA) ================= */

// Own tab in this spreadsheet ("Home Chef"), created automatically with its header row on the
// first application. Yes/No answers and the years of experience (2 to 10) are saved as sent.
// Years are stored as text so Sheets never turns them into a date. The Instagram handle arrives
// from the website already cleaned up as "@name" (or "None"). CV is PDF only, saved in the same
// Drive folder as the other CVs.
var HC_ROLE = 'Home Chef';
var HC_HEADERS = [
  'Timestamp', 'Role', 'Full Name', 'Gender', 'Age (as at 31 Oct 2026)',
  'Phone Number', 'Email', 'Can Resume Immediately', 'Lives in Abuja',
  'Years of Experience', 'Culinary School Certificate', 'Instagram Handle', 'CV Link',
  'Work Location (Wuye or Wuse 2)'
];

function getHomeChefSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(HC_ROLE);
  if (!sheet) sheet = ss.insertSheet(HC_ROLE);

  var current = sheet.getLastColumn() > 0 ? sheet.getRange(1, 1, 1, HC_HEADERS.length).getValues()[0] : [];
  if (current.join('|') !== HC_HEADERS.join('|')) {
    sheet.getRange(1, 1, 1, HC_HEADERS.length).setValues([HC_HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    // Phone column is plain text so the leading 0 (e.g. 08052033145) is kept.
    sheet.getRange(2, 6, sheet.getMaxRows() - 1, 1).setNumberFormat('@');
  }
  return sheet;
}

function handleApplyHomeChef(data) {
  var sheet = getHomeChefSheet();

  var fullName = (data.fullName || '').toString().trim();
  var gender = (data.gender || '').toString().trim();
  var age = Number((data.age || '').toString().replace(/\D/g, '')) || '';
  var phone = (data.phone || '').toString().replace(/\D/g, '');
  var email = (data.email || '').toString().trim();
  var resumeImmediately = (data.resumeImmediately || '').toString().trim();
  var livesInAbuja = (data.livesInAbuja || '').toString().trim();
  var yearsExperience = (data.yearsExperience || '').toString().trim();
  var culinaryCertificate = (data.culinaryCertificate || '').toString().trim();
  var instagramHandle = (data.instagramHandle || '').toString().trim();
  // Only the two real locations are accepted; anything else is left blank.
  var workLocation = (data.workLocation || '').toString().trim();
  if (workLocation !== 'Wuye' && workLocation !== 'Wuse 2') workLocation = '';

  // CV: PDF only. Anything that is not a real PDF is not saved to Drive, and
  // the row says so (the website already blocks these; this is the backstop).
  var cvLink = '';
  try {
    cvLink = saveCvToDrive(data.cvBase64, data.cvFileName, 'application/pdf', fullName, true);
  } catch (err) {
    Logger.log('CV upload failed: ' + err);
    cvLink = 'Upload failed or not a PDF - contact applicant for CV';
  }

  // The location goes in the LAST column so rows saved before it was added stay aligned.
  sheet.appendRow([new Date(), HC_ROLE, fullName, gender, age, phone, email, resumeImmediately, livesInAbuja, yearsExperience, culinaryCertificate, instagramHandle, cvLink, workLocation]);
  var row = sheet.getLastRow();
  sheet.getRange(row, 6).setNumberFormat('@').setValue(phone);
  // Keep "2", "3"... as text so Sheets never turns the answer into a number or date, and
  // keep the handle as text so "@name" is never read as a formula.
  sheet.getRange(row, 10).setNumberFormat('@').setValue(yearsExperience);
  sheet.getRange(row, 12).setNumberFormat('@').setValue(instagramHandle);

  return ContentService.createTextOutput(
    JSON.stringify({ status: 'success' })
  ).setMimeType(ContentService.MimeType.JSON);
}

/* ===================== PAID INTERNSHIP PROGRAMME (ABUJA) ===================== */

// Own tab in this spreadsheet ("Paid Internship"), created automatically with its header row on
// the first application. University is the dropdown choice; when the applicant picks "Other" the
// typed name is saved as "Other: <name>". CV is PDF only, saved in the same Drive folder as the others.
var PI_ROLE = 'Paid Internship Programme';
var PI_TAB = 'Paid Internship';
var PI_HEADERS = [
  'Timestamp', 'Role', 'Full Name', 'Gender', 'Age (as at 31 Oct 2026)',
  'Phone Number', 'Email', 'LinkedIn URL', 'Can Resume Immediately', 'Location',
  'Year of Graduation', 'University of Graduation', 'CV Link', 'Graduation Class'
];

function getPaidInternshipSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(PI_TAB);
  if (!sheet) sheet = ss.insertSheet(PI_TAB);

  var current = sheet.getLastColumn() > 0 ? sheet.getRange(1, 1, 1, PI_HEADERS.length).getValues()[0] : [];
  if (current.join('|') !== PI_HEADERS.join('|')) {
    sheet.getRange(1, 1, 1, PI_HEADERS.length).setValues([PI_HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    // Phone column is plain text so the leading 0 (e.g. 08052033145) is kept.
    sheet.getRange(2, 6, sheet.getMaxRows() - 1, 1).setNumberFormat('@');
  }
  return sheet;
}

function handleApplyPaidInternship(data) {
  var sheet = getPaidInternshipSheet();

  var fullName = (data.fullName || '').toString().trim();
  var gender = (data.gender || '').toString().trim();
  var age = Number((data.age || '').toString().replace(/\D/g, '')) || '';
  var phone = (data.phone || '').toString().replace(/\D/g, '');
  var email = (data.email || '').toString().trim();
  var resumeImmediately = (data.resumeImmediately || '').toString().trim();
  var linkedinUrl = (data.linkedinUrl || '').toString().trim().substring(0, 200);
  if (/^[=+\-@]/.test(linkedinUrl)) linkedinUrl = "'" + linkedinUrl;  // never let a cell turn into a formula
  var location = (data.location || '').toString().trim().substring(0, 60);
  var graduationYear = (data.graduationYear || '').toString().trim();
  var university = (data.university || '').toString().trim().substring(0, 150);
  var universityOther = (data.universityOther || '').toString().trim().substring(0, 120);
  if (university === 'Other') university = 'Other: ' + universityOther;

  var graduationClass = (data.graduationClass || '').toString().trim();

  // CV: PDF only. Anything that is not a real PDF is not saved to Drive, and
  // the row says so (the website already blocks these; this is the backstop).
  var cvLink = '';
  try {
    cvLink = saveCvToDrive(data.cvBase64, data.cvFileName, 'application/pdf', fullName, true);
  } catch (err) {
    Logger.log('CV upload failed: ' + err);
    cvLink = 'Upload failed or not a PDF - contact applicant for CV';
  }

  sheet.appendRow([new Date(), PI_ROLE, fullName, gender, age, phone, email, linkedinUrl, resumeImmediately, location, graduationYear, university, cvLink, graduationClass]);
  var row = sheet.getLastRow();
  sheet.getRange(row, 6).setNumberFormat('@').setValue(phone);

  return ContentService.createTextOutput(
    JSON.stringify({ status: 'success' })
  ).setMimeType(ContentService.MimeType.JSON);
}

/* ============================== SHARED HELPERS ============================== */

function saveCvToDrive(base64, fileName, mimeType, applicantName, pdfOnly) {
  if (!base64) return '';

  if (pdfOnly) {
    // A real PDF starts with "%PDF-" (base64 "JVBERi0"). Reject anything else.
    if (String(base64).indexOf('JVBERi0') !== 0) throw new Error('Not a PDF file');
  }

  var folder = getOrCreateApplicationsFolder();
  var safeName = (applicantName || 'Applicant').replace(/[^a-zA-Z0-9 -]/g, '').trim();
  var cleanName = safeName + ' - ' + (fileName || 'CV.pdf');

  var bytes = Utilities.base64Decode(base64);
  var blob = Utilities.newBlob(bytes, mimeType || 'application/pdf', cleanName);
  var file = folder.createFile(blob);

  // Anyone with the link can view (not edit) — this is what lets the
  // Sheet's CV Link column open directly for whoever reviews it.
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

  return file.getUrl();
}

function getOrCreateApplicationsFolder() {
  var folderName = 'Traction Outsourcing - Job Applications';
  var folders = DriveApp.getFoldersByName(folderName);
  if (folders.hasNext()) return folders.next();
  return DriveApp.createFolder(folderName);
}

/* ============================== SPAM GUARD ============================== */

// The website forms send two extra fields: a hidden trap field (website_url,
// always empty for real people) and elapsedMs (how long the page had been open
// when the form was sent). Spam bots fill the trap, send instantly, or post
// straight to this script without the fields. Those entries are NOT added to
// your sheets or emailed. They are written to a tab called "Blocked" so that,
// if a real person is ever caught by mistake, you can still see their details.
// Phone numbers are not restricted, so international numbers work.
var MIN_FILL_MS = 3000;

function checkSpam(data) {
  if (data.website_url) return 'Hidden trap field filled in';
  if (data.elapsedMs === undefined || data.elapsedMs === null || data.elapsedMs === '' || isNaN(Number(data.elapsedMs))) {
    return 'Speed check missing (not sent from the website form)';
  }
  if (Number(data.elapsedMs) < MIN_FILL_MS) return 'Submitted too fast (' + data.elapsedMs + ' ms)';
  return '';
}

function logBlocked(formName, reason, data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Blocked');
  if (!sheet) {
    sheet = ss.insertSheet('Blocked');
    sheet.getRange(1, 1, 1, 7).setValues([['Timestamp', 'Form', 'Reason', 'Page', 'Name', 'Email', 'Phone']]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  function clip(v) { return (v === undefined || v === null ? '' : String(v)).slice(0, 200); }
  var name = data.name || data.fullName || [data.firstName, data.lastName].join(' ');
  var row = sheet.getLastRow() + 1;
  // Plain text, so nothing a spammer types can be treated as a formula.
  sheet.getRange(row, 1, 1, 7).setNumberFormat('@').setValues([[
    new Date().toISOString(), formName, reason, clip(data.sourcePage), clip(name), clip(data.email), clip(data.phone)
  ]]);
  // Keep the log small: only the latest 500 blocked entries are kept.
  if (sheet.getLastRow() > 501) sheet.deleteRows(2, sheet.getLastRow() - 501);
}

function okResponse() {
  return ContentService.createTextOutput(JSON.stringify({ status: 'success' })).setMimeType(ContentService.MimeType.JSON);
}
```

## Part C — Deploy it as a Web App

1. In the Apps Script editor, click **Deploy → New deployment**.
2. Click the gear icon next to "Select type" and choose **Web app**.
3. Set:
   - **Execute as:** Me (your account)
   - **Who has access:** Anyone
4. Click **Deploy**.
5. Google will ask you to authorize the script — click through the
   permission screens (it will warn you it's an unverified app, since
   this is your own personal script, not a published product; click
   **Advanced → Go to Job Applications Handler (unsafe)** to proceed —
   normal and expected for scripts you write yourself). This script asks
   for permission to read/write your Google Drive (to save CVs) and edit
   the Sheet — that's expected.
6. Copy the **Web app URL** it gives you. It looks like:
   `https://script.google.com/macros/s/XXXXXXXXXXXX/exec`

## Part D — Wire it into the site

Open `/js/apply-form.js` in the repo and replace the placeholder with
your copied URL:

```javascript
const APPLY_FORM_SCRIPT_URL = "REPLACE_WITH_YOUR_DEPLOYED_APPS_SCRIPT_URL";
```
becomes
```javascript
const APPLY_FORM_SCRIPT_URL = "https://script.google.com/macros/s/XXXXXXXXXXXX/exec";
```

Commit and push, or send the URL back to me and I'll wire it in, rebuild,
and re-ship it.

## Redeploying after changes

If you edit the Apps Script code later, you need to create a **new
deployment** (Deploy → Manage deployments → Edit → New version) for the
change to go live — editing the code alone does not update the existing
URL, so nothing needs to change on the website side afterward.

## Testing it

Submit the form on the live site with a small real PDF (under 5MB) and
confirm: a new row appears in the Sheet, and the CV Link column has a
working link to a PDF in Drive. If nothing appears, open the
Apps Script editor → **Executions** (left sidebar) to see if the request
came in and whether it threw an error. (Do not test by clicking the
Run ▶ button in the editor — that calls `doPost()` with no request data
and always fails with a "postData" error; that's expected and not a sign
anything is broken. Always test via the real form.)

A few things worth knowing about the CV upload specifically:

- The form only accepts PDF files up to 5MB, checked both before upload
  (in the browser) and implicitly by what the Apps Script can handle in
  one request — this keeps submissions fast and reliable.
- If an applicant's CV somehow fails to save, their other details are
  still recorded in the Sheet with a note in the CV Link column, so no
  application is silently lost.

## Reusing this for a future job posting

Duplicate the `/apply/real-estate-sales-manager-100/` page's content file for the new role, change the
headline and any role-specific copy, and duplicate `/js/apply-form.js`
with a new `APPLY_ROLE_TITLE` (or just change it if you're replacing the
current posting) — point the new copy at the **same**
`APPLY_FORM_SCRIPT_URL`. Every submission already carries a `Role` column
in the Sheet, so applications for different postings stay clearly
labelled in the same tab without any Apps Script changes.

## Optional: get an email when a new application comes in

Since there's no automated alert, if you'd like a nudge whenever someone
applies (rather than checking the Sheet manually), Google Sheets has a
built-in notification feature that needs no code at all: in the Sheet, go
to **Tools → Notification rules**, and set it to email you when a user
submits a form / makes any changes. This is entirely optional — every
application is safely recorded in the Sheet and Drive either way.

## Storekeeper Kuje tab (Storekeeping Assistant form)

The Storekeeping Assistant form (`/apply/storekeeping-assistant-kuje/`, script `/js/apply-storekeeper-form.js`)
posts to the **same Web App URL** as the Real Estate form, but with
`formType: "apply-storekeeper"`. The script above (`handleApplyStorekeeper`)
files those entries on a tab named **Storekeeper Kuje** in the same spreadsheet,
leaving the first tab (Real Estate Sales Manager) untouched.

Columns: `Timestamp | Role | First Name | Last Name | Gender | Where in Abuja (Area Council) | Date of Birth | Can Resume Immediately | Phone Number | Email | CV Link`

The form also collects an 11-digit phone number (digits only, kept as text so the leading 0 stays), an email address and a CV that must be a PDF (max 5MB). The CV is saved in the same Drive folder as the Real Estate CVs and linked in the **CV Link** column.

**To switch this on you must update the Apps Script once** (the website change alone
is not enough, because the old script does not know about this form):

1. Open the Sheet, then **Extensions → Apps Script**.
2. Replace the code with the full script in Part B above (it now includes
   `handleApplyStorekeeper`) and save.
3. **Deploy → Manage deployments → pencil (Edit) → Version: New version → Deploy.**
   Editing an existing deployment keeps the same Web App URL, so nothing changes on the website.
4. Test with the live form, then check that a **Storekeeper Kuje** tab appears with the header row and your test entry.

Until step 3 is done, Storekeeper submissions reach the old script, which ignores
unknown form types, so they are NOT saved. Do the redeploy before announcing the job.

## Business Strategy Officer tab

The Business Strategy Officer form (`/apply/business-strategy-officer/`, script `/js/apply-business-strategy-form.js`)
posts to the same Web App URL with `formType: "apply-strategy-officer"`. The script above
(`handleApplyStrategyOfficer`) files those entries on a tab named **Business Strategy Officer**,
created automatically on the first submission.

Columns: `Timestamp | Role | Full Name | Email Address | Phone Number | Location (Area Council) | Years of Work Experience | Organizational Design Essay | Essay Word Count | CV Link`

The form collects full name, email, an 11-digit phone number (digits only), location (Abuja area council), years of experience (2, 3, 4 or 5+), a short "Organizational Design" essay (maximum 150 words, any letters, numbers, signs and spaces) and a PDF CV (max 5MB).

**Update the Apps Script once before announcing the job:** open the Sheet, **Extensions → Apps Script**, replace the code with the full script above, save, then **Deploy → Manage deployments → pencil (Edit) → Version: New version → Deploy**. The Web App URL stays the same. Until that is done, submissions from this form are not saved.

## Building future application forms

New forms on the careers hub should follow the Storekeeper form (`/apply/storekeeping-assistant-kuje/`):

- **Phone number:** use a field with `"digits": 11` (see `apply-storekeeping-assistant-kuje.json`). It accepts digits only, stops at 11, and shows a live "0/11" counter. A pasted `+234...` number is converted to the 0-format.
- **Email:** a field with `"input_type": "email"`.
- **CV:** a field with `"input_type": "file"` and `"accept": ".pdf,application/pdf"`, placed last. Load `/js/apply-fields.js` before the page script and call `window.applyFields.isPdf(file)` to reject anything that is not a real PDF (checks name, type and the file's first bytes).
- **Short written answer:** a field with `"input_type": "textarea"` and `"max_words": 150` gives a text box with a live "0/150 words" counter that cuts off extra words. Load `/js/apply-fields.js` first.
- **Job description / benefits:** a `"bullet-columns"` section placed just above the form section.
- **Salary on the careers card:** add `"salary": "₦100,000/month"` to the job in `apply.json`.
