# Content schema and CMS integration contract

The public site renders **typed content modules** in `src/content/`. Components never read these files directly:
everything goes through `src/lib/content.ts`, which drops drafts, sorts records and resolves homepage selections.
A future CMS only has to produce data matching `src/content/types.ts`; no page component needs to change.

## Directory structure

| Path | Purpose |
| --- | --- |
| `src/content/types.ts` | **The contract.** All interfaces (`Project`, `Article`, `Service`, `Founder`, `HomepageFeatures`, `ContentBlock`, ...). |
| `src/content/site.ts` | Site facts: name, email, socials, nav, process steps, values, enquiry service options. |
| `src/content/services.ts` | Service catalogue. |
| `src/content/projects.ts` | Projects / case studies. |
| `src/content/articles.ts` | Insights articles. |
| `src/content/founders.ts` | Founders/team + `homepageFeatures` (ordered ids for homepage sections). |
| `src/lib/content.ts` | Read layer: `getProjects()`, `getArticle(slug)`, `getFeaturedProjects()` ... |
| `public/images/projects`, `public/images/articles`, `public/images/founders`, `public/images/og` | Image locations. |

Swapping the source (JSON files, a headless CMS API, a database) means re-implementing only `src/lib/content.ts`
(make the getters async if needed) and keeping the shapes below.

## Common fields (projects and articles)

| Field | Type | Rules |
| --- | --- | --- |
| `id` | string | Stable, never reused (`prj-...`, `art-...`). Used by homepage selections and relations. |
| `slug` | string | Lowercase `a-z0-9-`, unique per type, **never change after publishing** (it is the URL). |
| `title`, `summary` | string | Summary doubles as the meta description fallback (aim for 120-160 characters). |
| `category` | enum | Project: `web-development` \| `ecommerce` \| `cybersecurity`. Article: `cybersecurity` \| `web-development` \| `company`. |
| `tags` | string[] | Shown as chips; also searched by the filters. |
| `coverImage` | `ImageRef` | `{ src, alt, width, height }`. `src` is a path under `/public` or an https URL. Alt text required. |
| `content` | `ContentBlock[]` | Structured rich text (below). |
| `status` | `draft` \| `published` | Drafts are not rendered, listed, linked or in the sitemap. |
| `publishedAt`, `updatedAt` | ISO date `YYYY-MM-DD` | `updatedAt` feeds `<lastmod>` and JSON-LD `dateModified`; change it only on real edits. |
| `featured` | boolean | Informational. Homepage ordering is controlled by `homepageFeatures`. |
| `seo.title` / `seo.description` | string | Optional overrides. |
| `seo.socialImage` | path or URL | Optional. Must be PNG/JPG (not SVG/WebP-only) for best social support. Falls back to a generated card (`/og?title=...`). |
| `seo.indexable` | boolean | `false` => `noindex` and excluded from sitemap. |

### Project-only
`engagement` (`client` \| `internal` \| `personal` \| `lab` \| `unconfirmed`) - the UI prints a label for all but `unconfirmed`.
**Lab exercises must be `lab`; never label them `client`.** Also `objective`, `approach[]`, `outcomes[]` (documented outcomes
only), `gallery[]`, `liveUrl` (verified live sites only), `needsConfirmation`.

### Article-only
`authorId` (a `Founder.id`; omit to credit the organisation), `sources[]` (external references), `needsReview`.

### ContentBlock
`p`, `h2`, `h3`, `ul`, `ol`, `code`, `callout`, `quote`. Inside any text field: `[label](url)` links (internal when starting with `/`),
`**bold**`, `` `code` ``. HTML is never interpreted, so CMS content cannot inject markup.

## Services
`slug`, `title`, `cardTitle`, `category` (`security` \| `web`), `icon`, `summary`, `intro[]`, `audience[]`, `scope[]`,
`approach[{title,text}]`, `deliverables[]`, `limitations[]`, `requirements[]`, `faqs[{q,a}]`, `relatedArticles[]` (slugs),
`hasPage` (false = overview-only, linked as `/services#slug`), `needsConfirmation`.

## Founders
```ts
{
  id: 'founder-jane-doe', slug: 'jane-doe', name: 'Jane Doe', role: 'Co-founder, Security Lead',
  bio: ['Verified biography paragraph...'],
  portrait: { src: '/images/founders/jane-doe.webp', alt: 'Portrait of Jane Doe', width: 800, height: 800 },
  skills: ['Web application security'], qualifications: [{ title: 'Verified cert', issuer: 'Issuer' }],
  links: [{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/...' }],
  status: 'published',            // placeholder omitted/false => profile page + schema.org Person appear
}
```
Records with `placeholder: true` render a "coming soon" card and emit **no** Person schema and **no** profile route.

## Homepage selection
`homepageFeatures.projectIds | articleIds | serviceIds` - ordered ids. Unknown or draft ids are skipped silently.

## Slugs, images, publication behaviour
* Slugs: `^[a-z0-9]+(-[a-z0-9]+)*$`; one URL per record: `/projects/{slug}`, `/insights/{slug}`, `/services/{slug}`, `/founders/{slug}`.
* Images: put files under `public/images/<type>/`, reference with a leading `/`. Provide real `width`/`height` (prevents layout shift).
* Routes use `generateStaticParams` + `dynamicParams = false`: unknown slugs return **404**, drafts never build.
* New content appears after the next build/deploy (Vercel redeploys on git push or via a deploy hook the CMS can call).
* Sitemap: automatic from published + indexable records (`src/app/sitemap.ts`).


## Phase 2 updates (CMS-ready fields)
* **Founder:** `id, slug, name, role, bio[], portrait?, qualifications[], certifications[], links[], displayOrder, status, seo?`. Profile page only if `bio` is non-empty.
* **Project:** `title, slug, category (ecommerce | custom-development | business-community), summary, servicesDelivered[], projectUrl?, coverImage, gallery?, displayOrder, featured, status, seo` (+ `content`).
* **Article:** `title, slug, summary (excerpt), content, coverImage, authorId?, publishedAt/updatedAt, tags, seo, status`.
* **Service:** optional `enquiryLabel` for the contact dropdown.

## CMS data files (JSON-backed)
`projects.ts`, `articles.ts` and `founders.ts` import their records from `src/content/data/*.json`. See `docs/cms-integration.md`.
Founders: `qualifications` = education, `certifications` and `skills` (focus) are website-owned.
