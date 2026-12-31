# Yohan Madusanka — Engineering & In-House ERP Portfolio

Personal portfolio website for **Yohan Madusanka** — Mechanical Engineering Technologist & In-House ERP Developer, bridging heavy-machinery fleet maintenance, Lean Six Sigma process control, SolidWorks CAD/FEA, and full-stack ERP software.

## Highlights

- **Flagship In-House ERP Case Study (`WorkshopOne`, `Fuel System V2`, `Hydraulic Hose Billing`):** Interactive 3-module showcase with sanitized production screenshots, fullscreen lightbox inspection, and a synchronized SVG system architecture diagram anchored to a single Master Machine Registry.
- **Filterable Engineering & Software Projects (`All` / `Software & ERP` / `Mechanical & CAD`):** Showcases Michelin Lanka ISO fire-safety CAD drawings & SolidWorks static FEA plots, Smart V-Belt IoT + Edge AI predictive maintenance, E-CEY EV Manufacturing ERP, Electa POS & Repair DBMS, Multi-Branch Cisco Network architecture, Access Engineering Autosteel monitoring, and mechanical design/fixture work.
- **Experience, Education & Certifications:** 4 engineering roles, BIT (UCSC) & NDT Mechanical Engineering Technology (ITUM), and 7 verified certifications.
- **Industrial Design System:** Dark mode default (`#0B0F17` canvas, `#111827` cards, `#1F2937` borders, `#F59E0B` industrial amber accent) with a zero-FOUC light-mode toggle, `Inter` + `JetBrains Mono` typography, and verified responsiveness from `390px` mobile to `1440px` desktop.
- **Single Content Layer:** All metrics, projects, galleries, roles, certifications, and links live in `src/data/portfolio.ts`.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack) + TypeScript
- **Styling & UI:** Tailwind CSS v4, `shadcn/ui`, `lucide-react`
- **Fonts:** `Inter` & `JetBrains Mono` via `next/font/google`

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Quality Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Deployment (Vercel / Cloudflare Pages)

1. Import `yohan114/Portfolio` in **Vercel** (recommended for Next.js 16) or **Cloudflare Pages**.
2. Keep the default build command (`npm run build`).
3. Set `NEXT_PUBLIC_SITE_URL` to your production URL (for example, `https://yohan-portfolio.vercel.app`) so OpenGraph social previews resolve to your live domain.

## Privacy Note

- Raw reference documents, CVs, and unedited packs under `docs/` are strictly excluded via `.gitignore` and never pushed to GitHub.
- All images in `public/images/` are privacy-audited, sanitized, and optimized `.webp` assets (`<300 KB`).
