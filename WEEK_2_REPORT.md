# Week 2 Internship Report — “Style It with CSS”

**Intern:** Ranadeep Reddy Yasa  
**Program:** Web Development Winter Internship — Week 2  
**Project:** Interactive 3D & Full-Stack Personal Portfolio  
**GitHub Repository:** https://github.com/ranadeepyasa/Randeep-portfolio  
**Live Deployment:** https://ranadeep-portfolio.vercel.app/  
**Verification Date:** December 14, 2026  

---

## 1. Project Objective

The objective of Week 2 (**“Style It with CSS”**) is to audit, refine, and document the styling architecture, typography, hover/focus interactions, Flexbox and CSS Grid layouts, and multi-viewport responsiveness of my existing personal portfolio website without replacing its design, color identity, 3D WebGL character, AI voice introduction, or existing content. All improvements were engineered directly on top of the existing React + Vite + Tailwind CSS v3 codebase and tested across desktop, laptop, tablet, and smartphone viewports.

---

## 2. CSS Concepts Used

- **CSS Custom Properties (`:root` Design Tokens):** Centralized palette tokens (`--portfolio-bg`, `--portfolio-navy`, `--portfolio-slate`, `--portfolio-muted`), Google Font stacks (`--font-sans`, `--font-serif`, `--font-display-mono`), and cubic-bezier timing functions (`--transition-fast`, `--transition-smooth`).
- **CSS Grid & Responsive Track Sizing:** Explicit `.projects-showcase-grid` (`grid-template-columns: minmax(0, 1fr)` on mobile/tablet and `minmax(0, 7fr) minmax(0, 5fr)` on laptop/desktop) paired with Tailwind responsive grid utilities (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`, `grid-cols-1 md:grid-cols-12`).
- **Flexbox Layouts:** `.footer-bar-flex`, navigation header bar, pill filter rows, and button CTA groups with `flex-wrap`, `align-items`, `justify-between`, and `gap`.
- **Conventional CSS `@media` Queries:** Explicit breakpoints for mobile (`@media (max-width: 767px)`), tablet (`@media (min-width: 768px) and (max-width: 1023px)`), desktop/laptop (`@media (min-width: 1024px)`), footer orientation (`@media (min-width: 640px)`), and accessibility motion reduction (`@media (prefers-reduced-motion: reduce)`).
- **Pseudo-Classes & Interactive States:** `:hover`, `:focus-visible`, `:active`, and `::selection` for smooth visual elevation, button feedback, and keyboard navigation rings.
- **Backdrop Filtering & Translucent Sticky Header:** `backdrop-filter: blur(12px)` paired with high-opacity cream backdrop (`rgba(250, 247, 242, 0.97)`) to prevent scrolling text bleed-through.

---

## 3. Existing Features Preserved

- **Real-Time 3D WebGL Character ([ThreeScene.jsx](file:///C:/Users/ranad/Documents/antigravity/ranadeep%20portfolio/src/components/ThreeCanvas/ThreeScene.jsx), [Character3D.js](file:///C:/Users/ranad/Documents/antigravity/ranadeep%20portfolio/src/components/ThreeCanvas/Character3D.js)):** Natural eye blinking, mouse tracking, scroll-driven desktop transition from the right hero zone to the centered About position, and upward exit past About.
- **AI Voice Introduction ([VoiceController.jsx](file:///C:/Users/ranad/Documents/antigravity/ranadeep%20portfolio/src/components/VoiceController.jsx), `intro_voice.mp3`):** Play/pause, mute/unmute, animated audio bars, and 3D lip-sync.
- **Resume Download (`Ranadeep_Reddy_Yasa_Resume.pdf`):** Accessible from Navbar, Hero, and About sections.
- **Updated Portfolio Sections:** Hero, About (Quick Facts & Bio), Skills (5 interactive category tabs), Projects (Interactive Spotlight + 5-project selector), Experience & Education (Live client links, ML internship, Certifications, Activities & Core Strengths), Contact Form, and Footer.

---

## 4. Missing or Incomplete Requirements Identified During Inspection

Before applying Week 2 edits, inspecting the existing codebase and auditing all 5 target viewports (`1440×900`, `1366×768`, `768×1024`, `390×844`, `360×740`) revealed the following gaps:

1. **Dedicated `style.css` Stylesheet Missing:** Only `src/index.css` existed; no dedicated `src/style.css` existed with `:root` CSS variables, conventional `@media` queries, or explicit `.projects-showcase-grid` CSS Grid classes.
2. **Incomplete Google Font Mapping in Tailwind:** `index.html` loaded `Plus Jakarta Sans`, `Instrument Serif`, and `Space Grotesk`, but `tailwind.config.js` only mapped `sans` and `serif`, leaving `font-mono` unmapped to `Space Grotesk`.
3. **Invalid Tailwind v4 Utility Names in a Tailwind v3 Project:** `package.json` uses Tailwind CSS `3.4.17`, yet several components used v4-only classes (`focus:outline-hidden`, `shadow-xs`, `shadow-2xs`, `p-4.5`) that generated no CSS rules, weakening focus rings and card shadows.
4. **Tablet (`768×1024`) Missing Header Actions & Character Cropping:** In `Navbar.jsx`, desktop nav links became visible at `md` (`768px`), while the Voice and Resume actions waited for `lg` (`1024px`) and mobile drawer controls hid at `md:hidden` — leaving `768px` tablet users without header access to Voice or Resume. Additionally, the 3D character lacked right-edge framing padding at `768px` and never exited on scroll.
5. **Mobile (`390×844`, `360×740`) Header Wrapping, Header Collision & 3D Contrast Overlap:**
   - On `360×740`, the Voice button (`AI Voice Intro`) wrapped onto 3 vertical lines and collided (`0px` gap) with the 2-line wrapped brand name.
   - `ThreeScene.jsx` kept the 3D character fixed in the viewport center across all sections below `1024px`, causing dark hair/trousers to sit directly behind dark text in Hero, About, Projects, and Contact.
   - Translucent sticky header let scrolled text bleed behind navigation links on mobile.
6. **Non-Keyboard-Native Project Cards & Desktop Skill Tab Wrapping:** Project selector cards used `<div onClick>` instead of native `<button type="button">` elements, and `Skills.jsx` pushed the 5th skill pill (`Software Engineering & DSA`) onto an orphan second row on `1440×900` and `1366×768`.

---

## 5. Modifications Performed

- **Created [src/style.css](file:///C:/Users/ranad/Documents/antigravity/ranadeep%20portfolio/src/style.css) and imported it in [src/main.jsx](file:///C:/Users/ranad/Documents/antigravity/ranadeep%20portfolio/src/main.jsx):** Added `:root` design tokens, `:focus-visible` keyboard focus outlines, smooth transitions, `.site-header--scrolled` opaque backdrop, `.interactive-card` and `.project-selector-card` hover elevations, `.projects-showcase-grid` CSS Grid, `.footer-bar-flex`, and conventional `@media` queries (including `prefers-reduced-motion`).
- **Updated [tailwind.config.js](file:///C:/Users/ranad/Documents/antigravity/ranadeep%20portfolio/tailwind.config.js):** Mapped `fontFamily.mono` to `'Space Grotesk'` alongside `'Plus Jakarta Sans'` (`sans`) and `'Instrument Serif'` (`serif`).
- **Refined [Navbar.jsx](file:///C:/Users/ranad/Documents/antigravity/ranadeep%20portfolio/src/components/Navbar.jsx) & [VoiceController.jsx](file:///C:/Users/ranad/Documents/antigravity/ranadeep%20portfolio/src/components/VoiceController.jsx):** Made header actions (`Voice` + `Resume`) accessible at `md:` (`768px+`), prevented multi-line wrapping with `whitespace-nowrap` and compact `Voice` label below `xl`, and fixed mobile spacing at `360px` so Avatar, Name, Voice, and Hamburger align cleanly on a single row.
- **Updated [Hero.jsx](file:///C:/Users/ranad/Documents/antigravity/ranadeep%20portfolio/src/components/Hero.jsx) & [ThreeScene.jsx](file:///C:/Users/ranad/Documents/antigravity/ranadeep%20portfolio/src/components/ThreeCanvas/ThreeScene.jsx):** Added dedicated tablet (`md:col-span-5`) and mobile top portrait stage spacing, opaque `#FAF7F2` mobile hero card surface (`md:bg-transparent` on wider screens), balanced tablet `3D` X/scale framing (`x = 0.92`, `scale = 0.98`), and smooth upward scroll exit on `< 1024px` so lower sections have zero 3D overlap.
- **Improved [Skills.jsx](file:///C:/Users/ranad/Documents/antigravity/ranadeep%20portfolio/src/components/Skills.jsx), [Projects.jsx](file:///C:/Users/ranad/Documents/antigravity/ranadeep%20portfolio/src/components/Projects.jsx), [About.jsx](file:///C:/Users/ranad/Documents/antigravity/ranadeep%20portfolio/src/components/About.jsx), [Experience.jsx](file:///C:/Users/ranad/Documents/antigravity/ranadeep%20portfolio/src/components/Experience.jsx), [Contact.jsx](file:///C:/Users/ranad/Documents/antigravity/ranadeep%20portfolio/src/components/Contact.jsx), and [Footer.jsx](file:///C:/Users/ranad/Documents/antigravity/ranadeep%20portfolio/src/components/Footer.jsx):**
  - Placed all 5 skill category tabs on a clean full-width row (`role="tablist"` / `type="button"`).
  - Converted project selector cards to keyboard-accessible `<button type="button">` elements inside `.projects-showcase-grid`.
  - Replaced Tailwind v4-only `shadow-xs`/`shadow-2xs`/`focus:outline-hidden`/`p-4.5` with valid Tailwind v3 classes (`shadow-sm`, `focus:outline-none`, `p-4`) and added explicit `<label htmlFor>` links in Contact.

---

## 6. Actual CSS Code Snippets

### Custom Stylesheet (`src/style.css`)
```css
:root {
  --portfolio-bg: #FAF7F2;
  --portfolio-surface: #FFFFFF;
  --portfolio-surface-soft: #F5F0E8;
  --portfolio-navy: #0F172A;
  --portfolio-navy-hover: #1E293B;
  --portfolio-slate: #334155;
  --portfolio-muted: #64748B;
  --portfolio-border: #E2E8F0;
  --portfolio-accent-amber: #F59E0B;
  --portfolio-accent-emerald: #10B981;

  --font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-serif: 'Instrument Serif', Georgia, serif;
  --font-display-mono: 'Space Grotesk', ui-monospace, SFMono-Regular, monospace;

  --transition-fast: 180ms cubic-bezier(0.22, 1, 0.36, 1);
  --transition-smooth: 260ms cubic-bezier(0.22, 1, 0.36, 1);
}

a:focus-visible,
button:focus-visible,
input:focus-visible,
textarea:focus-visible,
[role="button"]:focus-visible {
  outline: 2px solid var(--portfolio-navy);
  outline-offset: 3px;
}

.interactive-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 28px -8px rgba(15, 23, 42, 0.10);
  border-color: rgba(148, 163, 184, 0.75);
}

.projects-showcase-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2rem;
  align-items: start;
}

@media (min-width: 1024px) {
  .projects-showcase-grid {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    gap: 2rem;
  }
}
```

### Base Tailwind Layer (`src/index.css`)
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  }

  body {
    background-color: #FAF7F2;
    color: #0F172A;
    margin: 0;
    padding: 0;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
}
```

---

## 7. Google Fonts Integration

Loaded in `index.html` via Google Fonts with preconnect hints:
- `https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap`

Applied across the design system:
- **Primary UI & Body (`sans`):** `Plus Jakarta Sans` (applied globally on `html` and Tailwind `font-sans`).
- **Editorial Accent Headings (`serif`):** `Instrument Serif` (italic emphasis in Hero, About, Skills, Projects, Experience, Contact headings and blockquote).
- **Technical Labels & Indices (`mono`):** `Space Grotesk` (section indices `01`–`05`, category tags, form labels, and metadata badges).

---

## 8. Colour Palette

| Token / Role | Hex Value | Usage |
| :--- | :--- | :--- |
| Cream Background | `#FAF7F2` | Main canvas & body background, WebGL scene fog/background |
| Surface White | `#FFFFFF` | Cards, navigation buttons, project detail & form containers |
| Soft Cream Surface | `#F5F0E8` | Secondary accent background token (`cream.200`) |
| Primary Charcoal Navy | `#0F172A` | Primary headings, CTA buttons, Voice pill, dark Strengths panel |
| Slate Secondary Text | `#334155` / `#475569` | Body descriptions and secondary copy (`slate-700`/`slate-600`) |
| Muted Label Slate | `#64748B` / `#94A3B8` | Section numbering and uppercase metadata |
| Emerald Status Accent | `#10B981` | Live internship status indicator & highlight checkmarks |
| Amber Accent | `#F59E0B` / `#FBBF24` | Dark panel section titles, bullet accents, and voice wave bars |

---

## 9. Flexbox & CSS Grid Implementation

- **CSS Grid (`.projects-showcase-grid` in `src/style.css` + `Projects.jsx`):** Renders a single vertical column (`minmax(0, 1fr)`) on mobile (`360×740`, `390×844`) and tablet (`768×1024`), transitioning to a 2-column side-by-side `7fr / 5fr` layout on laptop (`1366×768`) and desktop (`1440×900`).
- **Responsive Tailwind Grids:**
  - `Hero.jsx`: `grid-cols-1 md:grid-cols-12` (mobile top stage + card stack; tablet/desktop side-by-side 7/5 split).
  - `About.jsx`: `grid-cols-1 lg:grid-cols-12` (bio left, centered 3D spacer center, Quick Facts right).
  - `Skills.jsx`: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` for skill cards; `grid-cols-1 md:grid-cols-5` for the bottom category summary.
  - `Experience.jsx`: `grid-cols-1 lg:grid-cols-12` (Education & Experience left, Certifications & Core Strengths right).
  - `Contact.jsx`: `grid-cols-1 lg:grid-cols-12` (contact info left, message form right).
- **Flexbox:**
  - `.footer-bar-flex` in `src/style.css`: stacks vertically on `< 640px` mobile and switches to horizontal `space-between` row on `>= 640px`.
  - Header navbar (`flex items-center justify-between`), category tab list (`flex flex-wrap`), and CTA button containers (`flex flex-wrap gap-3`).

---

## 10. Media Queries Implemented (`src/style.css`)

- `@media (max-width: 767px)`: Applies translucent cream sticky header background (`rgba(250, 247, 242, 0.94)`), compact `4.5rem` vertical section padding, and tightened `1.5rem` project grid gap for `360×740` and `390×844` phones.
- `@media (min-width: 640px)`: Switches `.footer-bar-flex` from column to horizontal row.
- `@media (min-width: 768px) and (max-width: 1023px)`: Tunes tablet section padding (`5.5rem`) and vertical single-column project showcase flow for `768×1024`.
- `@media (min-width: 1024px)`: Activates side-by-side CSS Grid (`minmax(0, 7fr) minmax(0, 5fr)`) on laptop (`1366×768`) and desktop (`1440×900`).
- `@media (prefers-reduced-motion: reduce)`: Disables unnecessary transitions and animations for users who prefer reduced motion.

---

## 11. Mobile & Cross-Viewport Testing Results

All 5 required viewports were tested in a real browser against `http://localhost:3000/` with **0 console errors**, **0 failed network requests**, and **0px horizontal overflow** across every screen size:

| Screen Size | Dimensions | Horizontal Overflow | Console Errors | Key Findings & Verified Outcome | Screenshot Evidence |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Desktop** | `1440 × 900` | None (`1432px <= 1440px`) | `0` | Single-row header, 3D character framed right of hero copy, all 5 skill pills on 1 row, Projects side-by-side (`690.7px` / `493.3px`), clean Contact & Footer | [desktop_1440x900_hero.png](docs/week-2/screenshots/desktop_1440x900_hero.png), [desktop_1440x900_projects.png](docs/week-2/screenshots/desktop_1440x900_projects.png) |
| **Laptop** | `1366 × 768` | None (`1358.4px <= 1366px`) | `0` | Entire Hero fits cleanly above the fold (`y=261.6` to `644px`), all 5 skill tabs fit on 1 row, Projects side-by-side | [laptop_1366x768_skills.png](docs/week-2/screenshots/laptop_1366x768_skills.png) |
| **Tablet** | `768 × 1024` | None (`760px <= 768px`) | `0` | Header shows Brand + 5 links + Voice + Resume on 1 row; 3D character fits cleanly in right column (`x=0.92`, `scale=0.98`) without shoulder clipping; exits smoothly on scroll | [tablet_768x1024_hero.png](docs/week-2/screenshots/tablet_768x1024_hero.png) |
| **iPhone 12 Pro** | `390 × 844` | None (`382.4px <= 390px`) | `0` | Single-row header (`Voice` toggle verified live), opaque `#FAF7F2` hero card below 3D portrait stage with zero text overlap, vertical project cards, tab/project click checks pass | [mobile_390x844_hero.png](docs/week-2/screenshots/mobile_390x844_hero.png), [mobile_390x844_projects.png](docs/week-2/screenshots/mobile_390x844_projects.png) |
| **Samsung Galaxy S8+** | `360 × 740` | None (`352px <= 360px`) | `0` | Single-row header with clean gap (`8px`/`6px`), drawer open/close verified, opaque `#FAF7F2` hero card, clean URL wrapping in Experience cards | [mobile_360x740_hero.png](docs/week-2/screenshots/mobile_360x740_hero.png) |

---

## 12. Learning Outcomes

- Identified subtle utility mismatches between Tailwind v3 and v4 syntax (`shadow-xs`, `outline-hidden`, and custom opacity modifiers like `/92` silently dropping in Tailwind CSS v3.4) and resolved them cleanly.
- Learned how combining a structured external CSS stylesheet (`src/style.css` with `:root` variables, CSS Grid, and conventional `@media` breakpoints) with Tailwind utility classes keeps layout control modular without duplicate rules.
- Discovered how fixed full-viewport WebGL canvases interact with narrow viewports (`360px`–`768px`) and implemented responsive 3D staging, scroll-exit choreography, and opaque card backgrounds to guarantee WCAG-friendly readability across devices.

---

## 13. Conclusion

The Week 2 **“Style It with CSS”** objectives have been fully implemented, visually verified across all 5 required resolutions (`1440×900`, `1366×768`, `768×1024`, `390×844`, and `360×740`), and documented with real browser screenshots and passing production builds while preserving every existing portfolio feature.

---

## 14. Internship Portal Submission Description

During Week 2 (“Style It with CSS”) of my Web Development Winter Internship, I audited and enhanced my existing React, Tailwind CSS, and Three.js personal portfolio website while strictly preserving its visual identity, warm cream and charcoal-navy color palette, 3D WebGL character, AI voice introduction, and interactive project showcase. I created a dedicated external stylesheet (`src/style.css`) integrated alongside Tailwind CSS v3, defining `:root` CSS custom properties, global keyboard-accessible `:focus-visible` outlines, smooth hover transitions, an opaque scrolled navigation backdrop, a responsive CSS Grid container (`.projects-showcase-grid`) paired with Flexbox layout rules (`.footer-bar-flex`), and explicit `@media` queries for mobile, tablet, desktop, and reduced-motion preferences. I also completed the Google Fonts integration in `tailwind.config.js` by mapping `Space Grotesk` alongside `Plus Jakarta Sans` and `Instrument Serif`, and replaced unsupported Tailwind v4 utility names (`outline-hidden`, `shadow-xs`, `bg-[#FAF7F2]/92`) with valid Tailwind v3 styles. Browser testing across all five target viewports (`1440×900`, `1366×768`, `768×1024`, `390×844`, and `360×740`) uncovered and guided fixes for tablet header action visibility, narrow-mobile header spacing (`360px`), skill category pill alignment, and 3D character overlap over mobile/tablet text. After applying responsive 3D staging, scroll-exit choreography, opaque mobile hero surfaces, and native `<button>` accessibility for project cards, re-testing confirmed zero console errors, zero horizontal overflow, clean desktop side-by-side vs. mobile vertical project stacking, working AI voice playback, and a passing Vite production build.
