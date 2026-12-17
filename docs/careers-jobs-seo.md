# Careers: how jobs reach Google, job boards and AI tools

All open roles live in one file: `source/content/jobs.json`. Every build reads it and produces:

- `JobPosting` structured data (JSON-LD) on each job page, which is what Google for Jobs reads.
- A `CollectionPage` + `ItemList` on `/apply/` listing every open role.
- `/jobs.json` (for AI tools and any site that reads JSON) and `/jobs.xml` (an Indeed-style feed that job aggregators accept).
- `<link rel="alternate">` tags on `/apply/` pointing to both feeds, and a careers section in `llms.txt`.

## Add a job

1. Add an entry to the `jobs` array in `source/content/jobs.json`: id, `"status": "open"`, title, url, locality, region, datePosted (YYYY-MM-DD), employmentType (`FULL_TIME`, `PART_TIME`, `CONTRACTOR`, `TEMPORARY`, `INTERN`), salary (value, currency `NGN`, unit `MONTH`), summary, responsibilities, qualifications, benefits.
2. Create the job page `source/content/pages/apply-<slug>.json` and add a card on `apply.json`.
3. Put the same facts on the page where visitors can see them: the hero line (location, salary, type), the description and the benefits. Google requires the markup to match what is visible.
4. Add the page URL to `sitemap.xml` and `llms.txt`.
5. Build, copy `dist/apply/...`, `dist/jobs.json` and `dist/jobs.xml` to the repo root (the auto-build does this on push).

## No expiry dates

Jobs no longer expire. A job with `"status": "open"` in `jobs.json` stays open, with its page, form, card and feed entry, until someone closes it by hand (see "Close a job" below). Nothing is shown about a closing date: there is no "Closes ..." line on the card, no "Closing soon" badge, no "Closing date" sentence on the job page, and the `JobPosting` markup and both feeds carry no `validThrough` / `<expirationdate>`. `workingDaysOpen`, `validThrough` and `content/holidays.json` are no longer used.

## Jobs for a named employer (the Taraba positions)

A job can carry `"employer": "Name"` (the Taraba roles use `Taraba State Electricity Regulatory Commission (TSERC)`). The `JobPosting` markup and both feeds then name that body as the hiring organisation instead of Traction, with no logo, address or website invented for it. Our clients are never named on the site: write the employer as the body the employment is with, as on the Taraba pages. `locality` may be empty (the Taraba roles have only `region` "Taraba"), in which case no city is written to the markup or the feeds. The four Taraba roles live under `/apply/taraba/` (hub page `apply-taraba.json`, job pages `apply-taraba-<role>.json`), count in the "Careers (N)" menu and the Open tab, and post to the form handler `apply-taraba-roles` (four tabs named "Taraba - ...").

## Remote jobs

Set `"remote": true` on a job and leave out `locality`, `region` and `streetAddress`. The markup then uses `jobLocationType: TELECOMMUTE` with Nigeria as the allowed applicant country, and the feeds say "remote". The visible page must also say the role is remote.

## Close a job

Change its `"status"` to `"closed"` in `jobs.json`. On the next build the page loses its markup and its application form and says "Applications for this role have closed", the card on `/apply/` turns grey and its button reads "Closed", and the job disappears from the feeds. Also deactivate its card on `apply.json` if you like, and update `sitemap.xml` and `llms.txt`. Closed jobs left online with live markup are treated by Google as stale listings.

## After publishing

1. Google Rich Results Test: test each job URL and confirm "Job posting" is detected with no errors.
2. Search Console: submit `sitemap.xml`, run URL Inspection on `/apply/` and each job page, and watch the Enhancements > Job postings report.
3. Submit `https://tolnigeria.com/jobs.xml` to aggregators that accept feeds (Jooble, Adzuna, Talent.com and similar).
4. Optionally post the same role on Jobberman, Indeed, LinkedIn and MyJobMag, linking back to the apply page.

## Card images on /apply/

Each role card on `/apply/` (the `job-cards` section of `source/content/pages/apply.json`) can show a photo at the top. Add `"image": "/images/jobs/<job-id>.jpg"` and a short `"image_alt"` (leave it out if the photo is only decoration) to the card. Photos are **1200 x 630 pixels, JPG, under about 250 KB**, saved in `source/static/images/jobs/`. A card without `image` shows a plain icon tile (its `icon`, a Font Awesome name) in the same space, so no card is ever empty. Closed roles are greyed out automatically. The card status ("Open", "Closing soon" when 5 days or fewer remain, "Closed") and the Open / Closed counts above the cards come from the build, so nothing is typed by hand. The six "Not Yet Open" placeholder cards were removed from `apply.json` when this layout was introduced.

### Share image (WhatsApp / Facebook)

Each job page uses the same 1200 x 630 image as its card: `meta.image` = `/images/jobs/<job-id>.jpg`, `meta.image_height` = 630, `meta.image_alt` describing the picture. Do this for every new role (card `image` and the job page `meta.image` point at the same file). Social apps cache by URL, so after replacing a picture use a new file name or re-scrape with the Facebook Sharing Debugger.

## Office address on job postings

Every `JobPosting` carries the head office (26, Algiers Street, Wuse Zone 5, FCT, Abuja, 900285) as the EMPLOYER's address (`hiringOrganization.address`), and `/jobs.json` carries it under `publisher.address`. It is NOT the job's work location: `jobLocation` still comes from each job's own `locality`/`region` (or `locations`) in `jobs.json`. Do not copy the office address into a job's `streetAddress` unless people in that role really work at the office. The address is the `SITE_ADDRESS` constant at the top of `source/build.py`; change it there if the office moves.
