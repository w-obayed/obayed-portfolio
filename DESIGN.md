# DESIGN.md — `[AGENCY NAME]` Dark Editorial Design System & Architecture

> **Status:** Stage 0 Visual Design Complete (StitchMCP) — Ready for Approval before Next.js Implementation  
> **Content Source of Truth:** [agency-website-antigravity-project-brief.txt](file:///d:/project/portfolio/agency-website-antigravity-project-brief.txt)

---

## 1. StitchMCP Project Reference

- **Stitch Project Name:** `Agency Website`
- **Stitch Project ID:** `326410551261217828`
- **Stitch Project URL:** https://stitch.withgoogle.com/projects/326410551261217828
- **Design System Asset ID:** `assets/10205869391443220995` (`Agency Website — Dark Editorial`, v2)
- **Desktop Screen (`2560px` high-DPI capture / `1440px` layout):**
  - Screen ID: `ae14211d4d7e48248d4209dab0db2832`
  - Title: `[AGENCY NAME] — Dark Editorial Homepage`
- **Mobile Screen (`780px` high-DPI capture / `390px` layout):**
  - Screen ID: `bb8a49cc31e2471f90315e559d8fe8d4`
  - Title: `[AGENCY NAME] — Dark Editorial Mobile Homepage`

---

## 2. Visual Identity & Editorial Philosophy

- **Category:** Digital agency website built for local home-service businesses (HVAC, plumbing, garage door, moving, home inspection, landscaping, and residential/commercial trades). Not a personal portfolio.
- **Editorial Language (Panigale Papers Influence):**
  - Translates the broadsheet discipline, asymmetric splits, double-ruled specification ledgers (`border-top: 3px double`), vertical column spines, and mono folio kickers (`— 0X · SECTION`) of *Panigale Papers* into an obsidian dark editorial canvas.
  - Zero Panigale/motorcycle branding or light newsprint styling carried over.
  - **Restraint Principles:** No generic SaaS purple/cyan gradients, no decorative neon glows, no unnecessary glassmorphism, and zero fabricated statistics, testimonials, ratings, timelines, or awards.

---

## 3. Color System

Stitch's M3 generator produced dark-surface role tokens (`#131313` / `#1c1b1b` / `#2f91ff` / `#e5e2e1`); for production Next.js implementation, those roles normalize strictly to the brief's deeper obsidian palette so contrast and brand consistency remain exact:

| Role | Canonical Token | CSS Variable | Stitch Role Equivalent | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Main Background** | `#080808` | `--bg-primary` | `surface-container-lowest` (`#0e0e0e`) / `surface` (`#131313`) | Global page backdrop, header, footer, inputs |
| **Secondary Surface** | `#151515` | `--bg-surface` | `surface-container-low` (`#1c1b1b`) | Service plates, pillar cards, browser frames, inquiry form container |
| **Elevated / Hover Surface** | `#1C1C1C` | `--bg-surface-hover` | `surface-container` (`#201f1f`) | Wireframe internals, SEO honesty box, card hover fill |
| **Primary Text** | `#F5F5F0` | `--text-primary` | `on-surface` (`#e5e2e1`) | Headlines, section titles, primary values, brand wordmark |
| **Secondary Text** | `#A3A3A3` | `--text-secondary` | `on-surface-variant` (`#c0c7d6`) | Body paragraphs, service descriptions, nav links |
| **Muted / Meta Text** | `#6E6E6E` | `--text-muted` | `outline` (`#8a919f`) | Mono kickers, field labels, plate metadata, subtle annotations |
| **Primary Accent** | `#168CFF` | `--accent` | `primary-container` (`#2f91ff`) / `primary` (`#a7c8ff`) | Primary CTAs, active step markers, journey dots, focus borders |
| **Accent Soft Tint** | `rgba(22, 140, 255, 0.14)` | `--accent-muted` | `primary-container/15` | Confirmation badge fill, subtle active highlights |
| **Hairline Border** | `rgba(255, 255, 255, 0.12)` | `--border-hairline` | `outline-variant` (`#404754`) | `1px` section dividers, card grids (`gap-px`), column spines |
| **Double / Strong Rule** | `rgba(255, 255, 255, 0.24)` | `--border-strong` | `3px double outline-variant` | Technical Foundation ledger, 9-Part Blueprint, Footer colophon |

---

## 4. Typography System

Loaded via `next/font/google` with strict restraint to **3 font families** (note: Stitch used `Space Mono` as its closest theme enum fallback for labels while loading `IBM Plex Mono` in CSS; implementation uses `IBM Plex Mono` exclusively):

| Role | Font Family | Weights | Desktop Size | Mobile Size | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display (`h1`)** | `Space Grotesk` | `700` | `clamp(2.75rem, 5.2vw, 4.25rem)` (`64px` at 1440px) | `2.125rem` (`34px`) | `1.04` (desktop) / `1.08` (mobile) | `-0.03em` |
| **Section Heading (`h2`)** | `Space Grotesk` | `600`–`700` | `clamp(1.875rem, 3vw, 2.5rem)` (`36px`–`40px`) | `1.625rem` (`26px`) | `1.1` | `-0.025em` to `-0.03em` |
| **Card / Plate Heading (`h3`)** | `Space Grotesk` | `500`–`600` | `1.25rem`–`1.5rem` (`20px`–`24px`) | `1.0625rem`–`1.125rem` (`17px`–`18px`) | `1.2` | `-0.015em` |
| **Lead Body** | `Inter` | `400` | `1.0625rem`–`1.125rem` (`17px`–`18px`) | `0.9375rem` (`15px`) | `1.65` | `0` |
| **Body Prose** | `Inter` | `400`, `500` | `0.875rem`–`1rem` (`14px`–`16px`) | `0.875rem`–`0.9375rem` (`14px`–`15px`) | `1.6`–`1.65` | `0` |
| **Technical Kickers & Keys** | `IBM Plex Mono` | `400`, `500` | `0.6875rem` (`11px`) uppercase | `0.6875rem` (`11px`) uppercase | `1.3` | `0.14em`–`0.16em` |
| **Micro Plate Labels** | `IBM Plex Mono` | `400` | `0.625rem` (`10px`) uppercase | `0.625rem` (`10px`) uppercase | `1.3` | `0.14em`–`0.16em` |

**Typographic Conventions Extracted from Stitch:**
- **Leading-Rule Kicker:** Every section opens with `— 0X · SECTION LABEL` in `IBM Plex Mono` (`11px`, uppercase, `0.16em` tracking).
- **Tabular Numerals:** `font-variant-numeric: tabular-nums` applied to all step indices (`01`–`09`), service plate numbers, process stages, and ledger rows.
- **Oversized Index Numerals:** Services `01`–`05` display a muted `36px` `Space Grotesk` index numeral in the top-right corner of each plate.

---

## 5. Spacing, Grid & Responsive Layout Rules

- **Max Container:** `1440px` (`max-w-[1440px] mx-auto`)
- **Horizontal Padding:**
  - Desktop / Tablet: `px-6 md:px-12` (`24px` → `48px`)
  - Mobile (`< 768px`): `px-5` (`20px`)
- **Vertical Section Rhythm:**
  - Desktop: `py-20` (`80px` top/bottom) separated by `border-t border-[rgba(255,255,255,0.12)]`
  - Mobile: `py-12` (`48px` top/bottom)
- **Desktop Grid Patterns:**
  - **Hero:** `12-col` asymmetric `7 / 5` split (`lg:col-span-7` copy/CTAs, `lg:col-span-5` framed visual plate).
  - **About Approach:** `12-col` `5 / 7` split with `lg:border-r` vertical spine dividing the architectural blueprint plate from narrative + 5-point ledger.
  - **Services & FAQ:** `12-col` `4 / 8` split with `lg:sticky lg:top-24` left section header and scrolling right stack.
  - **Hairline Matrix Grids:** `gap-px bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.12)]` for 3-column Pillar Cards, 6-step Estimate Workflow, and 3-column Ongoing Support (creates razor-sharp `1px` internal cell dividers with zero double-border thickness).
  - **Selected Work:** `2-column` lead grid (`247 HVAC`, `ELA Moving`) + `3-column` structured grid (`LCS Home Inspections`, `Panigale Papers`, `GT3 RS Teardown`).
- **Deliberate Mobile Adaptations (Extracted from Mobile Screen):**
  - Sticky `64px` header shows `[AGENCY NAME]`, compact `"Discuss"` pill, and `44×44px` menu toggle opening a full-width hairline drawer.
  - Hero stacks full-width `min-h-[48px]` primary & outline CTA buttons above a static `h-52` chrome sculptural plate (never overlapping text).
  - Horizontal 4-step Customer Journey and 6-step Estimate Workflow convert into vertical `border-l` timelines with `#168CFF` dot nodes (`ring-4 ring-[#080808]`).
  - Technical Foundation stacks into two compact `double-rule-y` key-value blocks.
  - FAQ uses `min-h-[52px]` touch rows with smooth CSS grid-row expansion (`grid-template-rows: 0fr → 1fr`).

---

## 6. Component Styles

- **Buttons:**
  - *Primary:* `bg-[#168CFF] text-[#080808]` (or high-contrast `#FFFFFF` / `#080808` verified for WCAG AA ≥ 4.5:1 — note: white `#F5F5F0` or deep `#001C3B` on `#168CFF`; we will verify exact contrast ratio during Stage 2), `rounded-sm` (`2px–4px`), `px-6 py-3.5`, `active:scale-[0.98]`.
  - *Secondary:* `border border-[rgba(255,255,255,0.20)] text-[#F5F5F0] hover:bg-[#151515]`, `rounded-sm`.
- **Editorial Plate:** `bg-[#151515] border border-[rgba(255,255,255,0.12)] p-6 md:p-8` (`rounded-none` on desktop editorial plates, `rounded` `4px` on mobile touch cards).
- **Double-Ruled Specification Ledger:** `border-top: 3px double rgba(255,255,255,0.24); border-bottom: 3px double rgba(255,255,255,0.24);` with `divide-y` internal rows (`IBM Plex Mono` key left, `Inter` value right).
- **Browser-Frame Project Card:** Top chrome bar (`#080808`) with 3 window dots + monospace domain (`247-hvac-long-island-xi.vercel.app`, etc.) + numeric index `01`–`05`, `16:10` screenshot viewport, category badge (`LOCAL SERVICE` vs. `INTERACTIVE VISUAL DEMO`), title, description, and direct live link (`target="_blank" rel="noopener noreferrer"`).
- **Form Inputs:** `bg-[#080808] border border-[rgba(255,255,255,0.16)] text-sm text-[#F5F5F0] focus:border-[#168CFF] focus:outline-none`, `min-h-[44px]` desktop / `48px` mobile.

---

## 7. Section-by-Section Media Strategy (3D vs. Image vs. Video vs. CSS Visuals)

> **Crucial Implementation Rule:** Copy in Stitch's generated HTML (such as placeholder names or an invented "2 to 4 weeks" FAQ answer) must be replaced during implementation with the **exact approved wording** from [agency-website-antigravity-project-brief.txt](file:///d:/project/portfolio/agency-website-antigravity-project-brief.txt). All project links must open their real external URLs, and copyright year must be generated dynamically.

| # | Section | Primary Visual Medium | Fallback / Mobile Strategy | Expected Asset Path(s) |
| :-: | :--- | :--- | :--- | :--- |
| **01** | Header / Navigation | **CSS** (`1px` hairline, sticky bar, accessible drawer) | Same | — |
| **02** | Hero | **3D `.glb` (Desktop)** if `hero-object.glb` exists (`@react-three/fiber`, subtle scroll rotation) | **Image** (`hero-poster.webp` — clean unbranded dark chrome sculpture from `jIlG9iss...jpg`, zero baked-in text) on mobile, reduced-motion, or missing `.glb` | `public/images/hero/hero-object.glb`<br>`public/images/hero/hero-poster.webp` |
| **03** | Strategic Foundation | **CSS Architectural Diagram** (3 hairline pillars + 4-step journey rail) | Same | — |
| **04** | About Our Approach | **Image** (`about-visual.webp`) or approved HVAC technician photo | **CSS Blueprint Plate** (`BLUEPRINT // CUSTOM_BUILD` wireframe schematic from Stitch) if image missing | `public/images/about/about-visual.webp` |
| **05** | Services (01–05) | **Images** on Services 01–03 (`web-development.webp`, `local-seo.webp`, `lead-capture.webp`) | **CSS Wireframe & Schematic Plates** (Service 01 `1440PX` wireframe, clean checklist plates for 02–05) | `public/images/services/web-development.webp`<br>`public/images/services/local-seo.webp`<br>`public/images/services/lead-capture.webp` |
| **06** | Homepage Conversion Architecture | **CSS Blueprint Ledger + Miniature Browser Wireframe** | Same (compact list on mobile) | — |
| **07** | Scalable Local SEO | **CSS Interactive URL Architecture Tree** | Same | — |
| **08** | Estimate Request & Lead Capture | **CSS Pipeline + Business Email & Confirmation UI Mockups** | Same (stacked on mobile) | — |
| **09** | Technical Foundation | **CSS Double-Ruled Specification Ledger** | Same (stacked blocks on mobile) | — |
| **10** | Selected Work / Projects | **Real Project Screenshots** inside dark browser-frame cards (`.webp`) | Graceful dark browser-frame **CSS placeholder** showing expected filename until owner drops screenshots in | `public/images/projects/247-hvac/homepage.webp`<br>`public/images/projects/ela-moving/homepage.webp`<br>`public/images/projects/lcs-home-inspections/homepage.webp`<br>`public/images/projects/panigale-papers/experience.webp`<br>`public/images/projects/gt3rs-teardown/experience.webp` |
| **11** | Ongoing Growth & Support | **CSS Hairline Typographic Grid** | Same | — |
| **12** | Our Process | **CSS + GSAP ScrollTrigger Timeline** (5 stages with scroll-linked `#168CFF` spine) | Static timeline on reduced-motion / mobile | — |
| **13** | Optional AI Integrations | **Optional Images** (`ai-chat.webp`, `ai-voice.webp`) | **CSS Interface Cards** + Transparency Note | `public/images/ai/ai-chat.webp`<br>`public/images/ai/ai-voice.webp` |
| **14** | FAQ | **CSS / Framer Motion Accordion** (8 exact brief Q&As) | Same | — |
| **15** | Final CTA | **3D `.glb` (Desktop)** if `cta-object.glb` exists | **CSS Ambient Plate / Static Chrome Orb Fallback** | `public/images/process/cta-object.glb` |
| **16** | Contact / Project Inquiry | **CSS Accessible Form UI** (React Hook Form + Zod + Resend `/api/contact`) | Same | — |
| **17** | Footer | **CSS Double-Ruled Editorial Colophon** | Same | — |

**Video Note:** No autoplay video is required in Stage 0–10 unless you choose to place an optional muted loop in `public/images/video/` later; using `.glb` (lazy-loaded on desktop) + optimized `.webp` + crisp CSS schematics avoids heavy video bandwidth while matching the dark editorial benchmark.

---

## 8. Implementation Guardrails (For Stages 1–10)

1. **No Invented Claims:** Replace any Stitch placeholder text (`#EST-2025-084`, `Jordan Miller`, `© 2025`, or the Stitch mobile FAQ `"2 to 4 weeks"` answer) with exact copy from the brief and a dynamic `new Date().getFullYear()` copyright.
2. **Real Links Only:** Footer and Project Card links must point to the exact 5 live URLs from the brief (`https://247-hvac-long-island-xi.vercel.app/`, `https://elamoving.vercel.app/`, `https://lcshomeinspections.glowingcoders.com/`, `https://panigale-papers-887a.vercel.app/`, `https://gt3rs-teardown.vercel.app/`).
3. **Hero Visual Replacement:** Replace Stitch's AI-generated hero image (which contained baked-in text) with our unbranded dark chrome sculptural image (`jIlG9iss...jpg` → `public/images/hero/hero-poster.webp`) and optional `hero-object.glb`.
4. **Honest Form Handling:** Contact form submissions will hit `POST /api/contact` with Zod validation, honeypot spam protection, and Resend email delivery—never faking success if `RESEND_API_KEY` is unconfigured.
