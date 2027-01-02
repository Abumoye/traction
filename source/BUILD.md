# Source — how the live site gets built

This folder is the source of truth for tolnigeria.com's Apple-inspired design:
light ash/white palette, dark-orange brand accent (plus distinct navy/purple
accents on the two sub-brand pages), glass navigation, full-text article
search. Everything **outside** this `source/` folder (`index.html`,
`articles/`, `services/`, `css/`, etc. at the repo root) is *generated* —
GitHub Pages serves those files directly, but they are rebuilt automatically
from here, so don't hand-edit them; edit the JSON/templates in `source/`
instead.

## How publishing works

`.github/workflows/build-and-deploy.yml` watches for pushes to `main` that
touch anything under `source/`. On a matching push it runs `build.py`,
copies the output over the site folders at the repo root, and commits that
back to `main` — which is what GitHub Pages actually deploys. So the loop
is: edit a file in `source/content/` → commit & push to `main` → the bot
commit appears a minute or two later → tolnigeria.com updates.

You can also trigger a rebuild manually from the Actions tab
("Build site from source and publish" → Run workflow) if you want to force
a republish without changing anything.

## Why Python instead of Eleventy/Node

The environment this was built in couldn't reach the npm registry, so instead
of Eleventy this uses a small Jinja2-based static site generator (`build.py`)
that does the same job: shared layout + templates, JSON content files, output
to `dist/` as plain static HTML/CSS/JS. If you have Node available locally and
want to port this to real Eleventy later, the templates/content split makes
that a mechanical port, not a redesign.

## Requirements

- Python 3.9+
- `pip install jinja2 beautifulsoup4 lxml`

## Build

```
python3 build.py
```

Renders every page in `content/pages/*.json` and `content/articles/*.json`
into `dist/`. Re-run this after editing any content JSON or template.

## Preview locally

```
python3 -m http.server -d dist 8080
```

Then open http://localhost:8080 in your browser.

## Project structure

- `templates/` — Jinja2 templates. `base.html` is the shared shell (nav +
  footer). `flex.html` is a generic page template (services, founder, brands,
  partnerships, events, etc.) built from an ordered list of typed "sections"
  (text, grid, steps, image-text, logos, quote, cta, faq, form, raw-text) —
  read the top of the file for the full list. `article.html` is for blog
  articles. `legal.html` is for the privacy policy. `home.html` and
  `service.html` are two more specific templates used by the homepage and the
  Staff Outsourcing page (the first two pages built, before `flex.html` was
  generalized).
- `content/pages/*.json` — one file per non-article page. Every file starts
  with a `"_route"` block naming its template, output path, and URL.
- `content/articles/*.json` — one file per article, same `_route` pattern,
  rendered through `article.html`.
- `content/articles-index.json` / `content/categories.json` — power the
  `/articles/` grid. `search-index.json` is no longer hand-maintained: the
  build generates it from `articles-index.json` plus each article's JSON
  (full body text), so adding an article means adding its JSON file and one
  entry to `articles-index.json`, and it is searchable automatically.
- `static/` — CSS, JS, and images, copied into `dist/` as-is on build.
- `dist/` — build output. This is what you'd deploy to GitHub Pages (same
  static-file setup the live site already uses — a CNAME file and a straight
  copy of `dist/`'s contents to the repo root, or point GitHub Pages at
  `dist/` as the publish directory).

## Adding or editing a page

Add a new JSON file to `content/pages/` (or `content/articles/`) with a
`_route` block and content matching the shape of an existing file for the
same template, then re-run `python3 build.py`. No code changes needed.

## Known gaps / next steps

- **No structured data (JSON-LD schema)** yet in the new templates. The old
  site has fairly extensive Organization/LocalBusiness/FAQPage/Article schema
  that helps with search rich results — this redesign doesn't carry it over
  yet. Worth adding back into `base.html`/`article.html` before shipping.
- **Lead forms**: `static/js/lead-form.js` and `event-affiliate.js` (the
  T-ICR `event-registration.js` was deleted with its page on 2026-11-07) post to the same Google Apps Script Web App
  (routed by a `formType` field — see `docs/lead-form-setup.md`). A past
  audit flagged that `mode: 'no-cors'` in these scripts means a failed
  submission still shows a success message — not fixed here, carried over
  as an accepted trade-off, but worth knowing.
- **Some old-site UI widgets have no equivalent yet**: the interactive
  training course-picker, the events page's embedded ticketing iframe, and a
  couple of dropdown/select form fields were represented as static text or
  plain inputs. Search each content JSON file's own notes (ask the assistant
  that built this, or check the conversation this was built in) for the
  specific judgment calls made per page.

## Site-wide search

The homepage hero has a search box, and `/search/` shows the full results
list. Both read `/site-search-index.json`, which `build.py` generates on every
build (`build_site_search_index`). It crawls the finished pages in `dist/`, so
every public page, article and resource is searchable with nothing to
maintain. Pages with `"noindex": true`, `/search/` itself and the apply pages of
closed or expired roles are left out.

- Add plain-language words for a page (e.g. "jobs" for the careers hub) in the
  `SEARCH_KEYWORDS` dict near the top of that function's section in `build.py`.
- Search words and their synonyms live in `static/js/site-search.js`
  (`SYNONYMS`), and the ranking weights are in `termScore`.
- The hero box text is in `content/pages/home.json` under `hero.search`.

## Application form extras (selects)

On a `form` section's `select` field in a page JSON: `"searchable": true` (optional `"search_placeholder"`)
turns the dropdown into a type-to-search list, and `"other": {"name": "...", "placeholder": "..."}` adds a
text box that appears only when the visitor picks the option named "Other" (an "Other" option must be in
`options`). Both are handled by `static/js/apply-fields.js`; the real `<select>` stays in the page, so the
page's own form script reads the field exactly as before. Example: `content/pages/apply-paid-internship.json`.

## Careers page order

The job cards on `/apply/` live in `content/pages/apply.json`. Their order in
that file does not matter: `mark_careers_cards` in `build.py` re-orders them on
every build, open roles first and newest `datePosted` at the top, then closed or
expired roles (also newest first) at the end. Roles posted on the same day keep
the order they have in `apply.json`. A new role only needs its card added and a
`datePosted` in `content/jobs.json`.

A card can also be a group card that opens a page of more cards instead of one
job (for example the Taraba card, `/apply/taraba/`). Give it `"count": N` (how
many roles it holds) and its own `datePosted`; it has no entry in `jobs.json`
and is ranked by that date. `/apply/taraba/` re-uses the same card sorting.

## Event cards (images and "CLOSED")

The cards in the "Upcoming Events" grid on `/services/events/` live in
`content/pages/service-events.json` (a `grid` section with `"style": "case-study"`).
Each card can have:

- `"image"`: path to a 1200 x 630 JPG, e.g. `/images/events/<slug>.jpg`
  (files go in `static/images/events/`), and `"image_alt"`: what the picture shows.
  A card without an image simply shows no picture.
- `"ends"`: the last day of the event as `YYYY-MM-DD`. From the next day (Nigeria
  time) the card is greyed out, shows a diagonal red "CLOSED" stamp, loses its
  register link and moves after the cards that are still open. The nightly rebuild
  (about 00:10 WAT) does this, so nobody has to edit the page. A card with no `ends`
  (for example "Coming Soon") never closes. Logic: `mark_event_cards` in `build.py`;
  styles: `.card-media`, `.is-closed`, `.closed-stamp` in `static/css/style.css`.

- `"closed": true` (optional): closes a card by hand, for example when ticket sales stop
  before the event date. Add `"closed_note": "Ticket sales are closed"` to replace the
  default "This event has ended" line. Once the `ends` date passes, the note is dropped
  and the standard wording takes over. Remove `"closed"` to reopen the card.

To test a closed card locally: `BUILD_TODAY=2026-12-01 python3 build.py`.

### Disabled buttons (closing registration on a page)

Any button on a flex page can be switched off without removing it: add `"disabled": true`
(and optionally `"disabled_label": "Ticket Sales Closed"`) to a hero or text-section
action, a `cta` section, or the `final_cta`. The button then renders as a greyed,
non-clickable `<span class="btn btn-disabled" aria-disabled="true">` with no link.
Remove the two keys (and restore the `href`) to reopen it. Used on
`service-events-kigali.json` when T-ICR 2026 ticket sales closed. Article callout
buttons (`buttons` in a `callout` section) take the same two keys.

The T-ICR registration page (`/services/events/kigali/register/`, content
`service-events-kigali-register.json`, script `event-registration.js`) was deleted
on 2026-11-07, so it now returns the site's 404 page. To bring it back, restore
those two files from git history and the sitemap entry.

## Homepage "Latest Events & Insights"

The section in `content/pages/home.json` (`insights`) is set to `"source": "latest-articles"` with `"count": 3`. `build.py` (`fill_home_insights`) fills it with the newest articles (by byline date) that are listed in `content/articles-index.json`, using each card's tag, title, excerpt, image and image_alt from that list. So a new article only needs its normal steps (article JSON + articles-index entry); it shows on the homepage after the next build and the oldest drops off. To go back to hand-picked cards, remove `source` and add an `entries` list.

## "Request A Free Consultation" pop-up (service pages)

The service pages (Corporate Restructuring, Business Advisory, Blanket Value Services, and the main lead buttons on the homepage, Resources, Partnerships, Events and Recruitment Services) have no WhatsApp buttons. Their buttons open a pop-up lead form instead. It posts the same fields as the lead form (`sourcePage`, `name`, `phone`, `companyName`, `email`) to the same Google Apps Script, so enquiries land on the Leads tab and trigger the usual email. No Apps Script change is needed.

To use it on another `flex.html` page: add a `"lead_popup": {"title", "sub", "button"}` block to the page JSON, then put `"popup": true` on any hero action, section action, `cta` section or `final_cta` (and remove its `href`). The template adds the dialog and loads `/js/lead-popup.js` (plus `form-guard.js` if the page does not already load it). Script: `source/static/js/lead-popup.js`.

**On articles:** every article now has the pop-up automatically (the sidebar "Book a Free Strategy Call" button opens it; no WhatsApp). To change its wording add a `"lead_popup"` block to the article JSON. Inside an article you can also use `"popup": true` on the `cta` block (the button opens the pop-up instead of linking) or on an item of a `contact` section, or put `<a href="#request-consultation" data-open-lead-popup>text</a>` inside a paragraph. An article may also set a top-level `"image_alt"` for the hero picture (otherwise the title is used). The pop-up HTML lives in `templates/_lead_popup.html`, included by both `flex.html` and `article.html`. Example: `how-to-know-when-you-need-traction-outsourcing.json`.

Per-item buttons: a grid card or a property-grid card can carry `"popup": "<what it is about>"` instead of an `href`. The button then opens the same pop-up, shows "Enquiring about: <text>", and appends " | <text>" to `sourcePage` so the Leads sheet and the email say which property, plot or plan the enquiry was for. A hero action can use `"training_popup": "specialized"` to open the Employee Training specialized-request form. Used on: Employee Training and Recruitment Services. (Traction Properties has its own pop-up with a Message box; see the Traction Properties section.) The site footer still has its WhatsApp link.

Training course cards (`training-track` section) can carry an optional `"href"` (and `"href_label"`) when the course also has its own page: the card then shows a "Full details and fees" link and the course pop-up gets the same button. Used for Anti-Bribery and Facilitation Payments Training in Leadership & Management Development.

## Traction Properties pages (/real-estate/)

Every page under `/real-estate/` is generated by `source/realestate.py` from data files, so the lists, counts, area pages, schema, sitemap lines and llms.txt cannot disagree:

- `content/realestate/hub.json`: hub texts, featured properties (file names), About text, FAQ and the RealEstateAgent schema.
- `content/realestate/areas.json`: the areas (slug + name). An area page and its lists exist only once the area has at least one property.
- `content/realestate/properties/<slug>-<kind>.json`: one file per property (`kind` is `homes`, `rent` or `land`). Fields: `code`, `slug`, `area`, `title`, `house_type`, `bedrooms` (list), `listed` (date), `price_text` / `price_value` / `price_period` / `price_note` (leave out for "Price on request"), `fees` (rent), `facts`, `about`, `features`, `images` (`src`, `alt`), `note` (caption under the pictures), `og_image` (1200x630 file or null).
- Pictures: `static/images/properties/<folder>/photo-N.jpg`.

Pages built: hub, area pages, area lists (`/real-estate/<area>/rent/`, `/buy/land/`, `/buy/homes/`), all-Abuja lists (`/real-estate/rent/`, `/buy/land/`, `/buy/homes/`) and one page per property (`/real-estate/<area>/<list>/<slug>/`). The old `/real-estate/for-rent/`, `/houses-for-sale/` and `/estate-lands/` are redirect pages that forward old `?enquire=<code>` links to the right property page.

**To add a property:** copy a file in `properties/`, edit it, add the pictures, add its code to `content/property-id-registry.json`, then run `BUILD_TODAY=<date> python3 realestate.py --write-index` from `source/` (rewrites the /real-estate/ lines of `sitemap.xml` and `llms.txt`), build, and run `python3 check_site.py`. To add an area, add it to `areas.json`.

The pop-up (name, phone, email, optional Message) sends `message` and `area` as well; they need `docs/real-estate-lead-handler.gs` (version 2) deployed in Apps Script. Styles: `static/css/real-estate.css`; behaviour: `static/js/real-estate.js`; page layout: `templates/realestate.html`.

## Blanket Value Services (BVS)

`/services/blanket-value-services/` is the BVS hub (`content/pages/service-blanket-value-services.json`) and each package has its own page under it. BVS 001, the Startup Structure Bundle, is `/services/blanket-value-services/startup-structure-bundle/` (`content/pages/service-bvs-001-startup-structure-bundle.json`). It replaced the old Startup Structuring page (that URL was removed on purpose, with no redirect).

Each BVS is shown on the hub as one `bvs-block` section (code, title, price badge, text, buttons and a picture on the right; the picture is optional, a dark panel with the code shows until `image` is set). Prices are shown as "Starting from ₦100,000". The code on the site is "BVS 001"; internally and on invoices it is BVS-001-27 (the 2027 Plan). Every pop-up from a BVS block carries the package name in `data-popup-subject`, so the Leads sheet says which package was asked about.

**To add BVS 002 and later:** copy the BVS 001 page JSON for the detail page, add a new `bvs-block` to the hub JSON (before the "More Value Packages Are Coming" text), add the page to `sitemap.xml` and `llms.txt`, add an OG picture (1200x630, `static/images/og/`), add the page to `SEARCH_KEYWORDS` in `build.py`, and run `python3 check_site.py`. The Plan's rule: no new service gets a page until three clients have said yes or paid a deposit. How a package is delivered internally (partners such as the lawyer) is not published.

## Service page extras (service.html: optional, for SEO and AI answers)

A service page JSON (for example `service-staff-outsourcing.json`) can carry, beside the usual keys:

- `"summary"`: one short, quotable paragraph shown in a highlighted box above the intro. Write it as a direct answer (what the service is, who it is for, where). AI assistants and Google snippets quote this kind of text.
- `"intro_wide": true`: lets the intro paragraphs run the full width of the page container instead of the default narrow 820px reading column. Leave it out to keep the narrow column.
- FAQ entries may add `"link": {"href": "/x/", "label": "Read: ..."}`, shown as a link after the answer (the FAQPage structured data keeps only the plain question and answer).
- `"related": {"title": "...", "entries": [{"title", "text", "href", "cta"}]}`: a grid of internal links to related services and articles at the end of the page.

Pages that do not use these keys render exactly as before.

## SEO and AI-search checklist (every new article or page)
- **Meta title** at most about 65 characters and **meta description** at most about 160, so Google does not cut them off. These are the `meta.title` and `meta.description` fields only; the page heading can be longer.
- **Robots:** `base.html` puts `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1` on every page that is not marked `noindex`, so search engines may show large image previews and full snippets. `robots.txt` already allows all crawlers, including AI crawlers.
- **`sitemap.xml`** (repo root, hand-maintained): add the page, and set `<lastmod>` to the article's `byline.updated` if it has one, otherwise `byline.date`. Update the `/articles/` lastmod to the newest article date.
- **Completeness check (`source/check_site.py`):** after `python3 build.py`, run `python3 check_site.py` from `source/`. It fails if any public page (not noindex, not a redirect) is missing from `sitemap.xml` or `llms.txt`, if a sitemap URL has no page, a different canonical or no `lastmod`, if an open job is missing from `llms.txt` (or a closed job is described as open there), or if a page lacks a title, meta description, single H1 or structured data. Run it before making every patch. A new page needs a `sitemap.xml` entry and an `llms.txt` line (jobs under Careers, articles under Articles, other pages in the matching section). A role switched to `closed` must get `CLOSED, no longer accepting applications` in its `llms.txt` line.
- **`llms.txt`** (repo root, hand-maintained): add a line under `## Articles` (newest first) with the article title and its meta description. This is the list AI assistants read, so every article must be in it.
- Articles already output Article, FAQPage and BreadcrumbList structured data from the article JSON (`faq.entries`, `byline`), so keep the FAQ questions written as real questions with direct answers.

## Salary ranges on job pages
In `jobs.json` a role can have a salary range: `"salary": {"value": 400000, "max": 600000, "currency": "NGN", "unit": "MONTH"}` (`value` is the lowest figure, `max` the highest). The Google JobPosting markup then uses minValue/maxValue, the feeds show both figures, and `job_salary_text()` prints "₦400,000 - ₦600,000/month". The text on the page and card (hero sentence, card `salary`) is typed by hand in the page JSON and `apply.json`.

## Recruitment Services (formerly ATH Recruiters)

The ATH Recruiters / Abuja Talent Hub brand was retired on 2026-11-09. The page now lives at `/services/recruitment/` (`content/pages/service-recruitment.json`), uses the normal Traction header and footer (the purple sub-brand theme, `nav-recruiters.html` and `footer-recruiters.html` were deleted) and is listed under Our Services. The old `/brands/recruiters/` address is a small redirect page (`brands-recruiters.json`, template `redirect.html`), kept out of the sitemap and search. Wording rule: use "Traction Outsourcing Recruitment Services" for the name in text and "Recruitment Services" for page, menu and card titles. The old names appear only on purpose in the page's "same as ATH Recruiters?" FAQ, its structured-data alternate names, the best-recruitment-agency FAQ and the llms.txt line, so people and AI tools searching the old name find the new one. The job-seeker section ("Need A Job in Nigeria? Click to Apply Now") now sends people to the careers page, /apply/ (it used to link to the external bit.ly/athjobs community).

## EmailJS library (self-hosted, pinned)

The /resources/ download form uses the EmailJS browser library. It is **not** loaded from a CDN: the exact
file `@emailjs/browser@4.4.1` (`dist/email.min.js`, BSD-3-Clause, licence text next to it) is saved as
`static/js/emailjs-4.4.1.min.js` and loaded from our own domain by `flex.html`. This stops a hijacked or
changed package on a third-party CDN from running code on the site. To upgrade: `npm pack @emailjs/browser@<version>`,
copy `package/dist/email.min.js` and `package/LICENSE` into `static/js/` under the new version number, update
the `<script>` line in `flex.html`, delete the old file, and test one real download request.

## "Careers (N)" in the main menu

`templates/partials/nav.html` has a Careers link to `/apply/` after Articles. The number is the count of open roles (`status` open in `content/jobs.json`), set once per build as the template variable `open_job_count` in `main()` of `build.py`; the nightly rebuild keeps it current, and a role set to closed drops out of the count. It appears on every page that uses the main menu. The Traction Properties pages (`nav-properties.html`) have their own short menu and do not show it. With 7 items the menu no longer fits beside the logo below about 1215px, so the hamburger menu now starts at 1220px (`@media (max-width: 1220px)` in `style.css` and the matching number in `static/js/nav.js`; keep the two in step if items are added).

## YouTube video (Book a Call page)

`/book-a-call/` has a section of type `youtube-strip` (`content/pages/book-a-call.json`). At build time `build.py` (`fetch_youtube_videos`) reads the channel's public video feed, `https://www.youtube.com/feeds/videos.xml?channel_id=UC-kY1EuriOW4wsRINMwWL2Q` (channel https://www.youtube.com/@tractionoutsourcing), and embeds the newest video in a player with its title, date and a "Watch on YouTube" link. The page also gets `VideoObject` markup for the video shown.

Options on the section: `count` (videos shown, now 1; with more than 1 a row of thumbnails appears under the player and `/js/yt-strip.js` must be added to the page's `scripts` so clicking a thumbnail plays it in the player), `heading` and `sub` (optional text above the player, now none), `buttons` (`false` hides the Subscribe and Visit-channel buttons; shown by default), `hide_ids` (video ids to leave out).

- Shorts are left out; only normal (long-form) videos are used. A video counts as normal if it is in YouTube's automatic "long videos only" playlist feed for the channel (`playlist_id=UULF` + the channel id without `UC`). A video that is in the channel feed but not yet in that list (a brand-new upload) is asked about at `youtube.com/shorts/<id>`: YouTube answers 200 for a Short and redirects to `/watch` for a normal video. Anything that cannot be checked is left out. The build log line `YouTube: N long videos (X Shorts left out, Y could not be checked ...)` shows what happened (GitHub > Actions > the build run > "Build site").
- A new upload appears on the next build: the nightly build (00:10 Nigerian time), any push that touches `source/**`, or run the workflow by hand (Actions > Build site from source and publish > Run workflow).
- If YouTube cannot be reached during a build, the build keeps the video stored in the published page (it reads the `yt-videos-data` block in the repo-root `book-a-call/index.html`). If there is none the section is empty. A failed feed never fails the build.
- Tests: `YT_FEED_FILE=/path/to/feed.xml` (and `YT_LONG_FEED_FILE`, `YT_PROBE_FILE` = JSON `{"<id>": "short"|"long"}`) read local test copies; `YT_FEED_OFF=1` skips the network.
- The channel is also in the schema.org `sameAs` of the homepage business entity and of every article publisher (`SITE_SOCIAL_PROFILES`), in the footer, and in `llms.txt`.
