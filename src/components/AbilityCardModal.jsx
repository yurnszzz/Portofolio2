import { useEffect, useRef, useState } from 'react';
import { FiX, FiRotateCw, FiFileText, FiGithub, FiLinkedin } from 'react-icons/fi';
import { SiGooglescholar } from 'react-icons/si';
import { ABILITY_BACK, ABILITY_STATS, PERSONAL_DATA } from '../utils/data';

export default function AbilityCardModal({ isOpen, onClose, onOpenCv }) {
  const [flipped, setFlipped] = useState(false);
  const tiltRef = useRef(null);
  const targetRef = useRef({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const currentRef = useRef({ rx: 0, ry: 0, gx: 50, gy: 50 });

  useEffect(() => {
    if (!isOpen) {
      setFlipped(false);
      return undefined;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    let rafId = 0;
    const animate = () => {
      const c = currentRef.current;
      const t = targetRef.current;
      c.rx += (t.rx - c.rx) * 0.14;
      c.ry += (t.ry - c.ry) * 0.14;
      c.gx += (t.gx - c.gx) * 0.14;
      c.gy += (t.gy - c.gy) * 0.14;

      if (tiltRef.current) {
        tiltRef.current.style.transform = `rotateX(${c.rx.toFixed(2)}deg) rotateY(${c.ry.toFixed(2)}deg)`;
        tiltRef.current.style.setProperty('--gx', `${c.gx.toFixed(1)}%`);
        tiltRef.current.style.setProperty('--gy', `${c.gy.toFixed(1)}%`);
      }
      rafId = window.requestAnimationFrame(animate);
    };
    rafId = window.requestAnimationFrame(animate);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.cancelAnimationFrame(rafId);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    targetRef.current = {
      rx: (0.5 - py) * 18,
      ry: (px - 0.5) * 20,
      gx: px * 100,
      gy: py * 100
    };
  };

  const handleLeave = () => {
    targetRef.current = { rx: 0, ry: 0, gx: 50, gy: 50 };
  };

  return (
    <div className="modal-scrim" role="dialog" aria-modal="true" aria-label="Hasan SR Ability Card" onClick={onClose}>
      <div className="ability-stage" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            color: '#EDF3FF'
          }}
        >
          <span style={{ fontSize: '0.84rem', fontWeight: 500, opacity: 0.85 }}>
            Move to tilt · click card to flip
          </span>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close ability card">
            <FiX size={17} />
          </button>
        </div>

        <div
          className="ability-card-wrap"
          style={{ transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
          onPointerMove={handleMove}
          onPointerLeave={handleLeave}
          onClick={() => setFlipped((prev) => !prev)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setFlipped((prev) => !prev);
            }
          }}
          aria-label={flipped ? 'Flip ability card to front' : 'Flip ability card to back'}
        >
          <div ref={tiltRef} className="ability-card-tilt">
            {/* FRONT FACE */}
            <div className="ability-face">
              <div className="ability-foil" aria-hidden="true" />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 2 }}>
                <div>
                  <div style={{ fontSize: '0.72rem', color: '#7DD3FC', fontFamily: 'var(--font-mono)' }}>
                    UPNVJ · GPA 3.91
                  </div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
                    {PERSONAL_DATA.shortName}
                  </div>
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    padding: '0.24rem 0.6rem',
                    borderRadius: '999px',
                    border: '1px solid rgba(125,211,252,0.4)',
                    background: 'rgba(56,189,248,0.14)',
                    color: '#BAE6FD'
                  }}
                >
                  ID-04
                </span>
              </div>

              <div className="ability-front-window">
                <img src="/assets/hero-portrait.png" alt="Hasan Shofiyyur Rahman portrait" />
              </div>

              <div className="ability-stats" style={{ position: 'relative', zIndex: 2 }}>
                {ABILITY_STATS.map((st) => (
                  <div key={st.label} className="ability-stat">
                    <span>{st.label}</span>
                    <strong className="tnum">{st.score}</strong>
                  </div>
                ))}
              </div>
            </div>

            {/* BACK FACE */}
            <div className="ability-face ability-face--back">
              <div className="ability-foil" aria-hidden="true" />
              <div style={{ position: 'relative', zIndex: 2 }}>
                <div style={{ fontSize: '0.72rem', color: '#7DD3FC', fontFamily: 'var(--font-mono)' }}>
                  PROFILE DOSSIER
                </div>
                <h3 style={{ margin: '0.3rem 0 0', fontSize: '1.3rem', fontWeight: 700 }}>
                  {PERSONAL_DATA.name}
                </h3>
                <p style={{ margin: '0.25rem 0 0', fontSize: '0.82rem', color: '#A5BBE0' }}>
                  {ABILITY_BACK.education}
                </p>
              </div>

              <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div style={{ padding: '0.75rem', borderRadius: '0.85rem', background: 'rgba(147,197,253,0.08)', border: '1px solid rgba(147,197,253,0.16)' }}>
                  <div style={{ fontSize: '0.7rem', color: '#7DD3FC', fontFamily: 'var(--font-mono)' }}>ACADEMIC &amp; RESEARCH</div>
                  <div style={{ fontSize: '0.84rem', marginTop: '0.2rem', fontWeight: 600 }}>GPA {ABILITY_BACK.gpa}</div>
                  <div style={{ fontSize: '0.78rem', color: '#B8CBE8', marginTop: '0.2rem' }}>{ABILITY_BACK.publicationsSummary}</div>
                </div>

                <div style={{ padding: '0.75rem', borderRadius: '0.85rem', background: 'rgba(147,197,253,0.08)', border: '1px solid rgba(147,197,253,0.16)' }}>
                  <div style={{ fontSize: '0.7rem', color: '#7DD3FC', fontFamily: 'var(--font-mono)' }}>LEADERSHIP</div>
                  <div style={{ fontSize: '0.8rem', color: '#DCE7FA', marginTop: '0.2rem' }}>{ABILITY_BACK.leadership}</div>
                </div>

                <div>
                  <div style={{ fontSize: '0.7rem', color: '#7DD3FC', fontFamily: 'var(--font-mono)', marginBottom: '0.45rem' }}>CORE FRAMEWORKS</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                    {ABILITY_BACK.frameworks.map((fw) => (
                      <span
                        key={fw}
                        style={{
                          fontSize: '0.72rem',
                          padding: '0.22rem 0.55rem',
                          borderRadius: '999px',
                          background: 'rgba(56,189,248,0.12)',
                          border: '1px solid rgba(125,211,252,0.28)',
                          color: '#E0F2FE'
                        }}
                      >
                        {fw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div
                style={{ position: 'relative', zIndex: 2, display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  className="btn-ghost-sm"
                  style={{ color: '#EDF3FF', borderColor: 'rgba(186,230,253,0.35)', background: 'rgba(56,189,248,0.16)' }}
                  onClick={() => {
                    onClose();
                    onOpenCv();
                  }}
                >
                  <FiFileText size={13} /> CV
                </button>
                <a
                  href={PERSONAL_DATA.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-sm"
                  style={{ color: '#EDF3FF', borderColor: 'rgba(186,230,253,0.24)' }}
                >
                  <FiGithub size={13} /> GitHub
                </a>
                <a
                  href={PERSONAL_DATA.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-sm"
                  style={{ color: '#EDF3FF', borderColor: 'rgba(186,230,253,0.24)' }}
                >
                  <FiLinkedin size={13} /> LinkedIn
                </a>
                <a
                  href={PERSONAL_DATA.socials.googleScholar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-sm"
                  style={{ color: '#EDF3FF', borderColor: 'rgba(186,230,253,0.24)' }}
                >
                  <SiGooglescholar size={13} /> Scholar
                </a>
              </div>
            </div>
          </div>
        </div>

        <button type="button" className="btn-outline" onClick={() => setFlipped((prev) => !prev)}>
          <FiRotateCw size={15} aria-hidden="true" />
          <span>{flipped ? 'Show front' : 'Flip card'}</span>
        </button>
      </div>
    </div>
  );
}

