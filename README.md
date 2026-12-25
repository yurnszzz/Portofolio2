# Hasan SR — Interactive Portfolio (`Portofolio2`)

Personal interactive portfolio website of **Hasan Shofiyyur Rahman** — Information Systems student at UPN Veteran Jakarta focusing on **IT Audit & Technology Risk**, **Exploratory Data Science**, **Academic Publications**, and **Web Development**.

- **Repository**: [github.com/yurnszzz/Portofolio2](https://github.com/yurnszzz/Portofolio2)
- **Tab Title**: `Hasan SR`

## Highlights

- **Hero & Editorial Stage** — 3D desk-stand Flip Calendar, Verlet-physics Pull-Cord theme toggle (Light / Charcoal Dark), and B&W-to-color liquid hover portrait reveal.
- **3D WebGL Ability Card (`/ability-card/`)** — Interactive Three.js holographic card with extruded gold frame, depth portal, bloom post-processing, free drag-rotation, and double-click flip (`F` key shortcut).
- **4 Architectural Doors** — Walk-through transition into 3D interactive monitor showcases:
  - `/it-audit/` — IT Audit & IT Risk (7 works)
  - `/data-science/` — Exploratory Data Science (6 works)
  - `/publication/` — Academic Publications (4 works, keeping JSIA UPNVJ and SEINASI-KESI 2025 distinct)
  - `/web-dev/` — Web Development (5 works)
- **My Story Clock-Tunnel & Contact Flow** — 8-chapter scroll-driven timeline with rolling year odometer and a 5-step interactive project/opportunity inquiry modal.

## Tech Stack

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Architecture** | HTML5, CSS3, Vanilla ES Modules (MPA) | Multi-page static site with custom transitions |
| **Bundler** | Vite 8 | Dev server, route middleware, and production build |
| **3D & WebGL** | Three.js `0.172` | Interactive 3D Ability Card & post-processing |
| **Smooth Scroll** | Lenis (`vendor/lenis.min.mjs`) | Smooth scroll experience on the home stage |
| **Linting** | Oxlint | Fast static code checks |
| **Deployment** | Vercel | Clean route rewrites via `vercel.json` |

## Project Structure

```text
Portofolio2/
├── index.html                  # Home stage (loader, pull cord, hero, doors, story, contact)
├── ability-card/
│   └── index.html              # Three.js WebGL 3D Ability Card
├── it-audit/
│   └── index.html              # IT Audit / IT Risk showcase (7 works)
├── data-science/
│   └── index.html              # Data Science showcase (6 works)
├── publication/
│   └── index.html              # Academic Publications showcase (4 works)
├── web-dev/
│   └── index.html              # Web Development showcase (5 works)
├── legal/
│   └── index.html              # Privacy & credits
├── vendor/
│   ├── lenis.min.mjs           # Bundled Lenis smooth scroll module
│   └── sky-bg.mjs              # Interactive galaxy (dark) & draggable-sun sky (light) canvas
├── public/
│   ├── favicon.svg
│   ├── ability-card/assets/    # 13 WebGL shader/card textures (.webp)
│   ├── card/                   # 6 fallback card textures (.webp)
│   ├── fonts/                  # Onest & EB Garamond web fonts (.woff2)
│   └── assets/
│       ├── hero-portrait.png   # Social preview portrait (og:image)
│       ├── projects/           # 18 project showcase images
│       └── publications/       # 4 publication cover images
├── vite.config.js              # Vite MPA configuration & route middleware
├── vercel.json                 # Vercel rewrite rules (/home, /work, /my-story)
├── .oxlintrc.json              # Oxlint configuration
└── package.json                # Scripts & lean dependencies
```

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/yurnszzz/Portofolio2.git
cd Portofolio2

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Run linter
npm run lint

# 5. Build for production
npm run build

# 6. Preview production build
npm run preview
```

## Contact & Connect

- **Email**: [hasanshofiyyur@gmail.com](mailto:hasanshofiyyur@gmail.com)
- **LinkedIn**: [Hasan Shofiyyur Rahman](https://www.linkedin.com/in/hasan-shofiyyur-rahman-b03340320/)
- **GitHub**: [@yurnszzz](https://github.com/yurnszzz)
- **Google Scholar**: [Hasan Shofiyyur Rahman](https://scholar.google.com/citations?user=eWdyj7kAAAAJ&hl=id)
- **Kaggle**: [@hasansr](https://www.kaggle.com/hasansr)
