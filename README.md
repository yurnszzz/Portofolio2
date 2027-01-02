<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/readme-hero-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="./docs/readme-hero-light.svg">
  <img alt="Hasan SR — Interactive Portfolio Hero" src="./docs/readme-hero-dark.svg" width="100%">
</picture>

<br/>

[![Live Site](https://img.shields.io/badge/LIVE_PORTFOLIO-PORTOFOLIO--HASANSR.DEV-0F172A?style=for-the-badge&logo=githubpages&logoColor=white)](https://portofolio-hasansr.dev/)
[![Vite](https://img.shields.io/badge/VITE-8.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Three.js](https://img.shields.io/badge/THREE.JS-0.172-111827?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![Oxlint](https://img.shields.io/badge/OXLINT-0_ERRORS-10B981?style=for-the-badge&logo=checkmarx&logoColor=white)](https://oxc.rs/)
[![Architecture](https://img.shields.io/badge/VANILLA_MPA-60FPS-1E3A6E?style=for-the-badge)](#project-architecture)

<p>
  <strong>Information Systems student at UPN Veteran Jakarta (GPA 3.93 / 4.00)</strong><br/>
  Focused on <b>IT Audit &amp; Technology Risk</b> · <b>Exploratory Data Science</b> · <b>Academic Publications</b> · <b>Web Development</b>
</p>

[The Four Doors](#the-four-architectural-doors) ·
[Interactive Systems](#interactive-systems--motion-engineering) ·
[Architecture](#project-architecture) ·
[Quick Start](#quick-start) ·
[Connect](#connect)

</div>

---

## Overview

**`Hasan SR` (`Portofolio2`)** is a zero-framework Multi-Page Application (MPA) engineered for tactile 60fps interactions, physical motion feel, and instant page transitions. Served directly from the repository root on **GitHub Pages** (`https://portofolio-hasansr.dev/`) and compatible with **Vercel** MPA builds, each room is its own lightweight HTML entry point pre-fetched smoothly inside an interactive walk-through doorway stage.

---

## The Four Architectural Doors

<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/readme-doors-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="./docs/readme-doors-light.svg">
  <img alt="The Four Architectural Doors — Interactive Rooms" src="./docs/readme-doors-dark.svg" width="100%">
</picture>
</div>

<br/>

| Door | Route | Works | Domain Focus &amp; Highlighted Deliverables |
| :---: | :--- | :---: | :--- |
| **01** | `/it-audit` | **7** | **IT Audit &amp; IT Risk** — ITGC, EUC &amp; BCM internship (Telkom Indonesia), ITIL 4 SLA/OLA/UC (LeADS UPNVJ), NIST CSF 2.0, COBIT 2019, OCTAVE Allegro, Indeks KAMI 4.1, and WebQual 4.0 |
| **02** | `/data-science` | **6** | **Exploratory Data Science** — Data cleansing, regression &amp; classification rigor (Random Forest, KNN, clinical ML), RAG onboarding agent, and Langflow + Gemini sentiment pipelines |
| **03** | `/publication` | **4** | **Academic Publications** — Peer-reviewed articles across **JSIA UPNVJ**, **SEINASI-KESI 2025** *(distinct paper)*, **JSIMTEK**, and **Kohesi** |
| **04** | `/web-dev` | **5** | **Web Development** — Full-stack &amp; interactive web builds (*Mutabaah Yaumiyah*, *Rasa Jawara*, *Ngabers Al-Qur'an*, *Temu.in*, *Plantagochi*) |

---

## Interactive Systems & Motion Engineering

| System | Implementation | Experience |
| :--- | :--- | :--- |
| **Interactive Sky &amp; Galaxy Canvas** | `vendor/sky-bg.mjs` | Deep-galaxy twinkling starfield, crescent ringed planet, hover constellations &amp; click meteors in **Dark Mode**; daylight sky with a **click-and-hold draggable sun**, golden warmth shift, clouds &amp; soaring birds in **Light Mode** |
| **Verlet Pull-Cord Theme Toggle** | `index.html` | Physics-simulated hanging pull-cord on the top-right edge that swings naturally and flips between daylight &amp; galaxy themes (synced live into embedded door iframes) |
| **Liquid-Reveal Editorial Portrait** | HTML5 Canvas | Crisp monochrome hero portrait that blooms into rich tailored **Oxford Navy** on hover using shared-alpha `liquidReveal` masking |
| **3D WebGL Holographic Ability Card** | `/ability-card` (`Three.js 0.172`) | Extruded metallic frame, depth portal, bloom post-processing, free drag-rotation, and double-click flip (`F` key fullscreen) |
| **Spring-Hinged Door Walk-Through** | `index.html` | Hover cracks doors open on damped springs; click zooms smoothly through the doorway into pre-fetched room iframes with zero page flash |
| **Sticky Card-Stacking Deck** | `stackFx()` + `position: sticky` | Inside every door room, opaque elevated project cards pin in stair-step order while scaling down and dimming subtly as the next card glides overhead |
| **Liquid-Glass Pill Navbar &amp; Story** | Desktop `>= 1200px` + `Lenis` | Floating frosted pill navbar with live `Asia/Jakarta` clock, 12-chapter chronological Clock-Tunnel story timeline (`2026` → `2023`), and a 5-step interactive inquiry modal |

---

## Project Architecture

```text
Portofolio2/
├── index.html                  # Home stage (loader, pull cord, sky, hero, doors, 12-ch story, contact)
├── 404.html                    # Branded GitHub Pages fallback & case-insensitive route redirect
├── CNAME                       # Custom domain (portofolio-hasansr.dev)
├── .nojekyll                   # Bypass Jekyll so static assets serve directly
├── home/ work/ my-story/       # Static refresh-safe entry points for clean section URLs
├── ability-card/
│   ├── index.html              # Three.js WebGL 3D Holographic Ability Card shell
│   └── assets/                 # 13 WebGL shader/card textures (.webp)
├── it-audit/
│   └── index.html              # IT Audit / IT Risk showcase (7 works, sticky stacking deck)
├── data-science/
│   └── index.html              # Exploratory Data Science showcase (6 works)
├── publication/
│   └── index.html              # Academic Publications showcase (4 works)
├── web-dev/
│   └── index.html              # Web Development showcase (5 works)
├── legal/
│   └── index.html              # Privacy & credits
├── vendor/
│   ├── ability-card.min.mjs    # Pre-bundled Three.js ability card module for raw GitHub Pages
│   ├── lenis.min.mjs           # Bundled Lenis smooth scroll module
│   └── sky-bg.mjs              # Interactive galaxy (dark) & draggable-sun sky (light) canvas
├── assets/
│   ├── hero-portrait.png       # Social preview portrait (og:image)
│   ├── projects/               # 18 project showcase images
│   └── publications/           # 4 publication cover images
├── card/                       # 6 fallback card textures (.webp)
├── fonts/                      # Onest & EB Garamond web fonts (.woff2)
├── favicon.svg                 # Site favicon
├── docs/
│   ├── readme-hero-dark.svg    # Animated galaxy hero SVG (GitHub dark mode)
│   ├── readme-hero-light.svg   # Animated daylight hero SVG (GitHub light mode)
│   ├── readme-doors-dark.svg   # Animated 4-door showcase SVG (GitHub dark mode)
│   └── readme-doors-light.svg  # Animated 4-door showcase SVG (GitHub light mode)
├── vite.config.js              # Vite MPA configuration, publicDir: false & static copy hook
├── vercel.json                 # Explicit Vercel MPA rewrites (slash & non-slash)
├── .oxlintrc.json              # Oxlint configuration
└── package.json                # Scripts & lean dependencies (three, vite, oxlint)
```

---

## Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/yurnszzz/Portofolio2.git
cd Portofolio2

# 2. Install dependencies
npm install

# 3. Start local dev server (supports /home, /work, /my-story & all 6 subpages)
npm run dev

# 4. Run static checks
npm run lint

# 5. Build for production into dist/
npm run build

# 6. Preview production build locally
npm run preview
```

---

## Connect

<div align="center">

[![Email](https://img.shields.io/badge/Email-hasanshofiyyur%40gmail.com-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:hasanshofiyyur@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Hasan%20Shofiyyur%20Rahman-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/hasan-shofiyyur-rahman-b03340320/)
[![GitHub](https://img.shields.io/badge/GitHub-%40yurnszzz-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/yurnszzz)
[![Google Scholar](https://img.shields.io/badge/Google%20Scholar-Hasan%20SR-4285F4?style=flat-square&logo=googlescholar&logoColor=white)](https://scholar.google.com/citations?user=eWdyj7kAAAAJ&hl=id)
[![Kaggle](https://img.shields.io/badge/Kaggle-%40hasansr-20BEFF?style=flat-square&logo=kaggle&logoColor=white)](https://www.kaggle.com/hasansr)

<br/>

<sub>Crafted with precision by <strong>Hasan Shofiyyur Rahman</strong> · South Tangerang, Indonesia</sub>

</div>
