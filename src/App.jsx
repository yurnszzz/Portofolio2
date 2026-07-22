import FloatingLines from './components/FloatingLines';
import BlurText from './components/BlurText';
import Lanyard from './components/Lanyard';
import ShapeGrid from './components/ShapeGrid';
import AboutSection from './sections/AboutSection';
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

            {/* Name — split into two BlurText instances to preserve dual-color styling:
                "Hasan Shofiyyur" = white, "Rahman" = cosmic blue gradient */}
            <div className="hero-name-row">
              <BlurText
                text="Hasan Shofiyyur Rahman"
                delay={180}
                animateBy="words"
                direction="top"
                stepDuration={0.5}
                className="hero-name-white"
                animationFrom={{
                  filter: 'blur(16px)',
                  opacity: 0,
                  y: -40,
                }}
                animationTo={[
                  { filter: 'blur(8px)', opacity: 0.4, y: 4 },
                  { filter: 'blur(0px)', opacity: 1, y: 0 }
                ]}
              />
            </div>

            <BlurText
              text="IT Audit & Governance · Data Science"
              delay={100}
              animateBy="words"
              direction="top"
              stepDuration={0.4}
              className="hero-subtitle"
              animationFrom={{
                filter: 'blur(12px)',
                opacity: 0,
                y: 30,
              }}
              animationTo={[
                { filter: 'blur(4px)', opacity: 0.5, y: -3 },
                { filter: 'blur(0px)', opacity: 1, y: 0 }
              ]}
            />

            <BlurText
              text="Information Systems student at UPN Veteran Jakarta. Bridging governance frameworks with data-driven insights to build secure, scalable digital solutions."
              delay={50}
              animateBy="words"
              direction="top"
              stepDuration={0.3}
              className="hero-description"
              animationFrom={{
                filter: 'blur(10px)',
                opacity: 0,
                y: 20,
              }}
              animationTo={[
                { filter: 'blur(0px)', opacity: 1, y: 0 }
              ]}
            />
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

          {/* Additional sections will be assembled below */}

          {/* ─── CONTACT / FOOTER ─── */}
          <ContactSection />
        </div>
      </div>

      {/* ══════ Fixed Navigation — OptionWheel (z-index: 50) ══════ */}
      <NavSection />
    </>
  );
}
