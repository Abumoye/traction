# Real estate leads: Traction Properties Leads sheet

Every pop-up form on tolnigeria.com/real-estate/ (the hub, area pages, lists
and property pages) sends its enquiry to a separate Google Sheet,
**Traction Properties Leads**, in the tractionoutsourcing Google Drive.

## What each row records

| Column | Example |
| --- | --- |
| Timestamp | 07/12/2026 09:14 |
| Short Code | R-100AB |
| Product Page | House for rent / House for sale / Land for sale / Real estate overview |
| Product Type | 4 Bedroom Duplex, Estate land plot |
| Product | 4-Bedroom Terrace Duplex + BQ, Lifecamp, Abuja |
| Page Section | Hero, Available Now - Houses For Rent, Final call to action, Enquiry link (chatgpt) |
| Name, Phone Number, Email | from the form |
| Page URL | the full page address, including ?utm_ tags |
| Source Details | page path, email campaign reference and listing description |
| Message | what the visitor typed in the Message box (optional) |
| Area | the area page the form was opened on, e.g. Lifecamp (blank on the hub and all-Abuja lists) |

An email also goes to tractionoutsourcing@gmail.com for every enquiry.
Company Name is not asked for on the real estate forms; they ask for name,
phone, email and an optional Message. Message and Area are columns L and M
(added in script version 2; older rows leave them empty).

## Short codes

See `source/content/property-id-registry.json`. Format `T-###AA`: R = rent,
S = sale, L = land. Add a new listing's code there before putting it on the
page, then follow `source/BUILD.md` (section "Traction Properties pages").

## Enquiry links (for AI assistants, WhatsApp, ads)

`https://tolnigeria.com/real-estate/<area>/<list>/<property>/?enquire=<short code>`
opens the form for that listing straight away, e.g.
`https://tolnigeria.com/real-estate/lifecamp/rent/4-bedroom-terrace-duplex-bq/?enquire=R-100AB`.
Old links of the form `/real-estate/for-rent/?enquire=R-100AB` still work: the
old page forwards the visitor to the listing's new page with the code kept.
Add `&utm_source=whatsapp` (or instagram, chatgpt...) and the Page Section
column shows "Enquiry link (whatsapp)".

## The script

The code is `docs/real-estate-lead-handler.gs`, in the sheet under
Extensions -> Apps Script, deployed as a web app (Execute as: Me, Who has
access: Anyone). Its /exec URL is `REAL_ESTATE_SCRIPT_URL` in
`source/static/js/lead-popup.js` (Apps Script project "Traction Properties Lead Handler", owned by tractionoutsourcing@gmail.com). While that is empty, real estate
enquiries go to the main Traction Outsourcing Leads sheet instead.
After editing the script, deploy a **new version** (Deploy -> Manage
deployments -> pencil -> New version), or the site keeps the old code.
