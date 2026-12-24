/* =====================================================================
   Traction Properties Leads — Google Apps Script web app (version 2)
   Receives every enquiry from the pop-up forms on tolnigeria.com/real-estate/
   (see source/static/js/lead-popup.js, REAL_ESTATE_SCRIPT_URL) and adds one
   row to the "Leads" tab of the "Traction Properties Leads" sheet, then
   emails tractionoutsourcing@gmail.com.

   Columns:
     Timestamp | Short Code | Product Page | Product Type | Product |
     Page Section | Name | Phone Number | Email | Page URL | Source Details |
     Message | Area

   Message       what the visitor typed in the pop-up's Message box (optional)
   Area          the area of the page the form was opened on (e.g. Lifecamp);
                 empty on the hub and the all-Abuja lists

   Version 2 adds Message and Area as columns L and M. Old rows keep their
   place (those two cells are simply empty for them) and the header row
   upgrades itself on the next enquiry.

   Short Code    e.g. R-100AB (R = rent, S = sale, L = land; see
                 source/content/property-id-registry.json)
   Product Page  House for rent / House for sale / Land for sale /
                 Real estate overview
   Page Section  the part of the page the form was opened from (Hero, the
                 listings section heading, Final call to action, or
                 "Enquiry link (...)" when someone arrived from an AI
                 assistant or shared ?enquire= link)

   The tab and header row are created automatically on the first enquiry.
   Spam checks match the other site forms (docs/form-spam-protection.md).
   After any change to this code: Deploy -> Manage deployments -> pencil ->
   Version: New version -> Deploy, or the live form keeps the old code.
   ===================================================================== */

var NOTIFY_TO = 'tractionoutsourcing@gmail.com';
var HEADERS = [
  'Timestamp', 'Short Code', 'Product Page', 'Product Type', 'Product',
  'Page Section', 'Name', 'Phone Number', 'Email', 'Page URL', 'Source Details',
  'Message', 'Area'
];
var MIN_FILL_MS = 3000;

function doPost(e) {
  if (!e || !e.postData || !e.postData.contents) {
    return json({ status: 'error', message: 'No form data received. This only works when called from the website form.' });
  }
  var data;
  try { data = JSON.parse(e.postData.contents); } catch (err) { return json({ status: 'error', message: 'Bad data' }); }

  var spam = checkSpam(data);
  if (spam) { logBlocked(spam, data); return json({ status: 'success' }); }

  var sheet = getLeadsSheet();
  var row = [
    new Date(),
    clip(data.productCode), clip(data.productPage), clip(data.productType), clip(data.productName),
    clip(data.section), clip(data.name), clip(data.phone), clip(data.email),
    clip(data.pageUrl || data.sourcePage), clip(data.sourcePage),
    clipLong(data.message), clip(data.area)
  ];
  var r = sheet.getLastRow() + 1;
  // Plain text for everything except the timestamp, so a leading 0 in a
  // phone number is kept and nothing typed can run as a formula.
  sheet.getRange(r, 2, 1, row.length - 1).setNumberFormat('@');
  sheet.getRange(r, 1, 1, row.length).setValues([row]);

  MailApp.sendEmail({
    to: NOTIFY_TO,
    subject: 'Real Estate Lead: ' + (data.productCode ? data.productCode + ' ' : '') + (data.name || 'Unknown'),
    body: 'Short code: ' + (data.productCode || '-') +
          '\nProduct page: ' + (data.productPage || '-') +
          '\nProduct type: ' + (data.productType || '-') +
          '\nProduct: ' + (data.productName || '-') +
          '\nPage section: ' + (data.section || '-') +
          '\nArea: ' + (data.area || '-') +
          '\n\nName: ' + (data.name || '') +
          '\nPhone: ' + (data.phone || '') +
          '\nEmail: ' + (data.email || '') +
          '\n\nMessage: ' + (data.message || '-') +
          '\n\nPage: ' + (data.pageUrl || data.sourcePage || '')
  });
  return json({ status: 'success' });
}

function doGet() {
  return json({ status: 'ok', message: 'Traction Properties Leads handler is running.' });
}

function getLeadsSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Leads') || ss.insertSheet('Leads');
  var current = sheet.getLastColumn() > 0 ? sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0] : [];
  if (current.join('|') !== HEADERS.join('|')) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS])
      .setFontWeight('bold').setBackground('#1a2f6e').setFontColor('#ffffff');
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(5, 320);
    sheet.setColumnWidth(6, 260);
    sheet.setColumnWidth(10, 320);
    sheet.setColumnWidth(12, 360);
    sheet.setColumnWidth(13, 120);
  }
  return sheet;
}

function checkSpam(data) {
  if (data.website_url) return 'Hidden trap field filled in';
  if (data.elapsedMs === undefined || data.elapsedMs === null || data.elapsedMs === '' || isNaN(Number(data.elapsedMs))) {
    return 'Speed check missing (not sent from the website form)';
  }
  if (Number(data.elapsedMs) < MIN_FILL_MS) return 'Submitted too fast (' + data.elapsedMs + ' ms)';
  return '';
}

function logBlocked(reason, data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Blocked');
  if (!sheet) {
    sheet = ss.insertSheet('Blocked');
    sheet.getRange(1, 1, 1, 7).setValues([['Timestamp', 'Reason', 'Short Code', 'Page', 'Name', 'Email', 'Phone']]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  var r = sheet.getLastRow() + 1;
  sheet.getRange(r, 1, 1, 7).setNumberFormat('@').setValues([[
    new Date().toISOString(), reason, clip(data.productCode), clip(data.pageUrl || data.sourcePage),
    clip(data.name), clip(data.email), clip(data.phone)
  ]]);
  if (sheet.getLastRow() > 501) sheet.deleteRows(2, sheet.getLastRow() - 501);
}

function clipLong(v) { return (v === undefined || v === null ? '' : String(v)).slice(0, 1500); }
function clip(v) { return (v === undefined || v === null ? '' : String(v)).slice(0, 300); }
function json(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
