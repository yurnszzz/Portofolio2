# gemini.md — Hasan Shofiyyur Rahman Portfolio

> Important Note: This file serves as the strict architectural and behavioral guideline for AI coding assistants (Claude Code, Cursor, Antigravity, etc.) working on this project. Always read this fully before making changes.
>
> **Source of truth rule**: Every React Bits component used in this project (`ProfileCard`, `Lanyard`, `FloatingLines`, `OptionWheel`, `CircularGallery`, `ShapeGrid`, `LogoLoop`, `TextType`) is already vendored locally under `src/components/`. Do NOT search GitHub, npm, or the public React Bits site for these components' implementation or props. Read the local `.jsx`/`.css` files directly — they are the only accurate reference. If a prop you want to use isn't in the local file, it doesn't exist; extend the local component instead of guessing.

---

## 1. Project Overview

- **Name**: Hasan Shofiyyur Rahman Interactive Portfolio
- **Description**: A highly interactive, 3D-integrated personal portfolio website for an Information Systems student specializing in IT Audit, Technology Risk & Governance, with an exploratory Data Science background.
- **Goal**: To showcase research publications, audit/governance projects, and data science work through a "Dark Modern Minimalist", "Cosmic/Galaxy Blue", and "Developer Code & Terminal Comment Writing Style" aesthetic, utilizing WebGL and physics-based animations without feeling cluttered.
- **Target Users**: Recruiters (IT Audit / IT Governance / Risk Management / Data Science roles), academic collaborators, and research partners.
- **Version**: v1.0.0
- **Status**: Active development

### 1.1. Personal Data Context (For Links & Content)
- **Name**: Hasan Shofiyyur Rahman
- **Role**: Information Systems Student @ UPNVJ | IT Audit, Technology Risk & Governance Specialist (GPA: 3.91 / 4.00)
- **GitHub**: https://github.com/yurnszzz
- **LinkedIn**: https://www.linkedin.com/in/hasan-shofiyyur-rahman-b03340320/
- **Instagram**: https://www.instagram.com/yurnsz?igsh=azExeXcwOTBpZTZt
- **Google Scholar**: https://scholar.google.com/citations?user=eWdyj7kAAAAJ&hl=id
- **Kaggle**: https://www.kaggle.com/hasansr
- **Email**: hasanshofiyyur@gmail.com
- **Key Academic & Audit Highlights**:
  - Semester 4 Lead: ITIL 4 Service Governance & Incident Management for LeADS UPNVJ (LMS Platform serving 980+ faculty users). Formulated SLA, OLA, UC, and 7-Step Continual Service Improvement (CSI) roadmap.
  - First Author for Published Research on Hospital EMR Security Posture using NIST CSF 2.0 Tiers (JSIA UPNVJ).
  - First Author & Presenter at SEINASI-KESI 2025 Conference (Hotel Ibis Styles TB Simatupang) on Hospital EMR Security Control Audit.
  - First Author for Barbershop Reservation System Research (J-SIMTEK 2025).
  - President of BSO Ar-Risalah FIK UPNVJ (Governing 4 departments, 19 work programs, and annual budget planning).

---

## 2. Tech Stack

- **Language**: JavaScript / JSX (React)
- **Framework**: React (Vite)
- **Styling**: Tailwind CSS + standard CSS for specific animations
- **UI Library**: shadcn/ui & React Bits (@react-bits)
- **3D & Animation**: framer-motion, three, @react-three/fiber, @react-three/drei, @react-three/rapier, ogl, meshline
- **Text Animation**: gsap (required by `<TextType/>` — do not swap for framer-motion inside that component)
- **Icons**: react-icons (used for `<LogoLoop/>` logo nodes, e.g. `react-icons/si`)
- **Package Manager**: npm
- **Deployment**: Vercel / Netlify

---

## 3. Commands & Setup

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run linter
```

---

## 4. Project Structure

Architecture: Feature-based & Component-centric

[root]/
  public/          # Static assets (images, 3D models like card.glb, lanyard.png)
  src/
    assets/        # Global styles, fonts, local media
    components/    # Reusable UI components (React Bits, Shadcn)
    sections/      # Major page sections (Hero, Nav, About, Experience, Skills, Projects, Publications, Contact)
    utils/         # Helper functions & static data (`data.js`)

---

## 5. Design System & Developer Code Writing Style Guidelines

- **Primary Colors**: Cosmic/Galaxy Blue Palette
  - Background: `#0B0F19` (Deep Cosmic Space)
  - Card/Container: `#0C1929` / `rgba(11, 15, 25, 0.55)` with `backdrop-filter: blur(18px)`
  - Accent Primary: `#0EA5E9` (Electric Cyan)
  - Accent Secondary: `#38BDF8` (Sky Blue Glow)
  - Accent Code/Comments: `#38BDF8` (Cyan Monospaced Code Text, `font-family: ui-monospace, SFMono-Regular, Consolas`)
  - Accent Tertiary: `#818CF8` (Soft Indigo Glow)
  - Text Primary: `#F8FAFC` (Pure White)
  - Text Secondary: `#94A3B8` (Slate Blue-Gray)
  - Text Muted: `#475569` (Dark Muted Slate)

- **Developer Code & Terminal Writing Style (STRICT RULE)**:
  - All section headers feature terminal prompt indicators or config filenames (e.g., `$ cat about_me.md`, `$ git log --oneline --stat`, `$ cat skills_matrix.json`, `$ ls -la ./projects/`, `$ grep -i "research" ./publications/`, `$ ping -c 4 hasan.dev`).
  - Sub-labels, organization titles, and metadata tags use clean code comment syntax (`// status: ...`, `// Education`, `// Organization Name`, `// category: ...`, `// Peer-Reviewed Journal • 2025`).
  - Font choices: Headings use Geist Variable / Inter, while all code prompts, comment prefixes, dates, and technical tags use clean Monospaced UI fonts (`ui-monospace, SFMono-Regular, Consolas`).

---

## 6. Code Style & Standards

- Follow standard React 18 / Vite functional component conventions.
- Keep components modular and single-responsibility.
- Ensure all interactive elements have hover and focus states with smooth CSS transitions (`0.25s cubic-bezier(0.4, 0, 0.2, 1)`).

---

## 7. No-Emoji Rule

- Do NOT use emoji or emoticon characters anywhere in shipped UI text. Use `react-icons` or SVG icons instead.

---

## 8. Local State Mutation & React Best Practices

- Use immutable state updates for React state.
- Keep transient component state local.

---

## 9. Performance & Optimization

- Use `React.memo` or `useMemo` where necessary.
- Clean up WebGL and event listeners on unmount.

---

## 10. Dependencies & Utilities

- Re-use existing installed libraries (`gsap`, `framer-motion`, `react-icons`, `three`, `@react-three/fiber`, `ogl`).

---

## 11. Git Rules

- Format: `feat: ...`, `fix: ...`, `refactor: ...`, `style: ...`, `chore: ...`.

---

## 12. Core Features & Section Implementation

### 12.1 Background System (Global)
- Hero section: `<FloatingLines/>` WebGL background.
- Other sections: `<ShapeGrid/>` background with solid dark canvas transition.

### 12.2 Hero Section
- Left side: Minimalist typography. Terminal tag: `// status: Available for IT Audit & Risk Opportunities`. Static Name ("Hasan Shofiyyur Rahman"). Subtitle cycling with `<TextType/>`.
- Right side: `<Lanyard/>` 3D Interactive Card.

### 12.3 Navigation
- Desktop & Mobile: macOS-style floating `<Dock/>` component + Table of Contents anchor links.

### 12.4 About Section
- Header Prompt: `$ cat about_me.md` & `About Me`.
- Highlights use code comment prefixes (`// Education`, `// Audit & Risk Focus`, `// Data Analytics`, `// Academic Research`, `// Leadership`).

### 12.5 Experience Section (Terminal / Git Log Style)
- Header Prompt: `$ git log --oneline --stat` & `Experience`.
- Items use direct white role titles and code comment organization syntax `// Organization Name`.

### 12.6 Skills & Competencies
- Header Prompt: `$ cat skills_matrix.json` & `Skills & Competencies`.
- Categories use code comments: `// 01. IT Audit & GRC Frameworks`, `// 02. Technical Audit & Analytics`, `// 03. Verified Certifications & Credentials`, `// 04. Languages`.

### 12.7 Projects & Showcase Items
- Header Prompt: `$ ls -la ./projects/` & `Projects & Showcase`.
- 2-Column CardSwap deck with preview cards and interactive detail modals.

### 12.8 Research & Academic Publications
- Header Prompt: `$ grep -i "research" ./publications/` & `Research & Academic Publications`.
- 4 distinct publications (3 Peer-Reviewed Journal Papers & 1 National Conference Proceeding).

### 12.9 Contact Section
- Header Prompt: `$ ping -c 4 hasan.dev` & `Get In Touch`.
- Developer code snippet layout with direct communication channels.

---

## 13. Testing
- Verify all interactive elements, responsive breakpoints, zero text overlaps, and clean 2-column card swap decks.

---

## 14. Do Not
- DO NOT reference "SIAKAD UPNVJ AUDIT" anywhere (User has NEVER audited SIAKAD UPNVJ).
- DO NOT merge JSIA UPNVJ journal paper (NIST CSF 2.0 Tiers) and SEINASI-KESI 2025 conference proceeding (NIST CSF Security Controls Audit at Hotel Ibis Styles TB Simatupang) — keep them strictly separate.
- DO NOT frame Data Science as "performing audit tasks by writing Python/SQL audit scripts". Frame Data Science as an exploratory background that sharpens analytical rigor and attention to detail.
