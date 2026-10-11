# SEO, structured data and social previews

## Implemented
* **Metadata**: every route uses `buildMetadata()` (`src/lib/seo.ts`) -> unique title, description, canonical (relative to `metadataBase` = `https://greynodlabs.com`), robots, Open Graph, Twitter `summary_large_image`, `og:image` with width/height/alt, `en_IN` locale. Articles add `article:published_time/modified_time/tags`.
* **Sitemap** `/sitemap.xml` (`src/app/sitemap.ts`) - published, indexable records only; `lastmod` only where `updatedAt` exists. Currently excludes the project pages (`seo.indexable:false`, thin content).
* **robots.txt** `/robots.txt` - allow all, disallow `/api/`, points at the sitemap. **AI crawlers are intentionally not blocked** so search/answer engines can discover the site. To opt out of model-training crawlers later, add per-agent rules in `src/app/robots.ts` (e.g. `GPTBot`, `CCBot`, `Google-Extended`, `ClaudeBot`) after checking each vendor's current docs; keep search crawlers (`Googlebot`, `Bingbot`, `OAI-SearchBot`, `PerplexityBot`) allowed.
* **JSON-LD** (`src/lib/jsonld.ts`, one `<JsonLd>` per block): `Organization` + `WebSite` (root layout only, so no duplicates), `BreadcrumbList` on inner pages, `Service` on service pages, `BlogPosting` on articles, `CreativeWork` on indexable projects, `Person` for verified founders only. No ratings, reviews, prices, addresses, phone numbers or credentials.
* **Social image**: static `public/images/og/greynodlabs-default.png` (1200x630) for `/`; branded dynamic cards from `/og?title=&eyebrow=` for all other pages (falls back to the static PNG if rendering fails).
* **Crawlability**: all pages are statically generated HTML; filters render the full list in the initial HTML; reveals are un-hidden for no-JS users; real 404 status; one `<h1>` per page.
* **`/llms.txt`**: optional, human-readable summary. It is **not** a ranking factor and no benefit is promised.

## Image SEO
`next/image` with explicit dimensions, AVIF/WebP, lazy by default; `priority` only on the hero mark (LCP) and the cover of a detail page. Descriptive alt text on all content images.

## Validate after deploying
1. `curl -sI https://greynodlabs.com/` (200, security headers) and `curl -s https://greynodlabs.com/sitemap.xml`.
2. Google **Rich Results Test** and **Schema Markup Validator** on `/`, a service page and an article.
3. **LinkedIn Post Inspector**, **Facebook Sharing Debugger** (use "Scrape Again"), X card preview (or paste the link in a draft post), WhatsApp (send the link to yourself). Social platforms cache previews; re-scrape after changing images.
4. Check `https://greynodlabs.com/og?title=Test` returns a 1200x630 PNG publicly.

## Post-launch checklist
- [ ] Confirm apex is canonical and `www` + `http` redirect (Vercel Domains).
- [ ] Add the property in **Google Search Console** (Domain via DNS TXT), submit `https://greynodlabs.com/sitemap.xml`, request indexing of `/`.
- [ ] Add **Bing Webmaster Tools** (import from GSC).
- [ ] Create/verify the Google Business Profile only if there is a real business address.
- [ ] Make LinkedIn/GitHub/Instagram/Medium bios use the same name, description and website URL.
- [ ] Replace placeholder project covers with real screenshots, add case-study content, then set `seo.indexable` to true.
- [ ] Add founder records (names, roles, bios, portraits, verified profiles).
- [ ] Review the three starter articles, then publish more original technical writing.
- [ ] Monitor Search Console: coverage, Core Web Vitals, enhancements (Breadcrumbs, Articles).
- [ ] No ranking, indexing speed or AI-citation outcome is guaranteed.
