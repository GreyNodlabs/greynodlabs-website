# CMS integration (GreyNod Labs CMS)

Status: **staging, local only.** Nothing here was committed, pushed or deployed.
Branch: `cms-integration-staging` (created locally from `main`; uncommitted).

## Source of truth
The CMS source (supplied as `greynod-labs-cms_1.zip`) was inspected. Its `src/lib/types.ts` is a subset of
this site's `src/content/types.ts` and the two are identical for Project, Article, Founder, ImageRef,
ContentBlock and SeoFields. The CMS reads/writes exactly these files (`src/lib/config.ts`):

- `src/content/data/projects.json`
- `src/content/data/articles.json`
- `src/content/data/founders.json`

`homepageFeatures` stays in `src/content/founders.ts` (the CMS scans that file, read-only).

## What the CMS manages
- Projects / articles: every field in the type (title, summary, category, tags, `coverImage`, `content`
  blocks, `objective`, `approach`, `outcomes`, `projectUrl`, `gallery`, `seo`, status, dates…). Slugs of
  published records cannot change.
- Founders: only `name`, `role`, `portrait`, `qualifications`. `bio`, `certifications`, `skills`, `links`,
  `displayOrder`, `status`, `seo` are website-owned and preserved on publish.
- Images: `/images/…` paths or `https://res.cloudinary.com/<cloud>/image/upload/…` only (validator rule).

## Mapping of the requested features to CMS fields (no CMS code changes were needed)
| Feature | Field |
|---|---|
| Case study | `Project.content` blocks (+ optional `objective`, `approach`, `outcomes`, `gallery`) |
| Project website URL | `Project.projectUrl` |
| Project preview / card image | `Project.coverImage` (upload a screenshot through CMS Media) |
| Article thumbnail | `Article.coverImage` |
| Founder portrait / education | `Founder.portrait` / `Founder.qualifications` |
| Founder certifications, focus areas, bio | website-owned (`certifications`, `skills`, `bio`) — edit in JSON |

## Verified here
- All 16 records pass the CMS's own `validateRecord` and duplicate checks (CMS `validate.ts` run against the JSON).
- The CMS's `mergeRecord` returns each record unchanged (lossless round trip).

## NOT verified
Live Sync, Preview and Publish against GitHub/Vercel were not run (no GitHub access from this environment).
To verify: push this branch to `GreyNodlabs/greynodlabs-website`, point the CMS at that branch
(`GITHUB_BRANCH=cms-integration-staging`), open **Sync from Website**, then edit/preview/publish a test change.

## Project previews
Real screenshots could not be captured (no outbound access to the project sites). Cards use the existing branded
images. To show real previews: upload a screenshot in the CMS and set it as the project's cover image.
Project pages offer a click-to-load, sandboxed live iframe plus an "Open website" link; sites that forbid framing
will show a blank frame (the page says so).
