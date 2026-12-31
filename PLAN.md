# Portfolio Website Implementation Plan — Yohan Madusanka

> **Instructions for Antigravity:** Read this `PLAN.md` completely and execute **Phase 1** first, then pause for approval before moving to Phase 2.

---

## 1. Tech Stack & Folder Structure

* **Framework:** Next.js 16 (App Router) + TypeScript
* **Styling:** Tailwind CSS + `shadcn/ui` + `lucide-react` icons
* **Content Layer:** Single typed data file (`src/data/portfolio.ts`) so metrics, roles, and projects can be updated without editing UI components
* **Hosting:** Vercel or Cloudflare Pages (free auto-deploy from GitHub)

```text
yohan-portfolio/
├── docs/                          # Private reference folder (must be in .gitignore)
│   ├── Yohan_Madusanka_CV.pdf
│   └── screenshots/               # Sanitized demo-data ERP & CAD images
├── public/
│   ├── cv/Yohan_Madusanka_CV.pdf  # Public downloadable CV
│   └── images/                    # Optimized .webp screenshots (<300 KB)
├── src/
│   ├── app/
│   │   ├── layout.tsx             # Fonts, metadata, OpenGraph, dark/light theme
│   │   ├── page.tsx               # Main single-page portfolio
│   │   └── globals.css            # Tailwind + industrial grid background
│   ├── components/
│   │   ├── Navbar.tsx             # Sticky nav + theme toggle + Download CV
│   │   ├── Hero.tsx               # Hybrid headline, pitch, 4 KPI counters
│   │   ├── ErpCaseStudy.tsx       # Tabbed flagship showcase (3 modules + architecture)
│   │   ├── ProjectsGrid.tsx       # Filterable grid (All / Software & ERP / Mechanical & CAD)
│   │   ├── ExperienceTimeline.tsx # Roles + Education + Certifications
│   │   ├── SkillsMatrix.tsx       # Grouped competencies (CAD, Maintenance, Full-Stack)
│   │   └── ContactFooter.tsx      # Email, LinkedIn, GitHub, CV download
│   └── data/
│       └── portfolio.ts           # All text, metrics, projects, and links
└── PLAN.md
```

---

## 2. Design System (Industrial Engineering Aesthetic)

* **Theme:** Dark mode default (`#0B0F17` slate background, `#111827` cards, `#1F2937` borders) with a clean light-mode toggle.
* **Accent Color:** Industrial amber (`#F59E0B`) or electric blue (`#3B82F6`) for active tabs, badges, and primary buttons.
* **Typography:** `Inter` or `Plus Jakarta Sans` for headings/body; `JetBrains Mono` for metrics, system codes, and tech stack tags.
* **Layout Rule:** Mobile-first responsive design, verified at `390px` (mobile) and `1440px` (desktop).

---

## 3. Section-by-Section Content Plan

### Hero Section (`Hero.tsx`)
* **Headline:** Mechanical Engineering Technologist & In-House ERP Developer
* **Subheadline:** Bridging heavy-machinery fleet maintenance, Lean Six Sigma process control, and full-stack ERP software.
* **4 KPI Stat Cards:**
  * `500+` Fleet Assets Managed
  * `~3,100` Digital Job Cards
  * `13,691` Fuel Issues Tracked
  * `~Rs. 9.6M` Billing Errors Prevented
* **Primary CTAs:** `Explore ERP Case Study` + `Download CV (PDF)`

### Flagship Case Study (`ErpCaseStudy.tsx`)
* Interactive 3-tab showcase for the unified in-house ERP platform:
  1. **Workshop & Stores (WorkshopOne):** Replaced 5 manual books; 1,245 machine records, 4,364 MRNs, 1,603 service records, 14-sheet automated monthly cost pack, and server-enforced job-card price locking.
  2. **Fuel, Hire & Client Billing (Fuel System V2):** 770 machines, 13,691 fuel issues, 704 client tax bills (SSCL & VAT), 564 rate cards, automated fuel-loss anomaly detection, and immutable invoices.
  3. **Hydraulic Hose Repair Billing:** 143 stock items, single-action invoicing + stock deduction, and 60.6% average margin visibility.
* Clean SVG/HTML **System Architecture Diagram** showing how all three modules share one master machine identity.

### Filterable Projects Grid (`ProjectsGrid.tsx`)
* **Filter Pills:** `All` | `Software & ERP` | `Mechanical & CAD`
* **Project Cards:**
  * **Advanced Production Monitoring System** — Access Engineering PLC (Python, MySQL, Data Visualization)
  * **Coconut Shell Cleaning Machine** — University of Moratuwa (SolidWorks, 40% efficiency gain)
  * **ISO Fire Safety Plant Layouts** — Michelin Lanka (20+ SolidWorks & AutoCAD drawings, 100% ISO compliance)
  * **V-Type Engine Pressure Testing Fixtures** — DIMO (3D modelling & engine diagnostics)

### Experience, Education & Skills (`ExperienceTimeline.tsx`, `SkillsMatrix.tsx`)
* **Work History:** Edward & Christie Group (Jan 2026 – Present), Access Engineering PLC (Aug 2025 – Jan 2026), Michelin Lanka (Oct 2024 – Apr 2025), and DIMO (Feb 2024 – Aug 2024).
* **Education:** Bachelor of Information Technology (UCSC, 2023 – Present) and NDT in Mechanical Engineering Technology (ITUM, 2021 – 2025).
* **Skills Matrix (4 Groups):**
  1. **CAD & Design:** SolidWorks, AutoCAD, Fusion 360, SolidCAM
  2. **Maintenance & Lean Six Sigma:** Preventive & Predictive Maintenance, DMAIC, Poka-Yoke, FMEA, Fleet Costing
  3. **Software & Databases:** ERP Development, Python, Java, MySQL, Data Monitoring Systems, TIA Portal (PLC/HMI)
  4. **Tools & Deployment:** Linux VPS, Docker, Git, Nginx, MS Office

---

## 4. Antigravity Execution Phases

| Phase | Scope | Antigravity Task |
| :--- | :--- | :--- |
| **Phase 1: Scaffold** | Base app & config | Run `create-next-app` (TypeScript, Tailwind, App Router), install `lucide-react`, configure `JetBrains Mono` + `Inter`, add `docs/` to `.gitignore`, and set up `src/data/portfolio.ts`. |
| **Phase 2: Core Sections** | Hero + Flagship ERP | Build `Navbar.tsx`, `Hero.tsx`, and `ErpCaseStudy.tsx` with the 3 interactive module tabs, metric cards, and SVG architecture diagram. |
| **Phase 3: Portfolio Depth** | Projects, Timeline & Skills | Build `ProjectsGrid.tsx` (with category filter), `ExperienceTimeline.tsx`, `SkillsMatrix.tsx`, and `ContactFooter.tsx`. Wire `/public/cv/Yohan_Madusanka_CV.pdf`. |
| **Phase 4: Media & Privacy** | Sanitized visuals | Convert demo-data ERP screenshots and SolidWorks renders to `.webp`, add them to `/public/images/`, and verify zero real client names, passwords, or private URLs appear. |
| **Phase 5: Browser QA** | Automated testing | Use Antigravity's browser agent to inspect `localhost:3000` on desktop (`1440px`) and mobile (`390px`), test every tab/filter/download link, fix any layout overflow, and run `npm run build`. |
| **Phase 6: Deploy** | Go live | Push to a public GitHub repo (excluding `docs/`), connect to Vercel or Cloudflare Pages, and add the live URL to CV and LinkedIn. |

---

## 5. Pre-Launch Checklist

* [ ] `docs/` added to `.gitignore` so private files never push to GitHub.
* [ ] All ERP screenshots use demo data or blurred sensitive fields.
* [ ] `npm run build` passes with zero TypeScript or ESLint errors.
* [ ] OpenGraph title, description, and preview image configured in `layout.tsx`.
* [ ] Download CV button opens/downloads the latest updated PDF.