import { useCallback, useEffect, useState } from 'react';
import StarfieldCanvas from './components/StarfieldCanvas';
import PageLoader from './components/PageLoader';
import PullCord from './components/PullCord';
import Navbar from './components/Navbar';
import HeroSection from './sections/HeroSection';
import DoorsSection from './sections/DoorsSection';
import StorySection from './sections/StorySection';
import CredentialsSection from './sections/CredentialsSection';
import Footer from './sections/Footer';
import DoorDetailPage from './pages/DoorDetailPage';
import AbilityCardModal from './components/AbilityCardModal';
import InquiryModal from './components/InquiryModal';
import CvPreviewModal from './components/CvPreviewModal';
import { DOORS, PERSONAL_DATA } from './utils/data';

function resolveRouteFromPath(pathname) {
  const clean = pathname.replace(/\/+$/, '').replace(/^\/+/, '').toLowerCase();
  const match = DOORS.find((d) => d.slug === clean);
  return match ? match.id : 'home';
}

export default function App() {
  const [mode, setMode] = useState(() => {
    try {
      return document.documentElement.dataset.mode === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [route, setRoute] = useState(() => resolveRouteFromPath(window.location.pathname));
  const [transitionDoor, setTransitionDoor] = useState(null);
  const [abilityOpen, setAbilityOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);

  const applyMode = useCallback((nextMode) => {
    document.documentElement.dataset.mode = nextMode;
    try {
      localStorage.setItem('hasan-sr-theme', nextMode);
    } catch {
      // Ignore storage errors
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', nextMode === 'dark' ? '#050914' : '#EEF3FB');
    setMode(nextMode);
  }, []);

  const toggleMode = useCallback(() => {
    const next = mode === 'dark' ? 'light' : 'dark';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced && typeof document.startViewTransition === 'function') {
      document.startViewTransition(() => {
        applyMode(next);
      });
    } else {
      applyMode(next);
    }
  }, [mode, applyMode]);

  // Keep browser tab title consistent with requested "Hasan SR"
  useEffect(() => {
    const door = DOORS.find((d) => d.id === route);
    document.title = door ? `${PERSONAL_DATA.tabTitle} — ${door.shortLabel}` : PERSONAL_DATA.tabTitle;
  }, [route]);

  // Handle browser back / forward buttons
  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRouteFromPath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateHome = useCallback((sectionId) => {
    if (window.location.pathname !== '/home' && window.location.pathname !== '/') {
      window.history.pushState({}, '', '/home');
    }
    setRoute('home');
    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const openDoor = useCallback((doorId) => {
    const door = DOORS.find((d) => d.id === doorId);
    if (!door) return;
    setTransitionDoor(door);
    window.setTimeout(() => {
      if (window.location.pathname !== `/${door.slug}`) {
        window.history.pushState({}, '', `/${door.slug}`);
      }
      setRoute(door.id);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 240);
    window.setTimeout(() => {
      setTransitionDoor(null);
    }, 620);
  }, []);

  const activeDoor = DOORS.find((d) => d.id === route) || null;

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <StarfieldCanvas mode={mode} />
      <PageLoader />
      <PullCord mode={mode} onToggle={toggleMode} />

      <div className="app-root">
        <Navbar
          activeRoute={route}
          onNavigateHome={navigateHome}
          onOpenDoor={openDoor}
          onOpenInquiry={() => setInquiryOpen(true)}
          onOpenCv={() => setCvOpen(true)}
        />

        {activeDoor ? (
          <DoorDetailPage
            door={activeDoor}
            onBack={() => navigateHome('doors')}
            onSwitchDoor={openDoor}
          />
        ) : (
          <main id="main">
            <HeroSection
              onOpenCard={() => setAbilityOpen(true)}
              onOpenInquiry={() => setInquiryOpen(true)}
              onOpenCv={() => setCvOpen(true)}
            />
            <DoorsSection mode={mode} onOpenDoor={openDoor} />
            <StorySection />
            <CredentialsSection onOpenCv={() => setCvOpen(true)} />
          </main>
        )}

        <Footer
          onNavigateHome={navigateHome}
          onOpenDoor={openDoor}
          onOpenInquiry={() => setInquiryOpen(true)}
          onOpenCv={() => setCvOpen(true)}
        />
      </div>

      {/* Door walk-through transition overlay */}
      <div
        className={`door-transition${transitionDoor ? ' is-active' : ''}`}
        aria-hidden="true"
      >
        {transitionDoor && (
          <>
            <div
              className="door-transition__glow"
              style={{
                background: `radial-gradient(circle, ${transitionDoor.accentHex}88 0%, transparent 68%)`
              }}
            />
            <div className="door-transition__label">
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: transitionDoor.accentHex }}>
                Entering Door {transitionDoor.index}
              </span>
              <h3>{transitionDoor.label}</h3>
            </div>
          </>
        )}
      </div>

      <AbilityCardModal
        isOpen={abilityOpen}
        onClose={() => setAbilityOpen(false)}
        onOpenCv={() => setCvOpen(true)}
      />
      <InquiryModal isOpen={inquiryOpen} onClose={() => setInquiryOpen(false)} />
      <CvPreviewModal isOpen={cvOpen} onClose={() => setCvOpen(false)} />
    </>
  );
}
