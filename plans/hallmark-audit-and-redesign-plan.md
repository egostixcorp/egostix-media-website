# Hallmark v2.0.0 Full-Repo UI Audit, Trust Analysis & Top 3 Redesign Proposals

**Target Repository:** `egostix-media-website` (`https://media.egostix.com`)  
**Scope:** Public Marketing Site (`/`, `/about`, `/approach`, `/service`, `/services/[serviceSlug]`, `/work`, `/work/[projectSlug]`, `/blog`, `/blog/[blogSlug]`, `/contact`, `/login`, `/signup`, `/not-found`) + Client/Staff/Owner Dashboard (`/dashboard/*`)  
**Audit Standard:** Hallmark Floor & Reflex Gates (`v2.0.0`) + B2B Client Trust & Responsive Craft  
**Status:** Read-Only Audit & Plan (Zero repository files modified)

---

## Goal Description

Conduct a pixel-level, component-by-component UI, typography, iconography, responsive layout, and trust audit across both the **public marketing website** and the **authenticated dashboard portal**, identify every "AI-generated" tell and trust-breaking flaw, and present the **Top 3 Hallmark Redesign Proposals** alongside a step-by-step implementation plan for user selection and approval.

---

## Part 1: Full Repository Hallmark & Trust Audit

### 1.1 Hallmark Floor Failures (Non-Waivable Violations)

| Gate | Tier | Exact Location (`file:line`) | Observed Tell / Bug | Why It Hurts Craft & Trust |
| :--- | :---: | :--- | :--- | :--- |
| **Gate 38i** | **Floor** | `src/components/sections/HeroSection.jsx:207-213` | One italic serif word (`"Media"`) inside a roman monospace H1 (`We Engineer Software & Modern Media technology`) | Classic AI mixed-typeface headline gimmick; breaks typographic authority. |
| **Gate 54** | **Floor** | `AboutSection.jsx:26`, `ApproachSection.jsx:34`, `ServiceSection.jsx:18`, `HomeWorkSection.jsx:29`, `WorkSection.jsx:225`, `FaqSection.jsx:51`, `ContactCtaSection.jsx:14`, `about/page.jsx:90`, `approach/page.jsx:104`, `service/page.jsx:61`, `contact/page.jsx:52`, `blog/page.jsx:75` | Tracked small blue uppercase mono **eyebrow** above nearly every section H2 (`About`, `Approach`, `Offerings`, `Case Studies`, `Portfolio`, `FAQ`, `Get In Touch`) | The single strongest visual fingerprint of an AI-generated marketing template. |
| **Gate 67** | **Floor** | `Footer.jsx:41, 51, 69, 87, 119`, `Sidebar.jsx:170, 188, 231, 260, 310`, `DashboardHeader.jsx:254`, `LoginForm.jsx:100, 118`, `SignupForm.jsx:112-166`, `OwnerView.jsx`, `AnalysisTab.jsx:91`, `NotFoundContent.tsx:22-39` | Tracked-caps labels (`uppercase tracking-wider` / `tracking-[0.2em]`) at `8px`–`12px` across cards, nav badges, footers, and form labels | Straining micro-caps create visual noise and "template sci-fi" energy instead of calm hierarchy. |
| **Gate 63** | **Floor** | `ApproachSection.jsx:40`, `ServiceSection.jsx:56`, `service/page.jsx:143`, `WorkSection.jsx:270`, `DashboardHeader.jsx:264`, `NotFoundContent.tsx:68` | Arrows glued to copy (`Discover -> Prototype -> Integrate -> Scale`, `Explore Specs ->`, `Scope System ->`), pulsing decorative status dots (`animate-pulse`), and bracketed strings (`[ STATUS: 404 // SIGNAL_LOST ]`) | Reads like generated developer-landing copy rather than an established engineering firm. |
| **Gate 19** | **Floor** | `SignupForm.jsx:137`, `ContactSection.jsx:186`, `servicesData.js:134, 217`, `about/page.jsx:93`, `privacy/page.jsx:84`, `Footer.jsx:114` | Stock clichés: `placeholder="e.g. Acme Corporation"`, `placeholder="e.g. Alex Morgan"`, `"seamless"` / `"seamlessly"`, `"robust"`, `"Egostix Engineering Pvt. Ltd. All rights reserved."` | Literal `"Acme"` placeholder in client signup immediately signals unfinished/generated product. |
| **Gate 47a** | **Floor** | `NotFoundContent.tsx:92-115`, `work/[projectSlug]/page.jsx` (`MockupShell`) | Hand-drawn macOS traffic-light terminal window on 404 (`EGOSTIX_AI_STATION // TELEMETRY`, `"Quantum Coordinates Not Found"`, `"Egostix Next.js Router v14"`) + code-drawn fake browser/OS mockups | Destroys credibility with serious B2B buyers if a prospect ever hits a broken link. |
| **Gate 10a & 26a** | **Floor** | `Header.jsx:96`, `HeroSection.jsx:221, 229`, `WorkSection.jsx:39, 121, 241, 253`, `ServiceSection.jsx:35`, `InteractiveInquiryButton.jsx:20`, `FaqSection.jsx:79`, `ContactSection.jsx:199`, `LoginForm.jsx:110`, `SignupForm.jsx:122` | `transition-all` used across buttons/cards; `focus:outline-none` stripped on inputs and accordion buttons without `:focus-visible` ring replacements | Violates keyboard accessibility (`:focus-visible`) and causes janky layout transitions. |
| **Gate 34 & 44d** | **Floor** | `src/app/globals.css`, `src/app/layout.tsx:147`, `src/app/(marketing)/page.tsx:85`, `Header.jsx:47`, `Footer.jsx:24` | Missing `overflow-x: clip` on `html, body`; percentage gutters (`px-2 tablet:px-[10%] laptop:px-[15%]`) with uncapped containers at `1920px` and inconsistent inner widths (`max-w-5xl`, `max-w-6xl`, `max-w-7xl`, or uncapped) | Header/Footer edges shift away from section content edges across viewports. |
| **Gate 27 & 18** | **Floor** | `globals.css:84-97`, `HeroSection.jsx:186-203`, `PartnersMarquee.tsx:28` | `@keyframes marquee` and CSS `@keyframes orbit` lack `@media (prefers-reduced-motion: reduce)` and hover/focus pause controls | Fails motion-sensitivity accessibility. |
| **Gate 7a & 48** | **Floor** | `globals.css:4-15`, `HeroSection.jsx:158-161` | Literal `#fff` / `#000` outside tokens, unused Next.js `--foreground-rgb` vars, hardcoded `rgba(29, 78, 216, ...)` in hero canvas | Un-tokenized color system; light-only marketing pages clash with dark-enabled dashboard (`ThemeProvider defaultTheme="system"`). |
| **Gate 33** | **Floor** | `HeroSection.jsx:343`, `NotFoundContent.tsx:62-63` | Decorative `<canvas>` and dot-grid/glow overlays missing `aria-hidden="true"` | Screen-reader noise. |
| **Gate 46a** | **Floor / Trust** | `ServiceCreatorTab.jsx:49`, `ServiceAutomationTab.jsx:49`, `ServiceToolsTab.jsx:63`, `OwnerView.jsx:177` (unused), `ClientView.jsx:34` (unused) | Live dashboard service tabs display hardcoded fake metrics (`Monthly Recurring Revenue (MRR): $14,250`, `Dispatches Handled Today: 142 events`, `18 Connected Nodes`) | If a real client sees fabricated USD MRR or event counts in their portal, trust collapses instantly. |

---

### 1.2 Hallmark Reflex, Finish & Code-Hygiene Findings

1. **Non-Existent Tailwind v3 Classes (Silent Broken Styles)**  
   `package.json` uses **`tailwindcss: ^3.3.0`**, yet the codebase uses nonexistent v3 utilities that silently render with zero border, zero padding, zero blur, or broken hover color:
   - `border-neutral-105` (`WorkSection.jsx:70, 152`)
   - `border-neutral-150` (`ServiceWebsitesTab.jsx:29`, `PublishCaseStudyTab.jsx:658`)
   - `border-neutral-250` (`FaqSection.jsx:74`)
   - `hover:text-blue-750` (`WorkSection.jsx:103, 206`)
   - `py-0.2` (`Sidebar.jsx:192, 310`)
   - `shadow-xs`, `shadow-2xs`, `backdrop-blur-xs` (Tailwind v4 syntax; invalid in Tailwind 3.3)
   - `hidden xs:inline` (`DashboardHeader.jsx:231-232`) — `xs` breakpoint is not declared in `tailwind.config.ts`.
   - `.redd` / `.red` leftover debug classes (`globals.css:81`, `ApproachSection.jsx:33`, `PartnersMarquee.tsx:27`).

2. **Typography & Monospace Overuse (`Reflex 1`, `Reflex 64`, `Reflex 75`)**
   - `Space_Mono` (`font-mono`) is used for almost every H1, H2, H3, navbar link, button, tab, form label, and metadata line. Hallmark **Gate 64** flags mono on prose heads/labels as "mono as costume" when the theme is not strictly terminal/code-native.
   - Sub-12px text (`text-[8px]`, `text-[9px]`, `text-[10px]`, `text-[11px]`) appears **dozens of times** on public cards and dashboard metrics (`HomeWorkSection.jsx:69, 93`, `WorkSection.jsx:47, 77`, `Sidebar.jsx:170, 188, 231`, `AnalysisTab.jsx:91`), failing **Gate 75** (`< 11px` functional / `< 12px` text).

3. **Icon Styling & Card Repetition (`Reflex 3`, `Finish F5`)**
   - **Icon inconsistency**: Marketing pages mix `lucide-react` strokes (`size-3.5`, `size-4`, `size-5`, `size-7`) inside square tinted blue icon tiles (`ApproachSection.jsx:56`), circular tinted badges (`approach/page.jsx:178`, `services/[serviceSlug]/page.tsx:251`), and floating sparkles (`<Sparkles />` in `ContactSection.jsx:78` — generic AI icon cliché).
   - **Dashboard icons**: `DashboardHeader.jsx` and `Sidebar.jsx` repeat mismatched icons per service (`Shield` used for "AI Business Websites", `TrendingUp` used for "Workflow Automation", `Zap` used on every role pill).

4. **Header, Labeling & Navigation Audit**
   - **Production Auth Lockout (`Header.jsx:31, 95, 146, 207`)**: Login, Sign Up, and Dashboard CTAs are wrapped in `isDev = process.env.NODE_ENV === "development"`. In production (`media.egostix.com`), **existing clients have zero navigation link to log into their portal**.
   - **Labeling Mismatch**: Header nav (`src/data/nav.js:3`) says `"Service"` (singular), while `Footer.jsx:54` says `"Services"` (plural), and CTA links say `"Explore offerings"` / `"Go to Service Page"`.
   - **Sidebar Typo (`Sidebar.jsx:111, 124`)**: The Settings nav item is literally labeled `"System "` (missing `"Settings"`).
   - **Double Card Header Redundancy (`DashboardClientLayout.jsx` + tabs)**: `DashboardHeader.jsx` already renders a sticky top title + category + description banner for every route, and then **every individual tab** (`AnalysisTab`, `ClientsTab`, `LeadsTab`, `PlanItTab`, `FilesTab`, `UpgradesTab`, `PublishCaseStudyTab`, `SystemSettingsTab`) renders a **second** large white context banner repeating the exact same icon, title, and description right underneath! This wastes ~160–200px of above-the-fold vertical height on laptop and mobile.

5. **Responsive Map Audit (Mobile 320–639px -> Tablet 640–1023px -> Laptop 1024–1279px -> Desktop 1280–1920px)**
   - **Breakpoint Mismatch (`tailwind.config.ts:11-15`)**: Custom breakpoints (`tablet: 640px`, `laptop: 1024px`, `desktop: 1280px`) are mixed unpredictably with Tailwind built-ins (`sm:`, `md:`, `lg:`).
   - **Double Horizontal Padding on Homepage (`page.tsx:85` + sections)**: `<main>` applies `px-2 tablet:px-[10%] laptop:px-[15%]` while every child `<section>` ALSO applies `px-6`. On a `375px` phone, content gets double-padded (`32px` per side), squeezing cards; on `1920px` desktop, `15%` gutters leave `1344px` wide for `AboutSection`/`ApproachSection`/`FaqSection` while `ServiceSection` and `HomeWorkSection` cap at `max-w-6xl` (`1152px`), making section left edges visibly misaligned!
   - **Auth Floating Back Button Overlap (`LoginForm.jsx:163`, `SignupForm.jsx:211`)**: `fixed bottom-6 left-6 z-50` floats over the bottom of the form on small screens or short viewports.
   - **Custom Cursor Accessibility & Mobile Friction (`CustomCursor.jsx:21-30`)**: Hides OS cursor globally (`cursor: none !important`) across all links/inputs on marketing pages.

6. **Lead Trust & Professionalism Gaps**
   - **Missing Real Human Proof**: `public/team/titas.png` and `public/team/arun.png` already exist in the repo, yet `/about` and `/` show **zero founder names, roles, or faces**—just anonymous `"Egostix Engineering Pvt. Ltd."` blocks.
   - **Broken / Unused Partner Asset**: `PartnersMarquee.tsx` references `/partners/anubit.webp` (file does not exist in `public/partners/`).
   - **Unused Legacy Views (~4,883 lines of dead code)**: `OwnerView.jsx`, `StaffView.jsx`, `ClientView.jsx` contain hardcoded mock metrics and duplicate tab UIs that are no longer mounted by `src/app/(dashboard)/dashboard/*`.
   - **No Dark/Light Cohesion**: RootLayout defaults `ThemeProvider` to `system`, giving Dashboard dark mode while all public marketing pages hardcode `bg-white text-slate-900`, causing stark flashes or mismatched theme expectations.

---

## Part 2: Top 3 Hallmark Redesign Proposals

Each proposal strictly satisfies the **Hallmark Floor** (0 FAILs: eliminates eyebrows, `transition-all`, italic-in-roman H1s, `Acme`/buzzword copy, sub-12px mono-costume labels, broken Tailwind classes, fake numbers, and hand-drawn 404 terminals) and is scored on the **Hallmark Scale (1–5 across P, H, E, S, R, V)**.

### Proposal A — **Cobalt Editorial Studio** *(Recommended: Best Fit for Egostix Media Identity)*
* **Hallmark Theme & Genre**: `cobalt` (`modern-minimal`, restrained posture) adapted for a productized engineering studio.
* **Hallmark Scale Projection**: **P5 · H5 · E5 · S5 · R5 · V5 (Total: 29–30/30)**
* **Visual System**:
  * **Paper & Ink**: Cool architectural near-white (`oklch(98.6% 0.005 250)`), deep slate-navy ink (`oklch(21% 0.028 262)`), crisp `1px` structural hairlines (`--color-rule`), and **one** electric cobalt signal (`oklch(52% 0.19 258)`).
  * **Typography**: **Familjen Grotesk** (600 display, `-0.028em` tracking, tabular figures) over **IBM Plex Sans** (body 16px), keeping **JetBrains Mono** strictly for real measurements, URLs, and code/API tables—never eyebrows or section labels.
  * **Hero Posture**: `Stage` hero (copy left on cols 1–5, interactive live system/ASCII field canvas & real client deliverable preview on cols 6–12, 100% above the fold at `1280×800`).
  * **Signature Moment**: Real 2–4 week sprint timeline ruler + live client deliverable inspection (real Susmita Nursery & YourMaker screenshots framed cleanly, no fake browser chrome).
  * **Dashboard Harmony**: Unifies light/dark paper steps (`--color-paper-2` / `--color-graphite`) and removes duplicate `DashboardHeader` + tab context banners, saving ~180px per screen.
* **Best For**: Winning **Global B2B startups, agencies, and high-trust Indian growth founders** who want precision, technical authority, and fast readability without dark-mode sci-fi theatrics.

---

### Proposal B — **Studio Proof Sheet** *(Best for Design-Forward Craft & Curatorial Trust)*
* **Hallmark Theme & Genre**: `studio` (`editorial`, restrained posture).
* **Hallmark Scale Projection**: **P5 · H5 · E5 · S4 · R5 · V5 (Total: 28–29/30)**
* **Visual System**:
  * **Paper & Ink**: Cool studio-white proof paper (`oklch(97.2% 0.006 215)`), subtle `24px` dot grid on hero/chrome only, blue-black ink (`oklch(16% 0.032 250)`), subtle 1px corner registration/crop marks on printed portfolio sheets, and **one** cadmium-orange action signal (`oklch(68% 0.172 50)`).
  * **Typography**: **Hedvig Letters Serif** (400 display, optical sizing) paired with **Geist** body (`16px`+, tabular numerals for pricing/timelines), zero monospace costume.
  * **Hero Posture**: `Ledge` hero — authoritative editorial statement with a real featured case study sheet anchored below the baseline, introducing real founders (`Titas` & `Arun` from `public/team/`) directly in the narrative.
  * **Signature Moment**: Portfolio work treated like museum-grade proof sheets with exact ratio redlines and real product photography rather than generic SaaS cards.
* **Best For**: Positioning Egostix Media as a **bespoke creative-engineering consultancy** (bridging brand/design + Next.js/AI software) where human craft and founder reputation close high-ticket retainers.

---

### Proposal C — **Console Precision Instrument** *(Best for Technical / Operations & Dashboard-First Cohesion)*
* **Hallmark Theme & Genre**: `console` (`modern-minimal`, restrained posture; supports `paper` light mode for marketing and `graphite` dark mode for dashboard via one unified token contract).
* **Hallmark Scale Projection**: **P4 · H5 · E5 · S5 · R4 · V5 (Total: 27–28/30)**
* **Visual System**:
  * **Paper & Ink**: Dual colourway (`console: paper` on public site -> `console: graphite` on dashboard) with 3 crisp surface lightness steps, `1px` rules, **amber** representing human operators/actions/CTAs and **cool blue** representing instruments/telemetry/SLA metrics.
  * **Typography**: **Host Grotesk** (500 display, 400 body) + **Atkinson Hyperlegible Mono** exclusively for measured readings, timestamps, SLA numbers, and invoice milestones.
  * **Hero Posture**: `Workbench` / `Settled` hero featuring a live "2–4 Week System Spec" interactive scope & SLA reading panel on the first fold.
  * **Signature Moment**: Semantic split between **Operator (Human)** and **Instrument (Automated System)** carried seamlessly from the homepage service specs straight into the client portal (`AnalysisTab`, `PlanItTab`, `LeadsTab`).
* **Best For**: Maximum **visual & semantic continuity between the public marketing site and the client portal**, appealing strongly to **operations directors, clinics, logistics SMBs, and technical CTOs**.

---

### Redesign Proposal Comparison Matrix

| Dimension | Proposal A: **Cobalt** *(Recommended)* | Proposal B: **Studio** | Proposal C: **Console** |
| :--- | :--- | :--- | :--- |
| **Brand Color Continuity** | Keeps Egostix's signature Cobalt/Royal Blue DNA (elevated to calibrated OKLCH) | Shifts primary CTA accent to Cadmium Orange | Dual semantic Amber (Human) + Cool Blue (System) |
| **Display Voice** | Familjen Grotesk (Crisp technical engineering) | Hedvig Letters Serif (Editorial craft & studio authority) | Host Grotesk (Clinical, operational clarity) |
| **Public ↔ Dashboard Cohesion** | High (Cobalt paper + Graphite code/terminal panels) | Medium (Editorial public vs. utility dashboard) | Highest (Exact shared Console `paper`/`graphite` token system) |
| **Risk / Scope of Change** | Low–Medium (preserves blue identity while stripping all AI slop) | High (re-skins brand accent & serif identity) | Medium (restructures light/dark duality across public & app) |

---

## User Review Required & Open Questions

> [!IMPORTANT]
> Before any code edits begin, please confirm your preferences on these 4 items:
> 1. **Which Redesign Proposal should we execute?** (**Proposal A: Cobalt** *(Recommended)*, **Proposal B: Studio**, or **Proposal C: Console**?)
> 2. **Hallmark Redesign Depth**: Do you want a **Full Redesign** (`full` — new hero posture, unified section rhythm, new typography/tokens, and cleaner dashboard layout while preserving all routes/logic), **Restyle** (`restyle` — keep layout grid, replace colors/type/controls/tokens), or **Polish** (`polish` — fix broken Tailwind classes, AI tells, accessibility, and hardcoded mock numbers in place)?
> 3. **Production Auth & Team Proof**:
>    - Should Login / Sign Up / Client Portal links in `Header.jsx` be visible in **production** too (instead of hidden behind `isDev`)?
>    - Should we surface real founder cards on `/about` using `/public/team/titas.png` and `/public/team/arun.png` (and please confirm full names/titles if desired)?
> 4. **Document Folder Request**: You mentioned *"tell me if you need to create any document folders. For example, you can create also a MD file on this plans folder."* Should I create a `plans/` folder in the repository root and save the approved audit & implementation plan markdown files there, or keep plans solely in the Antigravity brain directory?

---

## Part 3: Step-by-Step Execution Plan (`/plan`)

> [!NOTE]
> Zero edits have been made yet. Once you select a Proposal and Depth, execution will proceed in the following 6 sequential phases:

### Phase 1: Cleanup, Hygene & Design Tokens Foundation (`DESIGN.md` + CSS Contract)
* **Tasks**:
  1. Remove unused dead files/code: delete `.red` debug rules (`globals.css:81`), `redd` classes (`ApproachSection.jsx:33`, `PartnersMarquee.tsx:27`), 100+ lines of commented hero orbit JSX (`HeroSection.jsx:236-339`), and archive/remove unused `OwnerView.jsx`, `StaffView.jsx`, `ClientView.jsx` (~4,883 lines) after confirming zero imports.
  2. Replace all broken Tailwind v3 classes (`border-neutral-105`, `border-neutral-150`, `border-neutral-250`, `hover:text-blue-750`, `py-0.2`, `shadow-xs`, `backdrop-blur-xs`, `hidden xs:inline`) with valid Tailwind 3.3 utilities or CSS variables.
  3. Create `DESIGN.md` + `src/app/tokens.css` & `src/app/base.css` with OKLCH palette tokens, `overflow-x: clip` on `html, body`, `:focus-visible` instant rings, `prefers-reduced-motion: reduce` fallbacks, `::selection`/`caret-color`/`scrollbar-color`, and standardized font pairing in `src/app/layout.tsx`.
  4. Standardize breakpoints in `tailwind.config.ts` so `sm`/`md`/`lg`/`xl` match section/layout grids consistently from `320px` to `1920px`.

### Phase 2: Global Chrome, Accessibility & Navigation Fixes
* **Tasks**:
  1. **Header (`src/components/global/Header.jsx` & `src/data/nav.js`)**: Align container max-width (`max-w-6xl mx-auto`) with page content; unify `"Services"` label; remove `{isDev && ...}` lockout or provide a clean `"Client Portal"` link in production; fix mobile `SheetContent` alignment & focus rings.
  2. **Footer (`src/components/global/Footer.jsx`)**: Align container max-width, remove `text-[10px] tracking-[0.2em] uppercase` micro-caps and skipped `<h4>` heading levels, keep clean mast/column structure matching the chosen Hallmark proposal.
  3. **Cursor (`src/components/global/CustomCursor.jsx`)**: Remove global `cursor: none !important` override (either retire custom canvas cursor for native OS pointer reliability or restrict subtle feedback strictly to explicit interactive targets without hiding the native pointer).

### Phase 3: Public Marketing Pages & Copy-Gate Refactor
* **Tasks**:
  1. **Hero (`HeroSection.jsx`)**: Remove italic serif inside roman H1 (`Gate 38i`), remove `transition-all` (`Gate 10a`), implement the selected Proposal's Hero posture visible cleanly at `1280×800` (`Gate 44b`) and `375×812`, add `aria-hidden="true"` + reduced-motion pause to canvas.
  2. **Landing & Subpage Sections (`AboutSection`, `ApproachSection`, `ServiceSection`, `HomeWorkSection`, `WorkSection`, `FaqSection`, `ContactCtaSection`, `ContactSection`, `BlogList`)**:
     - Remove all AI **eyebrows** (`Gate 54`), bracketed `[ SYSTEM 01 ]` decorations (`Gate 66`), glued `->` link arrows (`Gate 63`), `text-[8px]`–`text-[10px]` labels (`Gate 75`), and buzzwords (`"seamless"`, `"robust"`, `"Alex Morgan"` placeholder).
     - Fix double horizontal padding (`page.tsx` vs child sections) so mobile `320px`–`639px` and desktop `1280px`–`1920px` share one unified measure.
  3. **About & Trust Proof (`src/app/(marketing)/about/page.jsx`)**: Add founder/leadership section backed by real assets (`/team/titas.png`, `/team/arun.png`) and verified corporate coordinates; fix or remove broken `PartnersMarquee.tsx` (`/partners/anubit.webp` missing).
  4. **404 & Auth (`NotFoundContent.tsx`, `LoginForm.jsx`, `SignupForm.jsx`, `Dashboard/Auth.jsx`)**: Replace `"Quantum Coordinates Not Found"` + hand-drawn macOS terminal (`Gate 47a`) + `"Acme Corporation"` placeholder (`Gate 19`) with a clean, trustworthy Egostix Media route-recovery page and accessible auth forms without overlapping fixed back buttons on mobile.

### Phase 4: Dashboard Portal Unification & Fake-Data Elimination
* **Tasks**:
  1. **Eliminate Double Header Banners**: Keep `DashboardHeader.jsx` as the single page title + description header (or remove redundant top context cards across `AnalysisTab`, `ClientsTab`, `LeadsTab`, `PlanItTab`, `FilesTab`, `UpgradesTab`, `PublishCaseStudyTab`, `SystemSettingsTab`) to reclaim ~180px above the fold on mobile & laptop.
  2. **Fix Navigation & Micro-Text**: Fix `"System "` -> `"System Settings"` in `Sidebar.jsx:111, 124`, remove `py-0.2` and `text-[9px]`/`text-[10px]` uppercase mono clutter (`Gate 67` / `Gate 75`), standardize `lucide-react` icon mapping across routes.
  3. **Remove Hardcoded Fake Telemetry (`Gate 46a`)**: Replace static fake metrics (`$14,250` in `ServiceCreatorTab.jsx:49`, `142 events` in `ServiceAutomationTab.jsx:49`, `18 Connected Nodes` in `ServiceToolsTab.jsx:63`) with real `activeClient` Supabase fields or honest `"Not configured / Connect integration"` states.

### Phase 5: Hallmark Audit & Project Verification
* **Tasks**:
  1. Run `node C:\Users\Titas\.gemini\config\skills\hallmark\scripts\sloplint.mjs` against rendered pages (`--url`) on desktop (`1440×900`, `1280×800`, `1920×1080`) and mobile (`375×812`) until **Floor = 0 FAIL**.
  2. Run `npx tsc --noEmit` and `npm run lint` to confirm zero TypeScript or ESLint errors (no `npm run build` unless explicitly requested).
  3. Update `walkthrough.md` with before/after verification evidence.

---

## Verification Plan

### Automated Checks (Post-Execution)
- `npx tsc --noEmit` — zero TypeScript errors.
- `npm run lint` — zero ESLint warnings or errors.
- `node C:\Users\Titas\.gemini\config\skills\hallmark\scripts\sloplint.mjs ... --render --url` — 0 Floor FAILs across desktop and mobile viewports.

### Manual Verification (Post-Execution)
- Visual & responsive walkthrough at `375px` (mobile), `768px` (tablet), `1280×800` (laptop fold), and `1440px` / `1920px` (desktop) across `/`, `/service`, `/work`, `/about`, `/contact`, `/login`, `/not-found`, and `/dashboard/*`.
