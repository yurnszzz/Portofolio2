import BlurText from '../components/BlurText';

/**
 * ContactSection — Get in Touch with liquid glass frame
 *
 * Premium glassmorphism design with grid-based contact links & developer terminal style.
 */

const CONTACT_LINKS = [
  {
    label: '// Email',
    href: 'mailto:hasanshofiyyur@gmail.com',
    detail: 'hasanshofiyyur@gmail.com',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
    )
  },
  {
    label: '// GitHub',
    href: 'https://github.com/yurnszzz',
    detail: '@yurnszzz',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
    )
  },
  {
    label: '// LinkedIn',
    href: 'https://www.linkedin.com/in/hasan-shofiyyur-rahman-b03340320/',
    detail: 'Hasan Shofiyyur Rahman',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
    )
  },
  {
    label: '// Scholar',
    href: 'https://scholar.google.com/citations?user=eWdyj7kAAAAJ&hl=id',
    detail: 'Research & Publications',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 100 14 7 7 0 000-14z"/></svg>
    )
  },
  {
    label: '// Kaggle',
    href: 'https://www.kaggle.com/hasansr',
    detail: 'ML Competitions',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M18.825 23.859c-.022.092-.117.141-.281.141h-3.139c-.187 0-.351-.082-.492-.248l-5.178-6.589-1.448 1.374v5.111c0 .235-.117.352-.351.352H5.505c-.236 0-.354-.117-.354-.352V.353c0-.233.118-.353.354-.353h2.431c.234 0 .351.12.351.353v14.343l6.203-6.272c.165-.165.33-.246.495-.246h3.239c.144 0 .236.06.281.18.046.149.034.238-.036.27l-6.555 6.344 6.836 8.507c.095.104.117.208.075.328z"/></svg>
    )
  },
  {
    label: '// Instagram',
    href: 'https://www.instagram.com/yurnsz?igsh=azExeXcwOTBpZTZt',
    detail: '@yurnsz',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
    )
  }
];

export default function ContactSection() {
  return (
    <footer id="contact" className="contact-section">
      <div className="glass-frame contact-glass">
        {/* Terminal Header */}
        <div className="terminal-header">
          <span className="terminal-prompt">$ ping -c 4 hasan.dev</span>
          <div className="contact-header">
            <BlurText
              text="Get in Touch"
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

        <p className="contact-tagline">
          Open for collaborations, research opportunities, and professional connections.
        </p>

        {/* Links Grid */}
        <div className="contact-grid">
          {CONTACT_LINKS.map((link, i) => (
            <a
              key={i}
              href={link.href}
              target={link.href.startsWith('mailto:') ? undefined : '_blank'}
              rel={link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
              className="contact-card"
              aria-label={link.label}
            >
              <span className="contact-card-icon">{link.icon}</span>
              <span className="contact-card-label code-style-card-label">{link.label}</span>
              <span className="contact-card-detail">{link.detail}</span>
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="contact-copyright">
          // © {new Date().getFullYear()} Hasan Shofiyyur Rahman. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
