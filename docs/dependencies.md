# Dependencies

| Package | Why |
| --- | --- |
| `next`, `react`, `react-dom` | Framework (App Router, static generation, metadata API, `next/og`). |
| `tailwindcss`, `@tailwindcss/postcss` | Styling with design tokens in `src/app/globals.css` (`@theme`). |
| `motion` (motion.dev, import `motion/react`) | Scroll reveals, nav underline/menu transitions, hero parallax + float. |
| `animejs` v4 (lazy `import()`) | Isolated SVG sequences only: hero orbit line-drawing/pulse and the process timeline connector. Never animates elements Motion controls. Loaded only on `/` when motion is allowed. |
| `page-mascot` v0.1 (MIT) | Cursor-following mascot. It needs two 3x3 sprite sheets; the package ships none, so an **original GreyNod robot** was drawn programmatically (`scripts/generate-brand-assets.mjs` -> `public/mascot/`). |
| `lucide-react` | UI icons (brand icons are inline SVG because Lucide dropped them). |
| `@fontsource-variable/inter` | Source of the self-hosted Inter woff2 used through `next/font/local` (no Google Fonts request). |
| `sharp` (dev) | Asset generation script. |
| `typescript`, `eslint`, `eslint-config-next`, `@types/*` (dev) | Tooling. |

**Not installed - Kokonut UI / Bklit UI:** neither is an npm package. Kokonut UI is a copy-paste shadcn-registry component collection and Bklit UI targets analytics/chart components; neither was needed, and adding them would only add weight. Components here are custom to the GreyNod design. If you want a specific Kokonut component, tell us which and add it via the shadcn CLI.
