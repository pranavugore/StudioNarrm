# studionaarm website

A static website built with [Astro](https://astro.build). It produces plain HTML, CSS and JS in `dist/`, so it runs on Cloudflare Pages, Vercel, Netlify or any static host.

## Run it on your computer

Install Node 22 first, then run these commands in this folder:

```bash
npm install
npm run dev       # live preview at http://localhost:4321
npm run build     # builds the production site into dist/
npm run preview   # serves the built dist/ folder
```

## Where things live

| Path | What it is |
|---|---|
| `src/data/site.js` | Name, job title, email, LinkedIn, location, last-updated date |
| `src/data/flags.js` | On/off switches. `SHOW_GP = false` hides the GP clinics offer everywhere; set it to `true` and rebuild to bring it back |
| `src/layouts/Base.astro` | Shared `<head>`: title, description, canonical, Open Graph, JSON-LD |
| `src/data/services.js` | Every service: home panel, page content, slide caption (`tags`), llms.txt line (`blurb`). `hidden: true` hides one everywhere, page included |
| `src/data/gp.js` | GP clinic offer. Prices live only in `PLANS`; the page, FAQ, guide, JSON-LD and llms.txt read them from there (regenerate the PDF by hand) |
| `src/pages/[service]/index.astro` | Builds `/automation/`, `/agent-ready/`, `/custom-apps/` (any visible service with page content) from `src/layouts/ServicePage.astro` |
| `src/lib/schema.js`, `src/lib/format.js` | Shared JSON-LD builders (site, studio, founder, breadcrumbs) and small formatters (dates, prices, step numbers) |
| `src/components/Header.astro`, `Footer.astro` | Navigation and footer, shared by every page |
| `src/pages/index.astro` | Home page |
| `src/pages/data-viz/index.astro` | Dashboard and ten interactive charts (sample data) |
| `src/pages/work/index.astro`, `about/index.astro` | Case studies, career |
| `src/content/articles/*.md` | Articles, one Markdown file each (see `_TEMPLATE.md.example` for the fields, including the share image and sources). Share images live in `public/articles/og/` and are made with `node scripts/article-og.mjs <slug>` (needs Google Chrome). The file name is the URL: `my-post.md` → `/articles/my-post/`. `draft: true` keeps one off the live site. The Articles menu link, sitemap entry and llms.txt list appear once at least one article is published |
| `src/pages/articles/` | Articles list (`/articles/`) and the article page template; schema lives in `src/content.config.ts` |
| `src/pages/robots.txt.js`, `llms.txt.js` | Generated with your real domain at build time |
| `src/styles/` | `global.css` (site) and `data-viz.css` (charts page) |
| `src/components/Logo.astro` | Logo (SN mark + wordmark) as inline SVG; follows light/dark |
| `public/` | Copied as-is: favicons, share image `og.png`, `logo.png`, D3 files, chart code |

The sitemap (`sitemap-index.xml`, plus a copy at the standard `/sitemap.xml` for checkers that only look there) is generated automatically on every build.

## Domain move (November 2026)

The brand is now Studio Naarm and the primary address is `https://studionaarm.com`. Before this change, studionarrm.com was primary and studionaarm.com redirected to it, so the Cloudflare side has to flip at the same time as this code ships:

1. Delete (or disable) the redirect rule that sends studionaarm.com to studionarrm.com. Otherwise the two domains redirect to each other.
2. On the Worker, **Settings → Domains & Routes → Add → Custom domain**: add `studionaarm.com` and `www.studionaarm.com`.
3. Add a 301 redirect rule on the studionarrm.com zone: `studionarrm.com/*` and `www.studionarrm.com/*` to `https://studionaarm.com/${1}`, keeping the path and query.
4. Remove studionarrm.com from the Worker's custom domains once the redirect is in place.
5. Repeat the AI crawler checks below for studionaarm.com, add it as a new property in Google Search Console (use **Change of address** from the old one) and submit `https://studionaarm.com/sitemap-index.xml`.
6. In GA4, update the web data stream URL to studionaarm.com. GTM needs no change.

## Bookings and phone

`SITE.bookingUrl` in `src/data/site.js` is the link behind every "Book a free automation check" button (header, home hero, Automation page). While it is `""`, those buttons go to the contact form on the home page. `SITE.phone` (international format, such as `+61400000000`) and `SITE.phoneDisplay` (such as `0400 000 000`) show a tap-to-call link in the header, the contact section and the Automation page, and add `telephone` to the structured data. Leave them `""` to hide the phone everywhere.

Prices for the automation offer live only in `src/data/automation.js`.

### Setting up the Google Calendar booking page

1. Open calendar.google.com, click **Create → Appointment schedule**.
2. Title: **Free 20-minute automation check**. Appointment duration: **20 minutes**.
3. **General availability:** Weekly repeating, 9:00 am to 8:00 pm on the days you want. Check the time zone at the top says Melbourne (AEDT).
4. **Adjusted availability:** add the dates you are away (for example 25 to 29 November 2026) and mark each one **Unavailable**.
5. **Scheduling window:** 1 to 60 days in advance, minimum notice 12 hours. **Booked appointment settings:** 15-minute buffer, maximum 4 bookings a day.
6. **Calendars checked for availability:** turn on your main calendar, so anything already in it blocks that time.
7. **Location and conferencing:** Google Meet video conferencing.
8. **Booking form:** keep first name, last name and email; add **Phone (optional)**, **Business name**, and **Which job takes up the most time?** Turn on email verification and reminders.
9. **Save**, then **Share → Booking page → Copy link** (it looks like `https://calendar.app.google/…`) and paste it into `SITE.bookingUrl`.

Tip: an all-day "Away" event in your calendar is marked **Free** by default, so it does not block bookings. Set it to **Busy**, or rely on step 4.

## Conversion tracking (GTM events)

The site pushes these events to the GTM data layer (only when `SITE.gtmId` is set):

| Event | When |
|---|---|
| `generate_lead` | The home contact form (`form_name: home_contact`) or the /quantum-ready/ form (`form_name: quantum_ready`) is sent (`form_name`, `lead_needs`) |
| `book_call_click` | Any link to the booking page (`SITE.bookingUrl`) is clicked, on any page (`link_text`, `page_section`, `page_path`) |
| `quantum_check_complete` | Someone finishes the /quantum-ready/ self-check (`check_score`, `check_total`) |
| `contact_email_click` | Any email link is clicked, such as "Email us" or "Book the free check" (`link_text`, `page_section`) |
| `contact_phone_click` | Any phone link is clicked (once a number is on the site) |
| `offer_pdf_download` | The GP offer PDF is downloaded (`file_name`) |

To send them to GA4, in Google Tag Manager:

1. **Triggers → New → Custom Event**, event name `generate_lead`. Repeat for the other event names.
2. **Tags → New → Google Analytics: GA4 Event**, measurement ID G-57Z56JQJXX, event name `{{Event}}`, firing on all of those triggers. To keep the details, add event parameters (`form_name`, `lead_needs`, `link_text`, `page_section`, `page_path`, `file_name`, `check_score`) from Data Layer Variables of the same names.
3. **Preview** on studionaarm.com, click an email link and check the event fires, then **Submit**.
4. In **GA4 → Admin → Events**, once the events show up (up to 24 hours), mark `generate_lead`, `book_call_click`, `contact_email_click` and `contact_phone_click` as **key events**. For Google Ads, import `generate_lead` and `book_call_click` as conversions.

## Quantum-ready check (/quantum-ready/)

The landing page for paid ads on moving to post-quantum encryption. All copy is in `src/data/quantum.js`; `SHOW_QUANTUM` in `src/data/flags.js` hides the page, home band, menu/footer links, form option, FAQ answer, llms.txt lines and structured data.

**Price placeholder:** `PQ.price` is `null`, so every place says "fixed price, agreed on the free call" with no number. Set `price` (ex GST, e.g. `1900`) and optionally `founding` to show them on the page, in JSON-LD and llms.txt.

Wording rules (match the ads): "quantum-ready", "move to post-quantum encryption"; never "quantum-proof", "mandatory" or deadlines.

## How it deploys today

The live site is a Cloudflare **Worker** (studionarrm) connected to this repo with Workers Builds. Every push to `main` runs `npm run build` then `npx wrangler deploy`, which serves `dist/` as static assets on studionaarm.com. There is no `wrangler.jsonc`; Wrangler works the settings out from the Astro project.

Preview builds for other branches are switched off (Settings → Build → Previews → "Builds for Preview branches"). Cloudflare's preview command, `npx wrangler preview`, needs a `wrangler.jsonc` with a `previews` block, which this repo doesn't have. Adding that file would also change how `main` deploys, so do it as its own change if previews are ever wanted.

The steps below are the original first-time setup notes.

## Deploy to Cloudflare Pages

1. Put this folder in a GitHub (or GitLab) repository.
2. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git** and pick the repo.
3. Build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Under **Environment variables**, add:
   - `NODE_VERSION` = `22`
   - `SITE_URL` is optional. The site assumes `https://studionaarm.com`. Set it only to build for another address, such as a `*.pages.dev` preview (no trailing slash).
5. Click **Save and Deploy**. Each push to the main branch redeploys automatically.
6. Custom domain: in the Pages project open **Custom domains → Set up a domain** and add `studionaarm.com` (and `www.studionaarm.com`).
7. Old domain: keep `studionarrm.com` (the earlier spelling) on Cloudflare and create a **Redirect Rule** (or Bulk Redirect) that sends every request on `studionarrm.com` and `www.studionarrm.com` to `https://studionaarm.com` with a 301, keeping the path. Old links keep working without creating duplicate content.

## Deploy to Vercel instead

Import the repo in Vercel. It detects Astro on its own (build `npm run build`, output `dist`). Add the same `SITE_URL` environment variable.

## Let AI crawlers in (Cloudflare)

Cloudflare blocks AI crawlers by default on new domains and can swap our robots.txt for its own. Once studionaarm.com is on Cloudflare:

1. In the Cloudflare dashboard, open the domain, then **AI Crawl Control** (older dashboards: **Security → Bots**).
2. Set **Block AI bots** to **Do not block (allow)**.
3. Turn **off** "Manage your robots.txt" (or "Instruct AI bot traffic with robots.txt"), so ours is served unchanged.
4. Leave **Bot Fight Mode** off; it challenges ClaudeBot, GPTBot and PerplexityBot. Super Bot Fight Mode is fine only if "Verified bots" is set to **Allow**.
5. Under **Caching → Configuration**, turn on **Crawler Hints**. It pings search engines (IndexNow) when pages change.
6. Check: `curl -A "ClaudeBot" -sI https://studionaarm.com/` and `curl -s https://studionaarm.com/robots.txt` should give 200 and our file.

## Files for AI agents

Built automatically, nothing to maintain by hand:

- `/llms.txt`: summary and links (src/pages/llms.txt.js).
- `/<page>/index.md`: each page as Markdown, linked from the page's `<head>` (integrations/agent-files.mjs, made from the built HTML after `astro build`).
- `/llms-full.txt`: every page's Markdown in one file.
- `_headers`: security headers plus content type and canonical link for the `.md` files (public/_headers, with per-page rules appended at build). Cloudflare only; Vercel ignores it.
- The home FAQ (page and JSON-LD) comes from src/data/faq.js; the data-viz card text from src/data/viz.js.

## After the first deploy

- Add the site in **Google Search Console** and **Bing Webmaster Tools**, then submit `https://<your-domain>/sitemap-index.xml`. Bing also feeds ChatGPT search and Copilot.
- Put the site URL on your LinkedIn profile and resume. Links pointing back help both search engines and AI answer engines connect the site to you.
- When you change content, update `updated` in `src/data/site.js`. It drives the footer date, `dateModified` in the structured data and llms.txt. A page can override it with `updated="YYYY-MM-DD"` on `<Base>`.
