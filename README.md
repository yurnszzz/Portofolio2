<div align="center">

<!-- Header Banner -->
<img src="https://capsule-render.vercel.app/api?type=slice&color=gradient&customColorList=3,12,24,35,48&height=240&section=header&text=✨%20Hasan%20Shofiyyur%20Rahman&fontSize=52&fontAlignY=40&desc=Interactive%203D%20Portfolio%20%7C%20IT%20Audit%20%26%20Data%20Science&descSize=20&descAlignY=62&animation=glowing&fontColor=ffffff" width="100%"/>

<br/>

<!-- Tech Badges -->
[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Three.js](https://img.shields.io/badge/Three.js-R173-black?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-0EA5E9?style=for-the-badge)](LICENSE)

<br/>

<!-- Dynamic Typing SVG Banner -->
<img src="https://readme-typing-svg.herokuapp.com?font=Space+Grotesk&weight=600&size=20&duration=2500&pause=1000&color=38BDF8&center=true&vCenter=true&multiline=true&repeat=true&width=650&height=75&lines=IT+Audit+%26+Governance+Specialist+%F0%9F%9D%A1%EF%B8%8F;Data+Science+%26+Machine+Learning+Explorer+%F0%9F%93%88;Building+Interactive+3D+Web+Experiences+%F0%9F%8C%8C" alt="Typing Banner" />

</div>

---

## 📌 Project Overview

**Hasan Shofiyyur Rahman Interactive Portfolio** is a state-of-the-art web application built with **React 19**, **Three.js / React Three Fiber**, and **Tailwind CSS v4**. 

Designed around a **Cosmic Blue & Glassmorphism** aesthetic, the portfolio showcases professional expertise in **IT Audit & Governance** (COBIT 2019, NIST CSF 2.0, ITIL, OCTAVE Allegro) and **Data Science & Machine Learning**, featuring interactive 3D physics components, custom WebGL backgrounds, and an intuitive responsive mobile navigation system.

🔗 **Live Repository**: [https://github.com/yurnszzz/Portofolio](https://github.com/yurnszzz/Portofolio)

---

## ✨ Key Features & Highlights

```
┌─────────────────────────────────────────────────────────────────────────┐
│                          PORTFOLIO ARCHITECTURE                         │
├─────────────────┬───────────────────┬──────────────────┬────────────────┤
│ 🪪 3D Lanyard   │ 🎡 OptionWheel    │ 🌌 WebGL Waves   │ 📱 Mobile Nav  │
│ Physics ID Card │ Interactive TOC   │ Interactive BG   │ Liquid Glass   │
└─────────────────┴───────────────────┴──────────────────┴────────────────┘
```

- 🪪 **Interactive 3D Lanyard ID Card**: Real-time 3D simulation powered by Three.js & Rapier physics. Users can drag, swing, and inspect the ID card freely.
- ⚙️ **OptionWheel Table of Contents**: Custom 3D interactive wheel selector for seamless section previewing and click-to-jump navigation.
- 🌌 **Unified FloatingLines Background**: Full-page interactive WebGL canvas featuring reactive wave curvature, mouse parallax physics, and mix-blend light gradients.
- 🎴 **Glassmorphism Profile Card**: Interactive profile card equipped with 3D tilt physics, dynamic sunpillar highlights, and subtle background glow effects.
- 🎠 **Circular 3D Gallery**: Interactive rotating 3D carousel showcasing featured projects in Data Science and IT Security Assessments.
- 📱 **Liquid Glass Mobile Navigation**: Intelligent responsive layout that automatically transitions into a sleek, backdrop-blurred bottom navigation bar on mobile devices.

---

## 🛠️ Technology Stack

| Category | Technology | Purpose / Details |
| :--- | :--- | :--- |
| **Core Framework** | React 19 + Vite 6 | Lightning-fast HMR & modern component architecture |
| **3D & Graphics** | Three.js + React Three Fiber | Real-time 3D physics rendering and WebGL shaders |
| **Physics Engine** | `@react-three/rapier` | Rigid body & joint physics simulation for 3D Lanyard |
| **Styling & Theme** | Tailwind CSS v4 + Vanilla CSS | Custom design tokens, glassmorphism filters, animations |
| **Animations** | Lucide React + Motion utilities | Smooth transitions, text typing effects, and tilt engine |

---

## 📁 Repository Structure

```
Portofolio/
├── public/
│   ├── card.glb                 # 3D Mesh asset for Lanyard strap & badge
│   ├── card_front.svg           # Front graphics for 3D ID badge
│   ├── card_back.svg            # Back graphics for 3D ID badge
│   ├── Photo_Profile.png        # Profile card avatar image
│   └── iconpattern.png          # Custom watermark background pattern
├── src/
│   ├── assets/                  # Static design media assets
│   ├── components/              # Interactive UI components
│   │   ├── BlurText.jsx         # Text blur-in entrance animation
│   │   ├── CircularGallery.jsx  # 3D interactive circular project carousel
│   │   ├── FloatingLines.jsx    # Canvas WebGL background waves
│   │   ├── Lanyard.jsx          # 3D Three.js physics lanyard card
│   │   ├── LogoLoop.jsx         # Infinite sliding logo carousel for skills
│   │   ├── OptionWheel.jsx      # Interactive 3D navigation wheel
│   │   ├── ProfileCard.jsx      # Tilt-physics profile card
│   │   └── TextType.jsx         # Typewriter effect header text
│   ├── sections/                # Page sections
│   │   ├── NavSection.jsx       # Section 2: Interactive Table of Contents
│   │   ├── AboutSection.jsx     # Section 3: Biodata & Focus areas
│   │   ├── SkillsSection.jsx    # Section 4: Skills & Frameworks
│   │   ├── ProjectsSection.jsx  # Section 5: Featured Projects
│   │   └── ContactSection.jsx   # Section 6: Liquid Glass Contact Footer
│   ├── App.jsx                  # Main page layout & MobileNav component
│   └── index.css                # Global design system, glassmorphism & responsive CSS
├── package.json                 # Project dependencies and scripts
└── vite.config.js               # Vite environment configuration
```

---

## 🚀 Getting Started

Follow these steps to run the portfolio locally on your machine:

### Prerequisites

- **Node.js**: `v18.0.0` or higher
- **npm**: `v9.0.0` or higher

### Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/yurnszzz/Portofolio.git
   cd Portofolio
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Launch Development Server**
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:5173` to view the application.

4. **Build for Production**
   ```bash
   npm run build
   ```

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

<sub>© 2026 Hasan Shofiyyur Rahman. Designed & Developed with React & WebGL.</sub>

</div>
