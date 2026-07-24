import FloatingLines from './components/FloatingLines';
import BlurText from './components/BlurText';
import TextType from './components/TextType';
import Lanyard from './components/Lanyard';
import AboutSection from './sections/AboutSection';
import SkillsSection from './sections/SkillsSection';
import ProjectsSection from './sections/ProjectsSection';
import ContactSection from './sections/ContactSection';
import NavSection from './sections/NavSection';

/**
 * MobileNav — Fixed bottom navbar, visible only on mobile (≤768px via CSS).
 */
function MobileNav() {
  const items = [
    {
      label: 'Home',
      anchor: 'hero',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
      )
    },
    {
      label: 'About',
      anchor: 'about',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      )
    },
    {
      label: 'Skills',
      anchor: 'skills',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
      )
    },
    {
      label: 'Projects',
      anchor: 'projects',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
      )
    },
    {
      label: 'Contact',
      anchor: 'contact',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
      )
    }
  ];

  return (
    <nav className="mobile-nav" aria-label="Mobile navigation">
      {items.map(({ label, anchor, icon }) => (
        <button
          key={anchor}
          className="mobile-nav__item"
          onClick={() => {
            const el = document.getElementById(anchor);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          aria-label={`Go to ${label}`}
        >
          {icon}
          <span className="mobile-nav__label">{label}</span>
        </button>
      ))}
    </nav>
  );
}

/**
 * App.jsx — Main Layout & Section Assembly
 * 
 * Hasan Shofiyyur Rahman Interactive Portfolio
 * Theme: Dark Modern Minimalist / Cosmic Blue
 * 
 * Background: FloatingLines covers the entire page (unified).
 * Content sections use glassmorphism frames for readability.
 * OptionWheel lives in its own scrollable "Table of Contents" section.
 */
export default function App() {
  return (
    <>
      {/* ══════ Full-Page FloatingLines Background ══════ */}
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

      {/* ══════ Main Content Wrapper ══════ */}
      <div className="content-wrapper">
        {/* ─── SECTION 1: HERO ─── */}
        <section id="hero" className="hero-section">
          {/* Left: Typography — glass frame for readability */}
          <div className="hero-text glass-frame hero-glass">
            <div className="hero-tag">
              <span className="hero-tag-dot" />
              <BlurText
                text="Available for opportunities"
                delay={80}
                animateBy="words"
                direction="top"
                stepDuration={0.35}
                className="hero-tag-label"
                animationFrom={{ filter: 'blur(8px)', opacity: 0, y: 10 }}
                animationTo={[
                  { filter: 'blur(0px)', opacity: 1, y: 0 }
                ]}
              />
            </div>

            {/* Name — TextType types once and stops */}
            <div className="hero-name-row">
              <TextType
                text={['Hasan Shofiyyur Rahman']}
                typingSpeed={60}
                loop={false}
                showCursor={true}
                cursorCharacter="_"
                cursorBlinkDuration={0.6}
                className="hero-name-white"
                as="h1"
              />
            </div>

            {/* Subtitle — cycles through roles */}
            <TextType
              text={['IT Audit & Governance', 'Data Science & AI', 'Research & Publications']}
              typingSpeed={40}
              deletingSpeed={25}
              pauseDuration={2500}
              loop={true}
              showCursor={true}
              cursorCharacter="|"
              cursorBlinkDuration={0.5}
              className="hero-subtitle"
            />

            <p className="hero-description">
              Information Systems student at UPN Veteran Jakarta. Bridging
              governance frameworks with data-driven insights to build secure,
              scalable digital solutions.
            </p>
          </div>

          {/* Lanyard — Full viewport overlay, card can be dragged anywhere freely */}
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

        {/* ─── SECTION 2: TABLE OF CONTENTS (OptionWheel) ─── */}
        <NavSection />

        {/* ─── SECTION 3: ABOUT / BIODATA ─── */}
        <AboutSection />

        {/* ─── SECTION 4: SKILLS / INTERESTS ─── */}
        <SkillsSection />

        {/* ─── SECTION 5: PROJECTS ─── */}
        <ProjectsSection />

        {/* ─── SECTION 6: CONTACT / FOOTER ─── */}
        <ContactSection />
      </div>

      {/* ══════ Mobile Bottom Navbar (hidden on desktop) ══════ */}
      <MobileNav />
    </>
  );
}
