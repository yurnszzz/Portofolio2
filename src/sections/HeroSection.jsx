import { FiArrowDown, FiArrowUpRight, FiFileText } from 'react-icons/fi';
import FlipCalendar from '../components/FlipCalendar';
import PortraitReveal from '../components/PortraitReveal';
import { PERSONAL_DATA } from '../utils/data';

export default function HeroSection({ onOpenCard, onOpenInquiry, onOpenCv }) {
  const scrollToDoors = () => {
    const el = document.getElementById('doors');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="hero" className="hero" aria-label="Introduction">
      <div className="hero__grid">
        <div className="hero__copy">
          <div className="hero__status-pill">
            <span className="hero__status-pulse" aria-hidden="true" />
            <span>{PERSONAL_DATA.availability}</span>
          </div>

          <h1 className="hero__title">
            Hi, I&apos;m {PERSONAL_DATA.shortName}.
            <span className="hero__title-row">
              <span>I am an</span>
              <FlipCalendar />
            </span>
          </h1>

          <p className="hero__bio">{PERSONAL_DATA.about.bio}</p>

          <div className="hero__actions">
            <button type="button" className="btn-primary" onClick={onOpenInquiry}>
              <span>Get in touch</span>
              <FiArrowUpRight size={16} aria-hidden="true" />
            </button>
            <button type="button" className="btn-outline" onClick={scrollToDoors}>
              <span>See my work</span>
            </button>
            <button type="button" className="btn-ghost-sm" onClick={onOpenCv}>
              <FiFileText size={14} aria-hidden="true" />
              <span>Resume / CV</span>
            </button>
          </div>
        </div>

        <PortraitReveal onOpenCard={onOpenCard} />
      </div>

      <div className="hero__bar">
        <div className="hero__bar-inner">
          <span>{PERSONAL_DATA.subRole}</span>
          <span>{PERSONAL_DATA.location}</span>
          <button type="button" className="hero__scroll-btn" onClick={scrollToDoors}>
            <span>Scroll to explore</span>
            <FiArrowDown size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

