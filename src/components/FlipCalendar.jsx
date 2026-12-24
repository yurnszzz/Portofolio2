import { useEffect, useRef, useState } from 'react';
import { FLIP_ROLES } from '../utils/data';

export default function FlipCalendar() {
  const [index, setIndex] = useState(0);
  const [flipping, setFlipping] = useState(false);
  const [calWidth, setCalWidth] = useState('9.2em');
  const measureRef = useRef(null);

  const count = FLIP_ROLES.length;
  const current = FLIP_ROLES[index];
  const next = FLIP_ROLES[(index + 1) % count];
  const ringCount = 8;

  useEffect(() => {
    const measure = () => {
      const el = measureRef.current;
      if (!el) return;
      const fs = parseFloat(getComputedStyle(el).fontSize) || 32;
      let maxW = 0;
      for (const word of FLIP_ROLES) {
        el.textContent = word;
        maxW = Math.max(maxW, el.getBoundingClientRect().width);
      }
      const widthEm = maxW / fs + 1.05;
      setCalWidth(`${widthEm.toFixed(2)}em`);
    };

    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let flipTimer = 0;
    const interval = window.setInterval(() => {
      if (document.hidden) return;
      if (reduced) {
        setIndex((prev) => (prev + 1) % count);
        return;
      }
      setFlipping(true);
      flipTimer = window.setTimeout(() => {
        setIndex((prev) => (prev + 1) % count);
        setFlipping(false);
      }, 940);
    }, 2800);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(flipTimer);
    };
  }, [count]);

  const formatNum = (i) => `${String(i + 1).padStart(2, '0')} / ${String(count).padStart(2, '0')}`;

  return (
    <span className="cal" style={{ '--cal-w': calWidth }} aria-live="polite">
      <span ref={measureRef} className="cal__measure" aria-hidden="true" />
      <span className="cal__body">
        <span className="cal__rings" aria-hidden="true">
          {Array.from({ length: ringCount }, (_, i) => (
            <i key={i} />
          ))}
        </span>

        {/* Underneath next page revealed as the top leaf flips over */}
        <span className="cal__page" aria-hidden="true">
          <span className="cal__holes">
            {Array.from({ length: ringCount }, (_, i) => (
              <i key={i} />
            ))}
          </span>
          <span className="cal__word">{flipping ? next : current}</span>
          <span className="cal__no tnum">{formatNum(flipping ? (index + 1) % count : index)}</span>
        </span>

        {/* Flipping top leaf */}
        <span className={`cal__leaf${flipping ? ' is-flipping' : ''}`}>
          <span className="cal__page">
            <span className="cal__holes" aria-hidden="true">
              {Array.from({ length: ringCount }, (_, i) => (
                <i key={i} />
              ))}
            </span>
            <span className="cal__word">{current}</span>
            <span className="cal__no tnum">{formatNum(index)}</span>
          </span>
        </span>
      </span>
    </span>
  );
}

