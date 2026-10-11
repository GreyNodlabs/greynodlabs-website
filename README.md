# GreyNod Labs public website

Next.js 16 (App Router) + React 19 + TypeScript + Tailwind 4 rebuild of https://greynodlabs.com, following the supplied mockup and reusing the genuine GreyNod logo and existing copy. **Public site only** - no CMS, admin or auth.

## Prerequisites
* Node.js 20.9 or newer (see `engines` in `package.json`) and npm.
* No database, backend or accounts are needed.

## Install and run locally
```bash
npm install
npm run dev          # http://localhost:3000
```

## Checks
```bash
npm run typecheck    # TypeScript (tsc --noEmit)
npm run lint         # ESLint
npm run build        # production build
npm run check        # all three, in order
npm run start        # serve the production build (after npm run build)
```

## Environment variables
Only one, optional (see `.env.example`; never commit real `.env` files):

| Variable | Purpose | Default |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical public URL for metadata, sitemap and share images | `https://greynodlabs.com` |

The contact form needs no server or secrets: it opens WhatsApp with a pre-filled message (see `docs/contact-form.md`).

## Legal pages
The Terms, Privacy, Responsible Disclosure and VAPT Scope pages are **drafts pending legal review** (prepared 11 October 2026). Their review status is tracked internally in `docs/legal-review-checklist.md`.

## Routes
`/` · `/services` · `/services/{the 11 service slugs listed in src/content/services.ts}` · `/projects` · `/projects/[slug]` · `/about` · `/founders/[slug]` (only for founders who have a bio) · `/insights` · `/insights/[slug]` · `/contact` · `/privacy` · `/terms` · `/responsible-disclosure` · `/vapt-scope` · `/sitemap.xml` · `/robots.txt` · `/llms.txt` · `/og` (dynamic share card) · `/connect`

## Structure
```
src/app/            routes, layout, sitemap, robots, og, connect
src/components/     UI (Header, Hero, HeroVisual, ServicesCarousel, ProcessTimeline, cards, explorers, ContactForm ...)
src/content/        typed content (types.ts is the CMS contract)
src/lib/            content read layer, SEO metadata, JSON-LD, WhatsApp message builder
public/             brand logos (from the ZIP), mascot sheets, images, llms.txt
scripts/            generate-brand-assets.mjs
docs/               content-schema, seo, contact-form, deployment, dependencies, missing-content, testing, legal-review-checklist, lab-reports
```
Read `docs/missing-content.md` first: it lists what the team still needs to supply before launch.
