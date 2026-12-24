import { useEffect, useState } from 'react';
import { DOORS, PERSONAL_DATA } from '../utils/data';

const SESSION_KEY = 'hasan-sr-loader-seen';

export default function PageLoader({ onDone }) {
  const [shouldShow] = useState(() => {
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      return sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return false;
    }
  });
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!shouldShow) {
      onDone?.();
      return undefined;
    }

    const duration = 900;
    const start = performance.now();
    let rafId = 0;
    let leaveTimer = 0;

    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        try {
          sessionStorage.setItem(SESSION_KEY, '1');
        } catch {
          // Ignore storage errors
        }
        setLeaving(true);
        leaveTimer = window.setTimeout(() => {
          onDone?.();
        }, 720);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(leaveTimer);
    };
  }, [shouldShow, onDone]);

  if (!shouldShow) return null;

  return (
    <div className={`loader${leaving ? ' is-leaving' : ''}`} aria-hidden="true">
      <div className="loader__bars">
        {DOORS.map((door, idx) => (
          <div
            key={door.id}
            className="loader__bar"
            style={{
              background: door.doorColorLight,
              transform: `scaleY(${Math.min(1, Math.max(0, (progress - idx * 14) / 48))})`
            }}
          />
        ))}
      </div>

      <div className="loader__top">
        <span className="loader__brand">{PERSONAL_DATA.shortName}</span>
        <div className="loader__disciplines">
          {DOORS.map((door) => (
            <span key={door.id}>{door.shortLabel}</span>
          ))}
        </div>
      </div>

      <div className="loader__bottom">
        <span className="loader__caption">Opening up the work</span>
        <span className="loader__count tnum">{String(progress).padStart(3, '0')}</span>
      </div>
    </div>
  );
}

