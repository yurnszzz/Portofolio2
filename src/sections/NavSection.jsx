/**
 * NavSection — Site Navigation via OptionWheel
 *
 * Per CLAUDE.md §12.3: OptionWheel is repurposed as the site's primary
 * navigation. onChange scrolls to each section's anchor.
 */
import OptionWheel from '../components/OptionWheel';

const NAV_ITEMS = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

const SECTION_ANCHORS = {
  Home: 'hero',
  About: 'about',
  Skills: 'skills',
  Projects: 'projects',
  Contact: 'contact'
};

function scrollToSection(item) {
  const id = SECTION_ANCHORS[item];
  if (!id) return;
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

export default function NavSection() {
  return (
    <nav id="nav" className="nav-section" aria-label="Site navigation">
      <OptionWheel
        items={NAV_ITEMS}
        defaultSelected={0}
        onChange={(_index, item) => scrollToSection(item)}
        activeColor="#38BDF8"
        textColor="#475569"
        side="left"
        tilt={6}
        fontSize={2}
        spacing={1.6}
        blur={1.5}
        fade={0.3}
        smoothing={180}
        inset={40}
      />
    </nav>
  );
}
