/**
 * SkillsSection — Skills / Interests Marquee
 *
 * LogoLoop replaces the old OptionWheel-based skills list.
 * Uses react-icons/si where a matching icon exists, text-only node fallbacks otherwise.
 * NO glass frame — keeps the open, flowing feel.
 */
import { LogoLoop } from '../components/LogoLoop';
import { SiPython, SiScikitlearn, SiGooglecolab } from 'react-icons/si';
import { FaDatabase, FaRobot, FaShieldAlt } from 'react-icons/fa';
import { GoLaw } from 'react-icons/go';
import { VscServerProcess } from 'react-icons/vsc';

const SKILL_LOGOS = [
  { node: <span className="skill-node"><SiPython /> Python & Pandas</span>,          title: 'Python & Pandas' },
  { node: <span className="skill-node"><SiScikitlearn /> Scikit-Learn</span>,         title: 'Scikit-Learn' },
  { node: <span className="skill-node"><FaShieldAlt /> COBIT 2019</span>,             title: 'COBIT 2019' },
  { node: <span className="skill-node"><GoLaw /> NIST CSF 2.0</span>,                 title: 'NIST CSF 2.0' },
  { node: <span className="skill-node"><VscServerProcess /> OCTAVE Allegro</span>,    title: 'OCTAVE Allegro' },
  { node: <span className="skill-node"><SiGooglecolab /> ITIL v3 & v4</span>,         title: 'ITIL v3 & v4' },
  { node: <span className="skill-node"><FaDatabase /> SQL & Databases</span>,         title: 'SQL & Databases' },
  { node: <span className="skill-node"><FaRobot /> RAG & AI Agents</span>,            title: 'RAG & AI Agents' },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="skills-section">
      <h2 className="skills-heading">Core Competencies</h2>
      <LogoLoop
        logos={SKILL_LOGOS}
        speed={100}
        direction="left"
        logoHeight={48}
        gap={48}
        fadeOut
        fadeOutColor="transparent"
        pauseOnHover
        scaleOnHover
        ariaLabel="Skills and competencies"
      />
    </section>
  );
}
