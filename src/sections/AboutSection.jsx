import ProfileCard from '../components/ProfileCard';
import BlurText from '../components/BlurText';
import { IoSchool, IoShieldCheckmark, IoBarChart, IoDocumentText, IoBusiness } from 'react-icons/io5';

/**
 * AboutSection — Biodata & Profile Card (with glassmorphism frame)
 *
 * Layout: Left = Interactive ProfileCard, Right = Detailed Bio
 * Per CLAUDE.md Section 12.3
 */

const BIO_HIGHLIGHTS = [
  {
    icon: <IoSchool />,
    label: 'Education',
    text: 'Information Systems @ UPN "Veteran" Jakarta'
  },
  {
    icon: <IoShieldCheckmark />,
    label: 'Focus',
    text: 'IT Audit & Governance, Studied COBIT 2019, ITIL v3 & v4, NIST CSF 2.0, NIST SP 800-30, WebQual 4.0, Octave Allegro, ISO 27001'
  },
  {
    icon: <IoBarChart />,
    label: 'Data Science',
    text: 'Python, Scikit-Learn, Pandas, Machine Learning, Deep Learning'
  },
  {
    icon: <IoDocumentText />,
    label: 'Research',
    text: '3 published academic papers on IT Audit & Database System'
  },
  {
    icon: <IoBusiness />,
    label: 'Leadership',
    text: 'President of BSO Ar-Risalah FIK UPNVJ'
  }
];

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    url: 'https://github.com/yurnszzz',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
      </svg>
    )
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/hasan-shofiyyur-rahman-b03340320/',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    )
  },
  {
    name: 'Scholar',
    url: 'https://scholar.google.com/citations?user=eWdyj7kAAAAJ&hl=id',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 100 14 7 7 0 000-14z"/>
      </svg>
    )
  },
  {
    name: 'Kaggle',
    url: 'https://www.kaggle.com/hasansr',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M18.825 23.859c-.022.092-.117.141-.281.141h-3.139c-.187 0-.351-.082-.492-.248l-5.178-6.589-1.448 1.374v5.111c0 .235-.117.352-.351.352H5.505c-.236 0-.354-.117-.354-.352V.353c0-.233.118-.353.354-.353h2.431c.234 0 .351.12.351.353v14.343l6.203-6.272c.165-.165.33-.246.495-.246h3.239c.144 0 .236.06.281.18.046.149.034.238-.036.27l-6.555 6.344 6.836 8.507c.095.104.117.208.075.328z"/>
      </svg>
    )
  },
  {
    name: 'Email',
    url: 'mailto:hasanshofiyyur@gmail.com',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
      </svg>
    )
  }
];

export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="glass-frame about-glass">
        {/* Section Header */}
        <div className="about-header">
          <BlurText
            text="About Me"
            delay={100}
            animateBy="words"
            direction="top"
            stepDuration={0.4}
            className="section-title"
            animationFrom={{ filter: 'blur(12px)', opacity: 0, y: 20 }}
            animationTo={[{ filter: 'blur(0px)', opacity: 1, y: 0 }]}
          />
          <div className="section-title-line" />
        </div>

        <div className="about-content">
          {/* Left: Interactive ProfileCard */}
          <div className="about-card-wrapper">
            <ProfileCard
              avatarUrl="/Photo_Profile.png"
              iconUrl="/iconpattern.png"
              grainUrl=""
              name="Hasan S. Rahman"
              title="Data Science & IT Audit"
              handle="yurnsz"
              status="Open to opportunities"
              contactText="Contact"
              showUserInfo={true}
              enableTilt={true}
              behindGlowEnabled={true}
              behindGlowColor="rgba(14, 165, 233, 0.4)"
              behindGlowSize="50%"
              innerGradient="linear-gradient(145deg, rgba(30,58,138,0.4) 0%, rgba(2,6,23,0.8) 100%)"
            />
          </div>

          {/* Right: Bio Details */}
          <div className="about-bio">
            <BlurText
              text="Bridging compliance frameworks with data-driven decision making."
              delay={60}
              animateBy="words"
              direction="top"
              stepDuration={0.3}
              className="about-tagline"
              animationFrom={{ filter: 'blur(8px)', opacity: 0, y: 15 }}
              animationTo={[{ filter: 'blur(0px)', opacity: 1, y: 0 }]}
            />

            <BlurText
              text="I'm an Information Systems student at UPN Veteran Jakarta specializing in IT Audit, Technology Risk, and Governance. I focus on applying industry frameworks such as NIST CSF 2.0, NIST SP 800-30, COBIT 2019, and OCTAVE Allegro to evaluate technical controls, identify system vulnerabilities, and design actionable risk mitigation roadmaps. Alongside my audit focus, my exploration in Data Science sharpens my analytical rigor and attention to detail when evaluating complex data, logs, and audit evidence."
              delay={40}
              animateBy="words"
              direction="top"
              stepDuration={0.25}
              className="about-description"
              animationFrom={{ filter: 'blur(8px)', opacity: 0, y: 12 }}
              animationTo={[{ filter: 'blur(0px)', opacity: 1, y: 0 }]}
            />

            {/* Bio Highlights */}
            <div className="about-highlights">
              {BIO_HIGHLIGHTS.map((item, i) => (
                <div key={i} className="about-highlight-item">
                  <span className="about-highlight-icon">{item.icon}</span>
                  <div className="about-highlight-content">
                    <span className="about-highlight-label">{item.label}</span>
                    <span className="about-highlight-text">{item.text}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="about-social-links">
              {SOCIAL_LINKS.map((link, i) => (
                <a
                  key={i}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-social-link"
                  aria-label={link.name}
                >
                  {link.icon}
                  <span>{link.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
