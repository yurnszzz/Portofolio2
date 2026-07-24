import React, { useState } from 'react';
import FloatingLines from './components/FloatingLines';
import BlurText from './components/BlurText';
import TextType from './components/TextType';
import Lanyard from './components/Lanyard';
import Dock from './components/Dock';
import AboutSection from './sections/AboutSection';
import ExperienceSection from './sections/ExperienceSection';
import SkillsSection from './sections/SkillsSection';
import ProjectsSection from './sections/ProjectsSection';
import PublicationsSection from './sections/PublicationsSection';
import ContactSection from './sections/ContactSection';
import CvPreviewModal from './components/CvPreviewModal';

const DOCK_ITEMS = [
  {
    label: 'Home',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
    ),
    onClick: () => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })
  },
  {
    label: 'About',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
    ),
    onClick: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  },
  {
    label: 'Experience',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
    ),
    onClick: () => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
  },
  {
    label: 'Skills',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
    ),
    onClick: () => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })
  },
  {
    label: 'Projects',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
    ),
    onClick: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  },
  {
    label: 'Contact',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
    ),
    onClick: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }
];

export default function App() {
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);

  return (
    <>
      {/* ══════ Global WebGL Background Animation ══════ */}
      <div className="global-bg-wrapper">
        <FloatingLines
          interactive={true}
          mixBlendMode="screen"
          linesGradient={['#38BDF8', '#818CF8', '#312E81']}
          animationSpeed={0.3}
          enabledWaves={['top', 'middle', 'bottom']}
          lineCount={[6, 8, 5]}
          lineDistance={[5, 4, 6]}
          parallax={true}
          parallaxStrength={0.15}
          bendRadius={3.0}
          bendStrength={-1.5}
          mouseDamping={0.035}
        />
      </div>

      {/* ══════ Main Content Container ══════ */}
      <div className="content-wrapper">
        {/* ─── SECTION 1: HERO (Dark Modern Minimalist) ─── */}
        <section id="hero" className="hero-section">
          {/* Glass Card Text Content */}
          <div className="hero-text glass-frame hero-glass">
            <div className="hero-tag">
              <span className="hero-tag-dot" />
              <span className="hero-tag-label">// status: Available for IT Audit & Risk Opportunities</span>
            </div>

            <div className="hero-name-row">
              <TextType
                text={['Hasan Shofiyyur Rahman']}
                typingSpeed={70}
                deletingSpeed={50}
                pauseDuration={2000}
                loop={false}
                showCursor={true}
                cursorCharacter="|"
                cursorBlinkDuration={0.6}
                className="hero-name-white"
              />
            </div>

            <TextType
              text={[
                'IT Audit & Governance Specialist',
                'Technology Risk & Control Analyst',
                'Information Systems Student @ UPNVJ',
                'Exploratory Data & Analytics Enthusiast'
              ]}
              typingSpeed={50}
              deletingSpeed={30}
              pauseDuration={1800}
              loop={true}
              showCursor={true}
              cursorCharacter="|"
              cursorBlinkDuration={0.5}
              className="hero-subtitle"
            />

            <p className="hero-description">
              Information Systems student at UPN Veteran Jakarta (GPA: 3.91). Bridging
              governance frameworks with data-driven risk insights to evaluate technical controls,
              identify vulnerabilities, and design actionable roadmaps.
            </p>

            <div className="hero-cta-row">
              <button
                type="button"
                onClick={() => setIsCvModalOpen(true)}
                className="hero-cv-btn glass-btn"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="12" y1="18" x2="12" y2="12" />
                  <polyline points="9 15 12 18 15 15" />
                </svg>
                <span>View Resume / CV</span>
              </button>
            </div>
          </div>

          {/* Lanyard — Clean right side positioning */}
          <div className="hero-lanyard-overlay">
            <Lanyard
              position={[0, 0, 13]}
              gravity={[0, -40, 0]}
              fov={30}
              transparent={true}
              frontImage="/card_front.svg"
              backImage="/card_back.svg"
              imageFit="cover"
              lanyardWidth={0.5}
            />
          </div>
        </section>

        {/* ─── SECTION 2: ABOUT / BIODATA ─── */}
        <AboutSection />

        {/* ─── SECTION 3: EXPERIENCE (TERMINAL / GIT LOG TIMELINE) ─── */}
        <ExperienceSection />

        {/* ─── SECTION 4: SKILLS / INTERESTS ─── */}
        <SkillsSection />

        {/* ─── SECTION 5: PROJECTS ─── */}
        <ProjectsSection />

        {/* ─── SECTION 6: PUBLICATIONS (RESEARCH) ─── */}
        <PublicationsSection />

        {/* ─── SECTION 7: CONTACT / FOOTER ─── */}
        <ContactSection />
      </div>

      {/* ══════ Floating Dock Navigation ══════ */}
      <Dock items={DOCK_ITEMS} />

      {/* ══════ Interactive CV Preview Glass Modal ══════ */}
      <CvPreviewModal
        isOpen={isCvModalOpen}
        onClose={() => setIsCvModalOpen(false)}
      />
    </>
  );
}
