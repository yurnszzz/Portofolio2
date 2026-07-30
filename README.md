<div align="center">

<!-- Header Banner -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0B0F19,50:0EA5E9,100:38BDF8&height=220&section=header&text=✨%20Hasan%20Shofiyyur%20Rahman&fontSize=48&fontAlignY=36&desc=Interactive%203D%20Portfolio%20•%20IT%20Audit%20%26%20Data%20Science&descSize=18&descAlignY=58&animation=fadeIn&fontColor=F8FAFC" width="100%"/>

<br/>

<!-- Tech Badges -->
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Three.js](https://img.shields.io/badge/Three.js-0.172-black?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)

<br/>

<!-- Dynamic Typing SVG -->
<a href="https://github.com/yurnszzz/Portofolio">
  <img src="https://readme-typing-svg.demolab.com?font=Geist&weight=500&size=20&duration=2800&pause=1200&color=38BDF8&center=true&vCenter=true&multiline=true&repeat=true&width=620&height=100&lines=IT+Audit+%26+Governance+Specialist+%F0%9F%9B%A1%EF%B8%8F;Data+Science+%26+Machine+Learning+Explorer+%F0%9F%93%88;Building+Interactive+3D+Web+Experiences+%F0%9F%8C%8C" alt="Typing SVG" />
</a>

</div>

---

## 📌 Project Overview

**Hasan Shofiyyur Rahman Interactive Portfolio** is a modern web application built with **React 19**, **Three.js / React Three Fiber**, and **Tailwind CSS v4**.

Designed with a **Cosmic Blue & Glassmorphism** aesthetic, the portfolio showcases professional expertise in **IT Audit & Governance** (COBIT 2019, NIST CSF 2.0, ITIL 4, OCTAVE Allegro) and **Data Science & Machine Learning**, featuring interactive 3D physics, custom WebGL backgrounds, and responsive mobile navigation.

🔗 **Repository**: [github.com/yurnszzz/Portofolio](https://github.com/yurnszzz/Portofolio)

---

## ✨ Key Features & Highlights

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        PORTFOLIO ARCHITECTURE                          │
├─────────────────┬───────────────────┬──────────────────┬───────────────┤
│ 🪪 3D Lanyard   │ 🎴 CardSwap       │ 🌌 WebGL Lines   │ 📱 Dock Nav   │
│ Physics ID Card │ Auto-Flip Gallery │ Interactive BG   │ Glassmorphism │
├─────────────────┼───────────────────┼──────────────────┼───────────────┤
│ 🃏 ProfileCard  │ 📄 CV Preview     │ 🔤 BlurText      │ ⌨️ TextType   │
│ 3D Tilt + Glow  │ Modal + Download  │ Reveal Animation │ Typewriter FX │
└─────────────────┴───────────────────┴──────────────────┴───────────────┘
```

- 🪪 **Interactive 3D Lanyard ID Card** — Real-time physics simulation powered by Three.js & Rapier. Drag, swing, and inspect the ID card freely.
- 🎴 **CardSwap Project Gallery** — Auto-rotating card stack showcasing 12 projects (IT Audit & Data Science) with glassmorphism detail modals.
- 🌌 **FloatingLines WebGL Background** — Full-page interactive canvas with reactive wave curves, mouse parallax, and auto-pause on tab switch.
- 🃏 **Glassmorphism ProfileCard** — 3D tilt physics with dynamic glow, sunpillar highlights, and GPU-optimized blur compositing.
- 📄 **CV Preview Modal** — Inline Google Drive PDF viewer with download and fullscreen actions.
- 🔄 **LogoLoop Skills Carousel** — Infinite scrolling logo marquee showcasing technical skill icons.
- 📱 **Floating Dock Navigation** — macOS-style dock with magnification spring physics, auto-hides when modals are open.

---

## 🛠️ Technology Stack

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Core Framework** | React 19 + Vite 8 | Modern component architecture with instant HMR |
| **3D & Graphics** | Three.js + React Three Fiber | Real-time 3D rendering and WebGL shaders |
| **Physics Engine** | `@react-three/rapier` | Rigid body & joint simulation for Lanyard |
| **WebGL Lines** | `meshline` | Custom floating lines background animation |
| **Styling** | Tailwind CSS v4 + Vanilla CSS | Design tokens, glassmorphism filters, responsive |
| **Animations** | Framer Motion + GSAP | Spring physics (Dock), typewriter effect (TextType) |
| **Icons** | `react-icons` | SI, FA, Go, VSC icon sets for skills section |
| **Typography** | Geist Variable + JetBrains Mono | Modern sans-serif + monospace code font |
| **Deployment** | Vercel | Automatic builds from GitHub |

---

## 📁 Project Structure

```
Portofolio/
├── public/
│   ├── card.glb                          # 3D mesh for Lanyard badge
│   ├── card_front.svg                    # Front face graphic (1.8 MB)
│   ├── card_back.svg                     # Back face graphic
│   ├── lanyard_band.svg                  # Lanyard strap texture
│   ├── Photo_Profile.png                 # ProfileCard avatar
│   ├── iconpattern.png                   # Watermark background pattern
│   ├── vite.svg                          # Favicon
│   └── assets/
│       ├── projects/                     # 12 project cover images
│       │   ├── leads-itil4.jpg
│       │   ├── rs-radjak-nist-tiers.jpg
│       │   ├── cobit-governance.jpg
│       │   ├── ...
│       │   └── fragrance-matchmaker.png
│       └── publications/                 # 4 publication cover images
│           ├── pub-jsia.png
│           ├── pub-seinasi.jpg
│           ├── pub-jsimtek.png
│           └── pub-kohesi.png
├── src/
│   ├── components/
│   │   ├── BlurText.jsx                  # Text blur-in reveal animation
│   │   ├── CardDetailModal.jsx + .css    # Project/Publication detail popup
│   │   ├── CardSwap.jsx + .css           # Auto-rotating card stack gallery
│   │   ├── CvPreviewModal.jsx + .css     # CV preview with Google Drive embed
│   │   ├── Dock.jsx + .css               # Floating dock navigation bar
│   │   ├── FloatingLines.jsx + .css      # Canvas WebGL background waves
│   │   ├── Lanyard.jsx + .css            # 3D Three.js physics lanyard card
│   │   ├── LogoLoop.jsx + .css           # Infinite sliding skill logo carousel
│   │   ├── ProfileCard.jsx + .css        # 3D tilt-physics profile card
│   │   └── TextType.jsx + .css           # GSAP typewriter effect text
│   ├── sections/
│   │   ├── AboutSection.jsx              # Biodata & focus areas
│   │   ├── ExperienceSection.jsx         # Git-log style work timeline
│   │   ├── SkillsSection.jsx             # Skills, certifications & CV download
│   │   ├── ProjectsSection.jsx           # Featured projects (CardSwap gallery)
│   │   ├── PublicationsSection.jsx        # Research publications (CardSwap)
│   │   └── ContactSection.jsx            # Contact grid footer
│   ├── utils/
│   │   └── data.js                       # All content data (24 KB)
│   ├── App.jsx                           # Main layout & state management
│   ├── index.css                         # Global design system (33 KB)
│   └── main.jsx                          # React entry point
├── .gitignore
├── components.json                       # shadcn/ui configuration
├── index.html                            # HTML entry with SEO meta tags
├── package.json
├── vercel.json                           # SPA rewrite rules
└── vite.config.js                        # Vite + Tailwind plugin config
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** `v18.0.0` or higher
- **npm** `v9.0.0` or higher

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/yurnszzz/Portofolio.git
cd Portofolio

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
# → Open http://localhost:5173

# 4. Build for production
npm run build

# 5. Preview production build
npm run preview
```

### Available Scripts

| Script | Command | Description |
| :--- | :--- | :--- |
| `dev` | `npm run dev` | Start Vite dev server with HMR |
| `build` | `npm run build` | Production build to `dist/` |
| `preview` | `npm run preview` | Preview production build locally |
| `lint` | `npm run lint` | Run oxlint static analysis |

---

## 📬 Contact & Connect

<div align="center">

| Platform | Link |
| :--- | :--- |
| **Email** | [hasanshofiyyur@gmail.com](mailto:hasanshofiyyur@gmail.com) |
| **LinkedIn** | [Hasan Shofiyyur Rahman](https://www.linkedin.com/in/hasan-shofiyyur-rahman-b03340320/) |
| **GitHub** | [@yurnszzz](https://github.com/yurnszzz) |
| **Google Scholar** | [Hasan Shofiyyur Rahman](https://scholar.google.com/citations?user=eWdyj7kAAAAJ&hl=id) |
| **Kaggle** | [@hasansr](https://www.kaggle.com/hasansr) |

<br/>

<sub>© 2026 Hasan Shofiyyur Rahman — Built with React, Three.js & WebGL</sub>

</div>

<!-- Footer Wave -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0B0F19,50:0EA5E9,100:38BDF8&height=120&section=footer" width="100%"/>
