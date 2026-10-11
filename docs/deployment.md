# Setup and deployment

```bash
npm install
cp .env.example .env.local      # optional
npm run dev                     # http://localhost:3000
npm run check                   # typecheck + lint + production build
npm run assets                  # regenerate OG image, icons, placeholder covers, mascot sheets
```
Node >= 20.9. Stack: Next.js 16 (App Router), React 19, Tailwind CSS 4, TypeScript 5.

## GitHub + Vercel
1. Create/choose the GitHub repo (inspect any existing one first) and push `main`.
2. Import into Vercel (framework auto-detected). Add env vars from `.env.example`.
3. Open the preview deployment; test desktop + mobile, `/sitemap.xml`, `/robots.txt`, `/og?title=Test`, the contact form.
4. Add domain `greynodlabs.com` (apex primary), make `www` redirect to it; HTTPS is automatic.
5. Promote to production, then run the post-deploy smoke tests in `docs/testing.md` and the SEO checklist in `docs/seo.md`.

**Plan check:** Vercel's free *Hobby* plan is for non-commercial personal use. GreyNod Labs is a commercial business, so confirm the plan/terms (Pro) before launching on Vercel.

## Security headers
Set in `next.config.ts`: nosniff, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy, HSTS. A Content-Security-Policy is **not** set (Next inline scripts + JSON-LD need a nonce-based CSP); add one in report-only mode first if desired.
