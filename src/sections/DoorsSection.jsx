import { useEffect, useRef, useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { DOORS } from '../utils/data';

export default function DoorsSection({ mode, onOpenDoor }) {
  const [hoveredId, setHoveredId] = useState(null);
  const [openingId, setOpeningId] = useState(null);
  const [cursorVisible, setCursorVisible] = useState(false);

  const pillRef = useRef(null);
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef(0);

  useEffect(() => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    if (isCoarse) return undefined;

    const animate = () => {
      const c = currentPos.current;
      const t = targetPos.current;
      c.x += (t.x - c.x) * 0.18;
      c.y += (t.y - c.y) * 0.18;
      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px, 0) translate(-50%, -140%)`;
      }
      rafRef.current = window.requestAnimationFrame(animate);
    };

    if (cursorVisible) {
      rafRef.current = window.requestAnimationFrame(animate);
    }
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [cursorVisible]);

  const handlePointerMove = (e) => {
    targetPos.current = { x: e.clientX, y: e.clientY };
    if (!cursorVisible) {
      currentPos.current = { x: e.clientX, y: e.clientY };
    }
  };

  const handleSelectDoor = (doorId) => {
    if (openingId) return;
    setOpeningId(doorId);
    setCursorVisible(false);
    window.setTimeout(() => {
      onOpenDoor(doorId);
      setOpeningId(null);
    }, 340);
  };

  const activeDoor = DOORS.find((d) => d.id === hoveredId) || null;

  return (
    <section id="doors" className="doors-section" aria-labelledby="doors-heading">
      <div className="doors-header">
        <div>
          <p className="section-kicker">My work, one door per discipline</p>
          <h2 id="doors-heading" className="section-heading">
            Magic happens behind the doors
          </h2>
        </div>
        <p className="doors-header__note">
          {activeDoor
            ? activeDoor.tagline
            : 'Choose a door to enter curated audits, data science models, published research, and live web builds.'}
        </p>
      </div>

      <div
        className={`doors-wall${hoveredId ? ' has-hover' : ''}`}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => {
          setHoveredId(null);
          setCursorVisible(false);
        }}
      >
        {DOORS.map((door) => {
          const isHovered = hoveredId === door.id;
          const isOpening = openingId === door.id;
          const paint = mode === 'dark' ? door.doorColorDark : door.doorColorLight;

          return (
            <div
              key={door.id}
              className={`door-slot${isHovered ? ' is-hovered' : ''}${isOpening ? ' is-opening' : ''}`}
              style={{
                '--door-paint': paint,
                '--door-spill': door.spillRgb
              }}
            >
              <button
                type="button"
                className="door-trigger"
                aria-label={`Enter ${door.label} door — ${door.items.length} works`}
                onPointerEnter={(e) => {
                  targetPos.current = { x: e.clientX, y: e.clientY };
                  currentPos.current = { x: e.clientX, y: e.clientY };
                  setHoveredId(door.id);
                  setCursorVisible(true);
                }}
                onPointerLeave={() => {
                  setHoveredId(null);
                  setCursorVisible(false);
                }}
                onFocus={() => setHoveredId(door.id)}
                onBlur={() => setHoveredId(null)}
                onClick={() => handleSelectDoor(door.id)}
              >
                <span className="door-casing">
                  <span className="door-opening">
                    <span className="door-room-preview" aria-hidden="true">
                      <span>{door.items.length} items inside</span>
                    </span>

                    <span className="door-leaf">
                      <span className="door-panel" aria-hidden="true" />
                      <span className="door-plate">
                        <span className="door-plate__idx">{door.index}</span>
                        <span className="door-plate__title">{door.label}</span>
                      </span>

                      <span className="door-handle" aria-hidden="true">
                        <span className="door-rose">
                          <span className="door-lever" />
                        </span>
                        <span className="door-keyhole" />
                      </span>

                      <span className="door-meta">
                        <span>{door.items.length} works</span>
                        <FiArrowUpRight size={13} />
                      </span>
                    </span>
                  </span>
                </span>
                <span className="door-leak" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Floor reflection strip */}
      <div className="doors-floor" aria-hidden="true">
        <div className="doors-floor__spills">
          {DOORS.map((door) => (
            <div
              key={door.id}
              className={`door-spill-beam${hoveredId === door.id ? ' is-active' : ''}`}
              style={{ '--door-spill': door.spillRgb }}
            />
          ))}
        </div>
      </div>

      {/* Accessible caption cards below the doors */}
      <div className="doors-captions">
        {DOORS.map((door) => (
          <button
            key={door.id}
            type="button"
            className={`door-caption-card${hoveredId === door.id ? ' is-hovered' : ''}`}
            onMouseEnter={() => setHoveredId(door.id)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => handleSelectDoor(door.id)}
          >
            <span className="door-caption-card__title">
              {door.index} · {door.label}
            </span>
            <span className="door-caption-card__sub">{door.tagline}</span>
          </button>
        ))}
      </div>

      <div
        ref={pillRef}
        className={`door-cursor-pill${cursorVisible ? ' is-visible' : ''}`}
        aria-hidden="true"
      >
        Click to enter
      </div>
    </section>
  );
}

