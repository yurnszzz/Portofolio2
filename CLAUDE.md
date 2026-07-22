# CLAUDE.md — Hasan Shofiyyur Rahman Portfolio

> Important Note: This file serves as the strict architectural and behavioral guideline for AI coding assistants (Claude Code, Cursor, etc.) working on this project. Always read this fully before making changes.
>
> **Source of truth rule**: Every React Bits component used in this project (`ProfileCard`, `Lanyard`, `FloatingLines`, `OptionWheel`, `CircularGallery`, `ShapeGrid`, `LogoLoop`, `TextType`) is already vendored locally under `src/components/`. Do NOT search GitHub, npm, or the public React Bits site for these components' implementation or props. Read the local `.jsx`/`.css` files directly — they are the only accurate reference. If a prop you want to use isn't in the local file, it doesn't exist; extend the local component instead of guessing.

---

## 1. Project Overview

- **Name**: Hasan Shofiyyur Rahman Interactive Portfolio
- **Description**: A highly interactive, 3D-integrated personal portfolio website for an Information Systems student specializing in IT Audit & Governance, with a strong Data Science profile.
- **Goal**: To showcase research publications, audit/governance projects, and data science work through a "Dark Modern Minimalist" and "Cosmic/Galaxy Blue" aesthetic, utilizing WebGL and physics-based animations without feeling cluttered.
- **Target Users**: Recruiters (IT Audit / Data Science roles), academic collaborators, and research partners.
- **Version**: v1.0.0
- **Status**: Active development

### 1.1. Personal Data Context (For Links & Content)
- **Name**: Hasan Shofiyyur Rahman
- **Role**: Information Systems Student @ UPNVJ — IT Audit & Governance | Data Science Enthusiast
- **GitHub**: https://github.com/yurnszzz
- **LinkedIn**: https://www.linkedin.com/in/hasan-shofiyyur-rahman-b03340320/
- **Instagram**: https://www.instagram.com/yurnsz?igsh=azExeXcwOTBpZTZt
- **Google Scholar**: https://scholar.google.com/citations?user=eWdyj7kAAAAJ&hl=id
- **Kaggle**: https://www.kaggle.com/hasansr
- **Email**: hasanshofiyyur@gmail.com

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

# Package Management
npm install [pkg]    # Install new package
npm install gsap react-icons   # Required for TextType and LogoLoop

# React Bits Components Installation (Shadcn)
npx shadcn@latest add @react-bits/OptionWheel-JS-CSS
npx shadcn@latest add @react-bits/Lanyard-JS-CSS
npx shadcn@latest add @react-bits/CircularGallery-JS-CSS
npx shadcn@latest add @react-bits/ProfileCard-JS-CSS
npx shadcn@latest add @react-bits/FloatingLines-JS-CSS
npx shadcn@latest add @react-bits/ShapeGrid-JS-CSS
npx shadcn@latest add @react-bits/LogoLoop-JS-CSS
npx shadcn@latest add @react-bits/TextType-JS-CSS
```

### 3.1 Component Installation Status

| Component | Status | Notes |
|---|---|---|
| `Lanyard` | DONE | Hero section |
| `FloatingLines` | DONE | Hero background only (see §12.1) |
| `ProfileCard` | NEEDS FIX | Source deviates from the official React Bits reference (pulled from an external repo), so hover/tilt behavior is weaker than the library demo. Contact bar addition is good and should stay. Contact button target/fallback behavior is defined in §12.4 — implement that, not a hardcoded Outlook link. |
| `OptionWheel` | PENDING | Repurposed as site navigation, not skills (see §12.3) |
| `CircularGallery` | PENDING | Projects & publications (see §12.6) |
| `ShapeGrid` | NEW | Background for all non-Hero sections (see §12.1) |
| `LogoLoop` | NEW | Skills / social info animation (see §12.5) |
| `TextType` | NEW | Replaces BlurText on Hero name/intro (see §12.2) |
| `BlurText` | RELOCATED | Currently on Hero name/intro; move to About Me section or another non-Hero text block once TextType takes over the Hero (see §12.2) |

> Import check: `LogoLoop.jsx` uses `export const LogoLoop = memo(...)` — a **named export**, not a default export. Always import it as `import { LogoLoop } from './LogoLoop'`. All other components above (`ProfileCard`, `CircularGallery`, `OptionWheel`, `ShapeGrid`, `TextType`) use `export default`.

---

## 4. Project Structure

Architecture: Feature-based & Component-centric

[root]/
  public/          # Static assets (images, 3D models like card.glb, lanyard.png)
  src/
    assets/        # Global styles, fonts, local media
    components/    # Reusable UI components (React Bits, Shadcn)
    sections/      # Major page sections (Hero, Nav, About, Skills, Projects, etc.)
    utils/         # Helper functions
    App.jsx        # Main layout and section assembly
  vite.config.js   # Vite configuration (Must include assetsInclude: ['**/*.glb'])

File placement rules:

New UI components must go to src/components/

Major sections of the portfolio go to src/sections/

DO NOT create new folders without explicit confirmation.

## 5. Naming Conventions
# Files and Folders
- Components    : PascalCase    e.g., ProfileCard.jsx, HeroSection.jsx
- Non-components: camelCase     e.g., useAnimation.js, formatData.js
- Folders       : kebab-case    e.g., interactive-elements/

# Inside Code
- Variables     : camelCase     e.g., isMobile, scrollSpeed
- Constants     : UPPER_SNAKE   e.g., ANIMATION_CONFIG, DEFAULT_THEME
- Functions     : camelCase     e.g., handleScroll, triggerAnimation
- CSS Classes   : kebab-case    e.g., circular-gallery, pc-card-wrapper

## 6. Code Conventions
# Coding Approach
- Apply clean code and DRY principles.
- DO NOT over-animate. Follow the "Dark Modern Minimalist" guidelines strictly.
- Write readable code; avoid overly clever but unreadable one-liners.

# Import Order
1. External libraries (React, three, framer-motion, gsap, etc.)
2. Internal absolute/relative imports (components, sections)
3. Assets (CSS, images, .glb files)

# Export Pattern
- Use default export for main section components and App.jsx.
- Use named exports for utility functions.
- Respect each React Bits component's actual export style — see the table in §3.1 (`LogoLoop` is a named export; the rest are default exports).

## 7. Component Rules & Aesthetic Guidelines
# General Rules
- Always use `prop-types` or default parameters for component props.
- Keep components modular. If a section gets too big, split it.

# Design & Aesthetic Rules (CRITICAL)
- **Theme**: Dark Modern Minimalist (Cosmic/Galaxy Blue).
  - Backgrounds: `#0B0F19` or `bg-slate-950`.
  - Texts: `#F8FAFC` (white with a hint of blue) or `text-slate-300` for paragraphs.
  - Accents: Cosmic blue gradients (`#0EA5E9`, `#38BDF8`, `#818CF8`, `#22D3EE`).
- **Optional Light Theme**: If implemented, use `bg-gray-50` with `#111827` text.
- **NO TACKY ANIMATIONS**: Do not add fire, neon particle explosions, or jittery movements. Animations must be smooth, slow (high damping/smoothing), and elegant.
- **NO EMOJI / EMOTICONS, ANYWHERE (STRICT)**: This applies to all rendered UI — headings, body copy, button labels, status indicators (e.g. the "Online" status in `<ProfileCard/>`), nav items, alt/aria-label text, toasts, everything. No emoji characters, no emoticon shorthand. Wherever a small visual mark is wanted (status dot, checkmark, arrow, social icon), use a custom SVG or an icon component (`react-icons` is already in the stack for `<LogoLoop/>`) styled with the Cosmic Blue palette instead. This rule governs shipped UI content only — it does not apply to internal docs like this file.

## 8. Styling Rules
# Tailwind CSS Integration
- Use Tailwind utility classes directly in JSX.
- Use `clsx` or `tailwind-merge` for conditional classes if needed.
- Standardize spacing: use Tailwind's default spacing scale.

# React Bits Custom CSS
- Components downloaded via `@react-bits` will include their own `.css` files.
- Import these CSS files directly alongside their respective `.jsx` files.
- Modify the CSS variables inside these files to match the Cosmic Blue theme rather than hardcoding overrides in Tailwind.

## 9. API & Data Fetching Rules
# Fetching Data
- This website is focused as a static portfolio rich in visual interaction.
- Profile data (projects, bio, publications) should be stored as constants (array of objects) on the client side or in a `/utils/data.js` file for maximum loading performance.
- Avoid using `useEffect` for heavy fetching unless fetching specific real-time data from the GitHub API.

## 10. Performance & 3D Rendering Rules

### 10.1 Code minimalism (general — applies beyond 3D)
Before writing any new code, the agent should stop and check, in order: does this need to exist at all → is something equivalent already in this codebase → does the stdlib/native platform (plain HTML/CSS/browser APIs) already do it → does an already-installed dependency already do it → can it be one line → only then write the minimum new code that actually works. Never skip this ladder to avoid validation, error handling, security, or accessibility — those are never up for cutting, only unnecessary abstraction is.
- Practical examples for this project: don't wrap a native `<input type="email">`/`<input type="date">` in a custom component if the native element already covers it; don't add a new animation/utility library if `framer-motion`, `gsap`, or plain CSS transitions (already in the stack) can do the job; don't build a generic/configurable version of a component when only one concrete use case exists.
- This ladder is the operating philosophy behind the `ponytail` agent skill/plugin (github.com/DietrichGebert/ponytail) — if the coding agent host (Antigravity) supports installing it, install it there directly for enforcement at the agent level: `agy plugin install https://github.com/DietrichGebert/ponytail`, or drop its ruleset into `.agents/rules/` for always-on behavior without the plugin. That plugin governs the agent's general coding behavior across any project; the rules in this file remain the project-specific source of truth regardless of whether the plugin is installed.

# WebGL & Canvas (Three.js / React Three Fiber)
- Limit the number of `<Canvas>` elements on a single page. Try to share a WebGL context if possible, or unmount heavy components when out of view.
- Always use `dpr={[1, 2]}` in Canvas to prevent pixelation on retina screens while saving performance on lower-end devices.
- Use `useMemo` for expensive calculations (like generating texture composites in 3D).
- Ensure 3D/canvas components (`Lanyard`, `FloatingLines`, `CircularGallery` which renders via `ogl`, and `ShapeGrid` which renders via `<canvas>`) are disposed of properly upon unmount.

## 11. Git Rules
Always commit to GitHub after finishing a specific component or section to ensure easy rollback of complex 3D/animation states.

# Commit Message Format
feat     : [new feature description]
fix      : [bug fix description]
refactor : [refactor description]
style    : [styling/theme adjustments]
chore    : [config/tooling changes]

# Examples
feat: integrate CircularGallery for Data Science projects
style: apply cosmic blue gradient to ProfileCard
fix: replace Outlook mailto trigger in ProfileCard contact button

## 12. Core Features & Section Implementation

### 12.1 Background System (Global — CRITICAL)
The site uses **two** background components, not one, because a single `<FloatingLines/>` background across the whole page reads as visually crowded/busy.

- **Hero section only** → `<FloatingLines/>`
  - Placed in a fixed wrapper (`z-index: -1`), scoped to the Hero section's height only — not the whole document.
  - Props: `interactive={true}`, `mixBlendMode="screen"`, `linesGradient={['#38BDF8', '#818CF8', '#312E81']}`, `animationSpeed={0.3}`.
- **All sections after Hero** (Nav, About, Skills, Projects) → `<ShapeGrid/>`
  - Props available on the local component: `direction` (`'up' | 'down' | 'left' | 'right' | 'diagonal'`), `speed`, `borderColor`, `squareSize`, `hoverFillColor`, `shape` (`'square' | 'hexagon' | 'circle' | 'triangle'`), `hoverTrailAmount`, `className`.
  - Suggested config: `direction="diagonal"`, `speed={0.5}`, `squareSize={40}`, `shape="square"`, `borderColor="#2F293A"`, `hoverFillColor="#222"`, `hoverTrailAmount={0}`.
- **Transition rule between the two backgrounds**: do NOT let `FloatingLines` and `ShapeGrid` touch directly or overlap — the seam looks jarring. Insert a solid-fill transition strip (a plain `div` using the base background color `#0B0F19`, height roughly 10–15vh, with a `linear-gradient` fade from transparent to `#0B0F19` on the Hero side) between the Hero section and the first `ShapeGrid` section so the eye reads it as one continuous dark canvas rather than two competing effects.

### 12.2 Hero Section
- Left side: Minimalist typography. Static Name ("Hasan Shofiyyur Rahman"). Subtitle: "IT Audit | Data Science | AI".
- Right side: `<Lanyard/>` 3D Interactive Card.
- Lanyard Setup: Front shows avatar/photo. Back shows a minimalist QR Code linking to LinkedIn/GitHub (NO fire effects).
- **Name/subtitle animation**: use `<TextType/>` here instead of BlurText. Relevant local props: `text` (string or array of strings to cycle through), `typingSpeed`, `deletingSpeed`, `pauseDuration`, `loop`, `showCursor`, `cursorCharacter`, `cursorBlinkDuration`, `textColors` (array, cycles per string), `variableSpeed={{ min, max }}` (optional), `startOnVisible`, `as` (element tag, default `'div'`).
  - For the static name, keep `loop={false}` and a single-item `text` array so it types once and stops — do not let the name itself keep cycling.
  - The subtitle (`"IT Audit | Data Science | AI"`) can use a short multi-string `text` array if you want a cycling effect there instead.
- The previous BlurText effect on the name/intro should be removed from Hero and reused instead in the About Me section (or another text block) per §12.1/§3.1 status table — it doesn't need to be deleted from the project, just relocated.

### 12.3 Navigation (Table of Contents) — build before About
- Component: `<OptionWheel/>`
- This replaces its original role as a "skills" component — it is now the site's primary navigation, and per priority it must be implemented **before** the About/Biodata section since users need it to jump between sections.
- Local props available: `items` (array of section labels/anchors), `defaultSelected`, `onChange`, `textColor`, `activeColor`, `side` (`'left' | 'right'`), `fontSize`, `spacing`, `curve`, `tilt`, `blur`, `fade`, `minOpacity`, `smoothing`, `inset`, `loop`, `draggable`, `soundUrl`, `soundVolume`, `className`.
- Suggested setup: `items={['Home', 'About', 'Skills', 'Projects', 'Contact']}`, `activeColor="#38BDF8"`, `textColor="#475569"`, `side="left"`, `tilt={6}`, and wire `onChange={(index, item) => scrollToSection(item)}` to your section anchors — `'Contact'` should point at the same `id="contact"` anchor referenced in §12.4.

### 12.4 About / Biodata Section
- Component: `<ProfileCard/>` — see the fix required in §3.1.
- **Contact button behavior (decided)**:
  1. Primary: on click, smooth-scroll to the page's Contact anchor/footer block (an `id="contact"` element holding direct links — email, LinkedIn, GitHub, etc.). This blueprint does not yet define that block's layout/content; a minimal footer using the real links from §1.1 is enough to satisfy this — do not invent additional contact copy.
  2. Fallback: until that anchor exists (or if the component is rendered somewhere without it), the button must fall back directly to `mailto:hasanshofiyyur@gmail.com`, opening straight into the compose window of the user's system-default mail client. Never hardcode a scheme or `window.open` call that forces Outlook specifically.
- Setup: Left side ProfileCard, right side detailed bio.
- Bio Highlights: Information Systems student at UPNVJ, bridging compliance frameworks and data-driven decision making. President of BSO Ar-Risalah FIK, and published researcher with 3 academic papers.
- Props: `name="Hasan S. Rahman"`, `title="Data Science & IT Audit"`, `behindGlowEnabled={true}`, `behindGlowColor="rgba(14, 165, 233, 0.4)"`, `innerGradient="linear-gradient(145deg, rgba(30,58,138,0.4) 0%, rgba(2,6,23,0.8) 100%)"`.
- The relocated BlurText effect (from §12.2) can be applied to the bio paragraph text here.

### 12.5 Skills / Interests
- Component: `<LogoLoop/>` (replaces the old OptionWheel-based skills list, since OptionWheel is now navigation — see §12.3).
- Remember the named-export import: `import { LogoLoop } from './LogoLoop'`.
- Local props: `logos` (array of `{ node, title, href }` for icon components, or `{ src, alt, href }` for image logos), `speed`, `direction` (`'left' | 'right' | 'up' | 'down'`), `width`, `logoHeight`, `gap`, `pauseOnHover`, `hoverSpeed`, `fadeOut`, `fadeOutColor`, `scaleOnHover`, `renderItem`, `ariaLabel`, `className`, `style`.
- Setup: Use it for both the competency list (`Python & Pandas`, `Scikit-Learn`, `COBIT 2019`, `NIST CSF 2.0`, `OCTAVE Allegro`, `ITIL v3 & v4`, `SQL & Databases`, `RAG & AI Agents`) and/or the social/contact icon row, using `react-icons` nodes where a matching icon exists and text-only `node` fallbacks where it doesn't.
- Suggested config: `speed={100}`, `direction="left"`, `logoHeight={48}`, `gap={48}`, `fadeOut`, `fadeOutColor="#0B0F19"` (matches the base background so the fade blends into `ShapeGrid`).

### 12.6 Project Showcase
- Component: `<CircularGallery/>`
- Local props: `items` (array of `{ image, text }`), `bend`, `textColor`, `borderRadius`, `font`, `fontUrl`, `scrollSpeed`, `scrollEase`.
- Setup: Used to display visual cards of real projects:
  1. Heart Disease Prediction (Clinical ML + LLM)
  2. Tangsel House Pricing (Random Forest Engine)
  3. Ngabers Al-Qur'an (Digital Worship Platform)
  4. AI-Powered Onboarding Buddy (IBM Granite RAG)
  5. RME Cybersecurity Assessment (NIST CSF 2.0 Research)
- Props: `bend={3}`, `textColor="#F8FAFC"`, `borderRadius={0.05}`.
- Provide a real `image` per project (screenshot/mockup) and `text` as the project title in the `items` array — do not leave the library's placeholder `picsum.photos` demo images in production.

## 13. Testing
# Testing Approach
- The main focus is **Manual/Visual Testing** for 3D component interactivity (Drag, Hover, Tilt, Scroll).
- Ensure physics on `<Lanyard/>` bounce naturally and do not get stuck outside the viewport.
- Test responsiveness of `<CircularGallery/>`, `<OptionWheel/>`, `<LogoLoop/>`, and `<ShapeGrid/>` (hover/trail effect) for touchscreen (mobile) and scroll wheel (desktop) interactions.
- Verify the Hero→ShapeGrid background transition (§12.1) has no visible hard seam at any viewport width.
- Verify `<TextType/>` on the Hero name does not loop indefinitely (`loop={false}` for the name).
- Verify the ProfileCard contact button scrolls to the Contact anchor when present, and otherwise falls straight back to `mailto:hasanshofiyyur@gmail.com` opening the system-default mail client's compose window — never Outlook specifically.
- Grep the built UI for emoji/emoticon characters before shipping — none should render anywhere (see §7).

## 14. Do Not

# Structure & Files
- Do not delete or rename `.glb` or texture files without confirmation.
- Do not modify `vite.config.js` unless fixing an asset loading issue.

# Code & Theme
- DO NOT force React components to re-render unnecessarily, especially `Canvas` components.
- DO NOT use bright, clashing colors (e.g., neon red, bright green) unless requested. Stick to the Cosmic Blue palette.
- DO NOT invent sensitive data or project text. Use the precise data defined in Section 12 or pull from the provided context links.
- DO NOT search the internet or the public React Bits repo for component behavior/props — use the locally vendored source files (see the note at the top of this document and §3.1).
- DO NOT use `<FloatingLines/>` outside the Hero section, and do not use `<ShapeGrid/>` inside the Hero section.
- DO NOT use emoji or emoticon characters anywhere in shipped UI — see §7 for the SVG-based alternative.
- DO NOT reach for a new dependency, a wrapper component, or custom code when the browser/HTML/CSS/an already-installed package already does it. Before adding anything, check: does this need to exist at all → is it already in this codebase → does a native HTML/CSS/browser feature cover it → does an already-installed dependency cover it → and only then write new code, as little as needed. See §10.1.

## 15. Environment Variables
# Setup
- Because this portfolio is mostly a static visual showcase, environment variables are minimized.
- Copy .env.example to .env.local for local development.

# Public Variables (Safe on client)
VITE_PUBLIC_GITHUB_URL="[https://github.com/yurnszzz](https://github.com/yurnszzz)"
VITE_PUBLIC_LINKEDIN_URL="[https://www.linkedin.com/in/hasan-shofiyyur-rahman-b03340320/](https://www.linkedin.com/in/hasan-shofiyyur-rahman-b03340320/)"

# Server-only Variables
- There is no database or authentication exposed to the public in this version. Do not put any secret API keys inside the React client.
