import { useEffect, useRef, useState } from 'react';
import { STORY_CHAPTERS } from '../utils/data';

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

export default function StorySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef([]);

  // Pure IntersectionObserver tracking — zero scroll-event layout thrashing for silky 60fps
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        let bestEntry = null;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!bestEntry || entry.intersectionRatio > bestEntry.intersectionRatio) {
              bestEntry = entry;
            }
          }
        }
        if (bestEntry) {
          const idx = Number(bestEntry.target.dataset.index);
          if (!Number.isNaN(idx)) setActiveIndex(idx);
        }
      },
      {
        rootMargin: '-32% 0px -38% 0px',
        threshold: [0.15, 0.35, 0.6]
      }
    );

    const nodes = itemRefs.current;
    nodes.forEach((node) => {
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  const active = STORY_CHAPTERS[activeIndex] || STORY_CHAPTERS[0];
  const yearDigits = active.year.split('');

  return (
    <section id="story" className="story-section" aria-labelledby="story-heading">
      <div
        className="story-ambient"
        style={{
          background: `radial-gradient(ellipse 52% 46% at 22% 38%, rgba(${active.glowColor}, 0.24), transparent 72%)`
        }}
        aria-hidden="true"
      />

      <div className="story-grid">
        {/* Sticky Left Column: Title + Mechanical 4-digit Year Odometer */}
        <div className="story-sticky">
          <div>
            <p className="section-kicker">My story</p>
            <h2 id="story-heading" className="section-heading">
              Let&apos;s go back in time.
            </h2>
          </div>

          <div className="odometer" aria-label={`Year ${active.year}`}>
            {yearDigits.map((digit, colIdx) => (
              <span key={colIdx} className="odometer__col" aria-hidden="true">
                <span className="odometer__strip" style={{ '--digit': Number(digit) }}>
                  {DIGITS.map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </span>
              </span>
            ))}
          </div>

          <div className="story-meta">
            <span className="story-count tnum">
              <strong>{String(activeIndex + 1).padStart(2, '0')}</strong> /{' '}
              {String(STORY_CHAPTERS.length).padStart(2, '0')}
            </span>
            <span className="story-when">{active.period}</span>
          </div>

          <p style={{ margin: 0, maxWidth: '24rem', fontSize: '0.9rem', color: 'var(--muted)' }}>
            {active.organization}
          </p>
        </div>

        {/* Right Column: Natural Flow Chapters + CSS Sticky Dot on Rail */}
        <div className="story-track">
          <div className="story-rail" aria-hidden="true" />
          <div className="story-dot-sticky" aria-hidden="true">
            <span className="story-dot" />
          </div>

          <div className="story-list">
            {STORY_CHAPTERS.map((chapter, idx) => (
              <article
                key={chapter.id}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                data-index={idx}
                className={`story-chapter${idx === activeIndex ? ' is-active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                <div className="story-chapter__top">
                  <span className="story-chapter__period tnum">{chapter.period}</span>
                  <span className="story-chapter__cat">{chapter.category}</span>
                </div>
                <h3 className="story-chapter__role">{chapter.role}</h3>
                <p className="story-chapter__org">{chapter.organization}</p>
                {chapter.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="story-chapter__text">
                    {p}
                  </p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

