# Madison County Home Repair Solutions website

Next.js 16 (App Router) + Tailwind CSS 4. Built to [design-system.md](design-system.md).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Before launch: placeholders to replace

Everything below is marked on the site with a dashed red underline or box. A "Preview" banner lists what's left, and it disappears once `PLACEHOLDERS` in `lib/site.ts` is empty.

| What | Where |
|---|---|
| Phone number (display + `+1…` format) | `lib/site.ts` → `phone` (set `placeholder: false`) |
| Email | `lib/site.ts` → `email` |
| License number | `lib/site.ts` → `license` |
| Towns served (currently a guess, roughly 40–50 mi of Ennis) | `lib/site.ts` → `towns` |
| Logo | Put the file in `/public`, then set `lib/site.ts` → `logo.src` |
| Elk / trout accent marks | Trace them from the card as SVGs into `/public/marks`, then set `lib/site.ts` → `marks` |
| Job photos (real jobs only) | Every photo position is listed in `lib/photos.ts`. Each empty slot on the site shows its number, what to shoot and the filename. Save the photo to `/public/photos/<file>` and set that slot's `src` and `alt`. |
| Home hero image | `public/photos/hero-truck-cabin.jpg` is an **AI-generated stand-in** (a truck by a log cabin, no people or logos). Replace it with a real photo of Rusty's truck on a valley job when there is one (`heroImage` in `lib/photos.ts`). |
| Services and example lists | `lib/services.ts` (Rusty should strike anything he doesn't do) |
| About-page bio | `app/about/page.tsx` |
| Rentals page copy | `app/rentals-second-homes/page.tsx` |
| Site URL | `NEXT_PUBLIC_SITE_URL` env var (canonical URLs, sitemap, schema) |

When the placeholder items are done, remove their entries from `PLACEHOLDERS` in `lib/site.ts`. **Until that list is empty the whole site is `noindex` and `robots.txt` disallows crawling**, so search engines never pick up the fake phone number. Still not on the site, by design, until Rusty confirms them: prices or the hourly rate, reviews, years in business, response-time promises, and opening hours.

## Job form

`/api/job-request` forwards submissions, including photos, to `JOB_FORM_WEBHOOK_URL` (Formspree, Zapier, Make, etc.). See `.env.example`. Until that's set, the form tells the visitor it didn't send and offers to send the same details as a text, so no lead is silently lost. Photos are capped at 4 files and 4 MB total, to stay under host upload limits.

## Analytics and consent

Nothing loads until the visitor taps **Allow** in the consent banner. Before that there's no Google script, no request to Google and no cookies. To turn analytics on, set `NEXT_PUBLIC_GA_ID` (e.g. `G-XXXXXXX`). With no ID there's no banner and no analytics at all. The choice is kept in `localStorage` and can be changed from **Privacy choices** in the footer, and declining clears any `_ga` cookies. To ask everyone again, bump `CONSENT_VERSION` in `lib/consent.ts`.

## Turning off Rentals & Second Homes

Set `features.rentals: false` in `lib/site.ts`. The page then returns 404 and is removed from the nav, footer, Home page and sitemap.

## SEO

- Target keywords: Home → "handyman Ennis MT", Repairs → "home repair Ennis MT", Remodels & Carpentry → "remodeling contractor Ennis MT".
- `HomeAndConstructionBusiness` JSON-LD is on every page (`components/Schema.tsx`), with no ratings, reviews or price range.
- Call and text links carry `data-event="click_to_call"` / `click_to_text` for analytics.
