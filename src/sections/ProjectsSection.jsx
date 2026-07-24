/**
 * ProjectsSection — Project Showcase via CircularGallery
 *
 * No glass frame — the 3D gallery looks best floating freely.
 */
import CircularGallery from '../components/CircularGallery';

const PROJECT_ITEMS = [
  {
    image: 'https://picsum.photos/seed/heartdisease/800/600',
    text: 'RME Cybersecurity Assessment'
  },
  {
    image: 'https://picsum.photos/seed/tangselhouse/800/600',
    text: 'Tangsel House Pricing'
  },
  {
    image: 'https://picsum.photos/seed/ngabers/800/600',
    text: "Ngabers Al-Qur'an"
  },
  {
    image: 'https://picsum.photos/seed/onboarding/800/600',
    text: 'AI-Powered Onboarding Buddy'
  },
  {
    image: 'https://picsum.photos/seed/rmecyber/800/600',
    text: 'Heart Disease Prediction'
  }
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="projects-section">
      <h2 className="projects-heading">Projects</h2>
      <div className="projects-gallery-wrapper">
        <CircularGallery
          items={PROJECT_ITEMS}
          bend={3}
          textColor="#F8FAFC"
          borderRadius={0.05}
        />
      </div>
    </section>
  );
}
