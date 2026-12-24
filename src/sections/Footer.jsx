import { useEffect, useState } from 'react';
import { FiArrowUp, FiArrowUpRight, FiFileText } from 'react-icons/fi';
import { DOORS, PERSONAL_DATA } from '../utils/data';

export default function Footer({ onNavigateHome, onOpenDoor, onOpenInquiry, onOpenCv }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer id="contact" className="site-footer">
        <div className="shell">
          <div className="footer-cta">
            <p className="section-kicker">{PERSONAL_DATA.availability}</p>
            <h2 className="footer-cta__title">Let&apos;s build something trustworthy together.</h2>
            <p className="footer-cta__desc">
              Open for IT Audit, Technology Risk, Governance, Data Science collaborations, research
              partnerships, and select web development builds.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <button type="button" className="btn-primary" onClick={onOpenInquiry}>
                <span>Get in touch</span>
                <FiArrowUpRight size={16} aria-hidden="true" />
              </button>
              <button type="button" className="btn-outline" onClick={onOpenCv}>
                <FiFileText size={15} aria-hidden="true" />
                <span>View Resume / CV</span>
              </button>
            </div>
          </div>

          <div className="footer-cols">
            <div className="footer-col">
              <h4>Doors</h4>
              <ul>
                {DOORS.map((door) => (
                  <li key={door.id}>
                    <button type="button" onClick={() => onOpenDoor(door.id)}>
                      {door.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h4>Navigate</h4>
              <ul>
                <li>
                  <button type="button" onClick={() => onNavigateHome('hero')}>
                    Home
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigateHome('story')}>
                    My Story
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigateHome('credentials')}>
                    Credentials
                  </button>
                </li>
                <li>
                  <button type="button" onClick={onOpenInquiry}>
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Connect</h4>
              <ul>
                <li>
                  <a href={`mailto:${PERSONAL_DATA.email}`}>{PERSONAL_DATA.email}</a>
                </li>
                <li>
                  <a href={PERSONAL_DATA.socials.github} target="_blank" rel="noopener noreferrer">
                    GitHub (@yurnszzz)
                  </a>
                </li>
                <li>
                  <a href={PERSONAL_DATA.socials.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={PERSONAL_DATA.socials.googleScholar} target="_blank" rel="noopener noreferrer">
                    Google Scholar
                  </a>
                </li>
                <li>
                  <a href={PERSONAL_DATA.socials.kaggle} target="_blank" rel="noopener noreferrer">
                    Kaggle
                  </a>
                </li>
                <li>
                  <a href={PERSONAL_DATA.socials.instagram} target="_blank" rel="noopener noreferrer">
                    Instagram (@yurnsz)
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-watermark" aria-hidden="true">
          {PERSONAL_DATA.shortName}
        </div>

        <div className="shell">
          <div className="footer-bottom">
            <span>
              &copy; {new Date().getFullYear()} {PERSONAL_DATA.name}
            </span>
            <span>{PERSONAL_DATA.location}</span>
            <button type="button" className="btn-ghost-sm" onClick={scrollTop}>
              <span>Back to top</span>
              <FiArrowUp size={13} aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>

      <button
        type="button"
        className={`back-top${showTop ? ' is-visible' : ''}`}
        onClick={scrollTop}
        aria-label="Back to top"
      >
        <FiArrowUp size={14} aria-hidden="true" />
        <span>Top</span>
      </button>
    </>
  );
}

