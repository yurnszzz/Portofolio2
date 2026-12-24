import { FiArrowLeft, FiArrowUpRight } from 'react-icons/fi';
import { DOORS } from '../utils/data';

export default function DoorDetailPage({ door, onBack, onSwitchDoor }) {
  return (
    <main id="main" className="door-page">
      <div className="shell">
        <div className="door-page__top">
          <button type="button" className="btn-outline" onClick={onBack}>
            <FiArrowLeft size={16} aria-hidden="true" />
            <span>Back to the doors</span>
          </button>

          <div className="door-switcher" role="navigation" aria-label="Switch portfolio door">
            {DOORS.map((d) => (
              <button
                key={d.id}
                type="button"
                className={`door-switch-pill${d.id === door.id ? ' is-active' : ''}`}
                onClick={() => onSwitchDoor(d.id)}
              >
                {d.shortLabel}
              </button>
            ))}
          </div>
        </div>

        <header className="door-page__intro">
          <p className="section-kicker" style={{ color: door.accentHex }}>
            Door {door.index} · {door.items.length} selected works
          </p>
          <h1 className="section-heading">{door.label}</h1>
          <p className="door-page__desc">{door.description}</p>
        </header>

        <section className="showcase-stack" aria-label={`${door.label} items`}>
          {door.items.map((item, idx) => (
            <article key={item.id} className={`showcase-card${idx % 2 === 1 ? ' is-flip' : ''}`}>
              <div className="showcase-card__media">
                {item.coverImage ? (
                  <img
                    src={item.coverImage}
                    alt={item.title}
                    className="showcase-card__img"
                    loading={idx < 2 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                ) : (
                  <div
                    className="showcase-poster"
                    style={{
                      background: `radial-gradient(circle at 80% 20%, ${item.visualAccent.palette[2]}44, transparent 58%), linear-gradient(145deg, ${item.visualAccent.palette[0]} 0%, ${item.visualAccent.palette[1]} 100%)`
                    }}
                  >
                    <span className="showcase-poster__metric">{item.visualAccent.metric}</span>
                    <div>
                      <div className="showcase-poster__code">{item.visualAccent.code}</div>
                      <div className="showcase-poster__label">{item.visualAccent.label}</div>
                    </div>
                  </div>
                )}
              </div>

              <div className="showcase-card__body">
                <div className="showcase-card__meta">
                  <span className="showcase-card__kind" style={{ color: door.accentHex }}>
                    {item.kind}
                  </span>
                  <span className="showcase-card__period tnum">{item.period}</span>
                </div>

                <h2 className="showcase-card__title">{item.title}</h2>
                <p className="showcase-card__subtitle">{item.subtitle}</p>
                {item.authors && <p className="showcase-card__authors">{item.authors}</p>}
                <p className="showcase-card__desc">{item.description}</p>

                <div className="showcase-tags">
                  {item.tags.map((tag) => (
                    <span key={tag} className="showcase-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="showcase-actions">
                  {item.actions.map((action) => (
                    <a
                      key={action.label}
                      href={action.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={action.primary ? 'btn-primary' : 'btn-outline'}
                    >
                      <span>{action.label}</span>
                      <FiArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}

