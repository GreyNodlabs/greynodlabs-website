# Testing performed (local production build, `next start`)

Run on 2026-10-10 against the production build in headless Chromium. Nothing here was tested on a deployed URL yet.

| Check | Result |
| --- | --- |
| `tsc --noEmit`, `eslint .`, `next build` (31 static/dynamic routes) | pass |
| Metadata audit of 21 routes: unique titles and descriptions, canonical on `greynodlabs.com`, OG image + Twitter large-image card, exactly one `<h1>` | pass, no duplicates |
| `sitemap.xml`: 20 URLs; drafts, noindex projects and placeholder founder absent | pass |
| `robots.txt`: allow all, disallow `/api/`, sitemap reference | pass |
| JSON-LD present and parseable (Organization, WebSite, Service, BlogPosting, BreadcrumbList) | pass (JSON parsed; not yet run through Google's Rich Results Test) |
| 404 status for unknown URLs and for the placeholder founder | pass |
| `/og` returns 1200x630 PNG; default OG PNG is 1200x630 | pass |
| Security headers | pass |
| Contact API: invalid -> 400, honeypot -> 400, no provider -> 503 (prod), webhook -> 200 with real POST received by a local mock, rate limit -> 429 | pass |
| Form UI: validation messages, focus to first error, honest failure + mailto, deep-link preselect | pass |
| Projects filter/search/empty state, insights search, services carousel, mascot cursor tracking + boop reaction | pass |
| Mobile menu opens/closes (390px); skip link first in tab order | pass (a stacking bug found and fixed) |
| Reduced motion: content visible, no errors; no-JS: all content visible | pass |
| Horizontal overflow at 1440px and 390px (home) | none |
| Lighthouse (local, simulated throttling) home: mobile Perf 86 / A11y 100 / BP 100 / SEO 100, desktop Perf 99 / 100 / 100 / 100; VAPT and article pages: mobile Perf 91-93, desktop 100 | measured; mobile LCP 3.1-3.8 s on the simulated slow profile, CLS 0 |

## Not done
Real-device testing, deployed-URL tests, social-platform preview validators (need a public URL), Google Rich Results Test, screen-reader testing, tests on Safari/Firefox, and a full link crawl beyond the routes above.

## Post-deploy smoke test
`/`, `/services/vapt`, `/insights/<slug>`, `/sitemap.xml`, `/robots.txt`, `/og?title=Test`, a 404 URL, contact form submission (after configuring the webhook), and share-preview validators.


## Phase 2 checks (2026-10-11)
`tsc`, ESLint and `next build` pass. Playwright (desktop 1280 and mobile 390): form validation, invalid email, all 12 service options produce a `https://wa.me/919846514798?text=...` URL with the correct service, special characters/emoji/multiline preserved, duplicate click prevented, no network POSTs, `?service=` preselect. `/connect`: title, link targets, external `rel`. No horizontal overflow at 390/820/1440 on `/`, `/connect`, `/contact`, `/services`, `/projects`, `/about`, `/terms`, `/privacy`, `/insights`. Not done: real WhatsApp delivery, Lighthouse re-run.


## Change #01-#08 checks (2026-10-11)
`npm run typecheck`, `npm run lint` and `npm run build` pass. Playwright (touch/mobile emulation at 320, 375, 390, 430; desktop at 768, 820, 1440): hamburger opens/closes repeatedly, `aria-expanded` and label update, menu links sit above the page, focus moves into the menu, Escape closes and returns focus, link navigation closes the menu; header logo/CTA/hamburger alignment and no collision; hero stack has no overlap; logo is centred in the orbit; three hero CTAs go to `/contact`, `/services`, `/about#founders` (and scroll to the founders section); `/services` hero has only "Get a Security Assessment"; no horizontal overflow or viewport expansion on 13 routes at all seven widths; `/connect` hrefs, targets and rel attributes; legal pages contain the 50/50 payment terms, no review/registration claims. Not done: external destinations were not opened (no network), and no comparison against the `/connect` reference screenshot (it was not supplied).

## Changes #09–#11 (local verification)

- #09: hero orbit circle and arcs removed from `HeroVisual.tsx`; logo, robot, bubble, rocks, glow and the three decorative nodes kept.
- #10: root cause was scroll-reveal blocks (`[data-reveal]`) staying at opacity 0 until an IntersectionObserver fired. On small/touch viewports they now render visible (see `globals.css`); desktop animation unchanged.
- #11: hamburger toggle hardened (`data-menu-toggle`, `touch-manipulation`, early-tap replay before hydration in `layout.tsx`/`Header.tsx`); mascot wrapped in an error boundary so a mascot failure cannot break the page.
- Tested in Chromium (Playwright, touch emulation) only; iOS Safari/WebKit was not available and is untested.

## CMS integration (staging)
- CMS validators run against `src/content/data/*.json`: all valid; `mergeRecord` round trip lossless.
- Browser run (Chromium, 320/390/820/1440): no "Request a Consultation" text on 10 routes, both emails as `mailto:`, no horizontal overflow, no placeholder text, founder photos load, iframe loads only after click and is sandboxed.
- Not tested: live Sync/Preview/Publish against GitHub; iOS Safari; real project screenshots.
