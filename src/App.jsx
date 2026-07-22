import FloatingLines from './components/FloatingLines';
import BlurText from './components/BlurText';
import TextType from './components/TextType';
import Lanyard from './components/Lanyard';
import ShapeGrid from './components/ShapeGrid';
import AboutSection from './sections/AboutSection';
import SkillsSection from './sections/SkillsSection';
import ProjectsSection from './sections/ProjectsSection';
import ContactSection from './sections/ContactSection';
import NavSection from './sections/NavSection';

/**
 * App.jsx — Main Layout & Section Assembly
 * 
 * Hasan Shofiyyur Rahman Interactive Portfolio
 * Theme: Dark Modern Minimalist / Cosmic Blue
 * 
 * Background system (§12.1):
 * - Hero only → FloatingLines
 * - Transition strip → gradient fade div
 * - All post-Hero sections → ShapeGrid
 */
export default function App() {
  return (
    <>
      {/* ══════ Main Content Wrapper ══════ */}
      <div className="content-wrapper">
        {/* ─── HERO SECTION ─── */}
        <section id="hero" className="hero-section">
          {/* FloatingLines — scoped to Hero only (§12.1) */}
          <div className="hero-bg-wrapper">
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

          {/* Left: Typography — all with BlurText animation */}
          <div className="hero-text">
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

            {/* Name — TextType types once and stops (§12.2) */}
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

            {/* Subtitle — cycles through roles (§12.2) */}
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

        {/* ─── TRANSITION STRIP — Hero→ShapeGrid fade (§12.1) ─── */}
        <div className="hero-transition-strip" />

        {/* ─── POST-HERO SECTIONS with ShapeGrid background ─── */}
        <div className="shapegrid-sections">
          {/* ShapeGrid background layer */}
          <div className="shapegrid-bg-wrapper">
            <ShapeGrid
              direction="diagonal"
              speed={0.5}
              squareSize={40}
              shape="square"
              borderColor="#2F293A"
              hoverFillColor="#222"
              hoverTrailAmount={0}
            />
          </div>

          {/* ─── ABOUT / BIODATA SECTION ─── */}
          <AboutSection />

          {/* ─── SKILLS / INTERESTS ─── */}
          <SkillsSection />

          {/* ─── PROJECTS ─── */}
          <ProjectsSection />

          {/* ─── CONTACT / FOOTER ─── */}
          <ContactSection />
        </div>
      </div>

      {/* ══════ Fixed Navigation — OptionWheel (z-index: 50) ══════ */}
      <NavSection />
    </>
  );
}
