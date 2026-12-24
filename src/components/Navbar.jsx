import { useEffect, useState } from 'react';
import { FiMenu, FiX, FiFileText, FiArrowUpRight } from 'react-icons/fi';
import { DOORS, PERSONAL_DATA } from '../utils/data';

function formatWibTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: PERSONAL_DATA.timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

export default function Navbar({ activeRoute, onNavigateHome, onOpenDoor, onOpenInquiry, onOpenCv }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [clock, setClock] = useState(formatWibTime);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const tick = window.setInterval(() => setClock(formatWibTime()), 20000);
    return () => window.clearInterval(tick);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const jumpTo = (sectionId) => {
    setMenuOpen(false);
    if (activeRoute !== 'home') {
      onNavigateHome(sectionId);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <header className={`nav-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="nav-inner">
          <a
            href="/home"
            className="nav-brand"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome('hero');
            }}
          >
            <span className="nav-brand-mark" aria-hidden="true">H</span>
            <span>{PERSONAL_DATA.shortName}</span>
          </a>

          <nav aria-label="Primary">
            <ul className="nav-links">
              <li>
                <a
                  href="/home"
                  className={`nav-link${activeRoute === 'home' ? ' is-active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    jumpTo('hero');
                  }}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/#doors"
                  className={`nav-link${activeRoute !== 'home' ? ' is-active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    jumpTo('doors');
                  }}
                >
                  Doors
                </a>
              </li>
              <li>
                <a
                  href="/#story"
                  className="nav-link"
                  onClick={(e) => {
                    e.preventDefault();
                    jumpTo('story');
                  }}
                >
                  Story
                </a>
              </li>
              <li>
                <button type="button" className="nav-link" onClick={onOpenInquiry}>
                  Contact
                </button>
              </li>
            </ul>
          </nav>

          <div className="nav-right">
            <div className="nav-clock" title="South Tangerang (WIB) local time">
              <span className="nav-clock-label">WIB</span>
              <span className="tnum">{clock}</span>
            </div>
            <button
              type="button"
              className="nav-menu-btn"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="nav-overlay"
            >
              <FiMenu size={16} aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Navigation Overlay */}
      <div
        id="nav-overlay"
        className={`nav-overlay${menuOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!menuOpen}
      >
        <div className="nav-overlay__top">
          <span className="nav-brand">
            <span className="nav-brand-mark" aria-hidden="true">H</span>
            <span>{PERSONAL_DATA.shortName}</span>
          </span>
          <button
            type="button"
            className="nav-menu-btn"
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
          >
            <FiX size={16} aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>

        <div className="nav-overlay__body">
          <ul className="nav-overlay__list">
            <li>
              <button
                type="button"
                className="nav-overlay__item"
                style={{ transitionDelay: '40ms' }}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => jumpTo('hero')}
              >
                <span className="nav-overlay__num">00</span>
                <span>Home</span>
              </button>
            </li>
            {DOORS.map((door, idx) => (
              <li key={door.id}>
                <button
                  type="button"
                  className="nav-overlay__item"
                  style={{ transitionDelay: `${85 + idx * 45}ms` }}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenDoor(door.id);
                  }}
                >
                  <span className="nav-overlay__num">{door.index}</span>
                  <span>{door.shortLabel}</span>
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                className="nav-overlay__item"
                style={{ transitionDelay: '265ms' }}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => jumpTo('story')}
              >
                <span className="nav-overlay__num">05</span>
                <span>My Story</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                className="nav-overlay__item"
                style={{ transitionDelay: '310ms' }}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => jumpTo('credentials')}
              >
                <span className="nav-overlay__num">06</span>
                <span>Credentials</span>
              </button>
            </li>
          </ul>

          <div className="nav-overlay__aside">
            <div>
              <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--subtle)' }}>Direct actions</p>
              <p style={{ margin: '0.35rem 0 0', fontSize: '1.05rem', fontWeight: 600 }}>
                {PERSONAL_DATA.availability}
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              <button
                type="button"
                className="btn-primary"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => {
                  setMenuOpen(false);
                  onOpenInquiry();
                }}
              >
                <span>Get in touch</span>
                <FiArrowUpRight size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn-outline"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => {
                  setMenuOpen(false);
                  onOpenCv();
                }}
              >
                <FiFileText size={15} aria-hidden="true" />
                <span>Resume / CV</span>
              </button>
            </div>
          </div>
        </div>

        <div className="nav-overlay__bottom">
          <span>{PERSONAL_DATA.location}</span>
          <span className="tnum">Local time {clock} WIB</span>
          <a href={`mailto:${PERSONAL_DATA.email}`} tabIndex={menuOpen ? 0 : -1}>
            {PERSONAL_DATA.email}
          </a>
        </div>
      </div>
    </>
  );
}

