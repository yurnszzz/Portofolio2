import { LogoLoop } from '../components/LogoLoop';
import BlurText from '../components/BlurText';
import { SKILLS, CERTIFICATIONS } from '../utils/data';
import { SiPython, SiScikitlearn } from 'react-icons/si';
import { FaDatabase, FaRobot, FaShieldAlt, FaAward, FaLanguage, FaExternalLinkAlt } from 'react-icons/fa';
import { GoLaw } from 'react-icons/go';
import { VscServerProcess } from 'react-icons/vsc';

const SKILL_LOGOS = [
  { node: <span className="skill-node"><GoLaw /> NIST CSF 2.0</span>, title: 'NIST CSF 2.0' },
  { node: <span className="skill-node"><FaShieldAlt /> COBIT 2019</span>, title: 'COBIT 2019' },
  { node: <span className="skill-node"><VscServerProcess /> OCTAVE Allegro</span>, title: 'OCTAVE Allegro' },
  { node: <span className="skill-node"><SiPython /> Python</span>, title: 'Python' },
  { node: <span className="skill-node"><SiScikitlearn /> Scikit-Learn</span>, title: 'Scikit-Learn' },
  { node: <span className="skill-node"><FaDatabase /> SQL</span>, title: 'SQL' },
  { node: <span className="skill-node"><FaRobot /> RAG Agents</span>, title: 'RAG Architecture' },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="skills-section">
      <div className="terminal-header-row">
        <div className="terminal-header">
          <span className="terminal-prompt">$ cat skills_matrix.json</span>
          <div className="skills-header">
            <BlurText
              text="Skills & Competencies"
              delay={100}
              animateBy="words"
              direction="top"
              stepDuration={0.4}
              className="section-title terminal-title"
              animationFrom={{ filter: 'blur(12px)', opacity: 0, y: 20 }}
              animationTo={[{ filter: 'blur(0px)', opacity: 1, y: 0 }]}
            />
            <div className="section-title-line" />
          </div>
        </div>

        <a
          href="https://drive.google.com/uc?export=download&id=1r1S755J6Nvz-kw8ieiHQsgHB1n-gJiUF"
          target="_blank"
          rel="noopener noreferrer"
          className="skills-cv-btn glass-btn"
        >
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="12" y1="18" x2="12" y2="12" />
            <polyline points="9 15 12 18 15 15" />
          </svg>
          <span>Download CV (.PDF)</span>
        </a>
      </div>

      {/* Infinite LogoLoop Marquee — Compact & Scaled */}
      <div className="skills-loop-wrapper">
        <LogoLoop
          logos={SKILL_LOGOS}
          speed={75}
          direction="left"
          logoHeight={32}
          gap={28}
          fadeOut
          fadeOutColor="transparent"
          pauseOnHover
          scaleOnHover
          ariaLabel="Skills marquee"
        />
      </div>

      {/* Structured Competencies & Verified Credentials Grid */}
      <div className="skills-grid-container">
        <div className="skills-category-card glass-frame">
          <h3 className="category-title"><FaShieldAlt className="category-icon" /> <span className="code-comment-prefix">// 01.</span> IT Audit & GRC Frameworks</h3>
          <div className="category-pills">
            {SKILLS.frameworks.map((item, i) => (
              <span key={i} className="skill-pill audit-pill">{item}</span>
            ))}
          </div>
        </div>

        <div className="skills-category-card glass-frame">
          <h3 className="category-title"><FaDatabase className="category-icon" /> <span className="code-comment-prefix">// 02.</span> Technical Audit & Analytics</h3>
          <div className="category-pills">
            {SKILLS.technical.map((item, i) => (
              <span key={i} className="skill-pill tech-pill">{item}</span>
            ))}
          </div>
        </div>

        <div className="skills-category-card glass-frame full-width-card">
          <h3 className="category-title"><FaAward className="category-icon" /> <span className="code-comment-prefix">// 03.</span> Verified Certifications & Credentials</h3>
          <div className="certifications-flex">
            {CERTIFICATIONS.map((group, groupIdx) => (
              <div key={groupIdx} className="cert-group">
                <span className="cert-group-title">// {group.category}</span>
                <div className="cert-badges-grid">
                  {group.badges.map((badge, badgeIdx) => (
                    <a
                      key={badgeIdx}
                      href={badge.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-glass-card"
                    >
                      <span className="cert-card-title">{badge.title}</span>
                      <FaExternalLinkAlt className="cert-card-icon" />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="skills-category-card glass-frame full-width-card">
          <h3 className="category-title"><FaLanguage className="category-icon" /> <span className="code-comment-prefix">// 04.</span> Languages</h3>
          <div className="category-pills">
            {SKILLS.languages.map((lang, i) => (
              <span key={i} className="skill-pill lang-pill">{lang}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
