/**
 * NavSection — Table of Contents (Section 2)
 *
 * OptionWheel on the LEFT, description panel on the RIGHT.
 * - Scrolling/spinning the wheel highlights item + updates description (no nav)
 * - Clicking an item scrolls to that section
 */
import { useState } from 'react';
import OptionWheel from '../components/OptionWheel';

const NAV_ITEMS = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

const SECTION_ANCHORS = {
  Home: 'hero',
  About: 'about',
  Skills: 'skills',
  Projects: 'projects',
  Contact: 'contact'
};

const SECTION_DESCRIPTIONS = {
  Home: {
    title: 'Welcome',
    desc: 'Landing page with introduction, availability status, and interactive Lanyard ID card.',
    shortDesc: 'Introduction & Lanyard ID',
    iconSvg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
    )
  },
  About: {
    title: 'About Me',
    desc: 'Background in Information Systems at UPN Veteran Jakarta. Dual focus on IT Audit & Governance and Data Science.',
    shortDesc: 'Bio, Education & Background',
    iconSvg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
    )
  },
  Skills: {
    title: 'Core Competencies',
    desc: 'COBIT 2019, NIST CSF 2.0, ITIL, Python & Pandas, Scikit-Learn, SQL, RAG & AI Agents.',
    shortDesc: 'Frameworks, Tools & Tech',
    iconSvg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
    )
  },
  Projects: {
    title: 'Projects',
    desc: 'Heart Disease Prediction, Tangsel House Pricing, AI-Powered Onboarding Buddy, RME Cybersecurity Assessment.',
    shortDesc: 'ML, AI & Cybersecurity',
    iconSvg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
    )
  },
  Contact: {
    title: 'Get in Touch',
    desc: 'Connect via Email, GitHub, LinkedIn, Google Scholar, Kaggle, or Instagram.',
    shortDesc: 'Email, GitHub & Social',
    iconSvg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
    )
  }
};

function scrollToSection(item) {
  const id = SECTION_ANCHORS[item];
  if (!id) return;
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

export default function NavSection() {
  const [activeItem, setActiveItem] = useState('Home');
  const info = SECTION_DESCRIPTIONS[activeItem] || SECTION_DESCRIPTIONS.Home;

  return (
    <section id="toc" className="toc-section">
      <div className="toc-wheel-wrapper">
        <OptionWheel
          items={NAV_ITEMS}
          defaultSelected={0}
          onChange={(_index, item) => setActiveItem(item)}
          onItemClick={(_index, item) => scrollToSection(item)}
          activeColor="#F8FAFC"
          textColor="rgba(148, 163, 184, 0.5)"
          side="left"
          tilt={6}
          fontSize={2.5}
          spacing={2.2}
          blur={2.5}
          fade={0.35}
          smoothing={180}
          inset={60}
        />
      </div>

      {/* Right: Description panel — desktop full, mobile compact */}
      <div className="toc-info-panel" key={activeItem}>
        <span className="toc-info-icon">{info.iconSvg}</span>
        <h3 className="toc-info-title">{info.title}</h3>
        {/* Full description on desktop, short on mobile (CSS controlled) */}
        <p className="toc-info-desc toc-info-desc--full">{info.desc}</p>
        <p className="toc-info-desc toc-info-desc--short">{info.shortDesc}</p>
        <button
          className="toc-info-go"
          onClick={() => scrollToSection(activeItem)}
          aria-label={`Go to ${info.title}`}
        >
          Go to section
        </button>
      </div>
    </section>
  );
}
