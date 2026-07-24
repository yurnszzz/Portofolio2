import ProfileCard from '../components/ProfileCard';
import BlurText from '../components/BlurText';
import { PERSONAL_DATA } from '../utils/data';
import { IoSchool, IoShieldCheckmark, IoBarChart, IoDocumentText, IoBusiness } from 'react-icons/io5';

const BIO_HIGHLIGHTS = [
  {
    icon: <IoSchool />,
    label: '// Education',
    text: 'Information Systems @ UPN "Veteran" Jakarta (GPA: 3.91 / 4.00)'
  },
  {
    icon: <IoShieldCheckmark />,
    label: '// Audit & Risk Focus',
    text: 'NIST CSF 2.0, NIST SP 800-30, COBIT 2019, OCTAVE Allegro, Webqual 4.0, ITIL v3/v4, Intro ISO 27001'
  },
  {
    icon: <IoBarChart />,
    label: '// Data Analytics',
    text: 'Python (Pandas, Scikit-learn), SQL, Machine Learning & Deep Learning Fundamentals'
  },
  {
    icon: <IoDocumentText />,
    label: '// Academic Research & Publications',
    text: 'First Author for 3 Peer-Reviewed Journal Papers & 1 National Conference Proceeding'
  },
  {
    icon: <IoBusiness />,
    label: '// Leadership',
    text: 'President of BSO Ar-Risalah FIK UPNVJ (Governing 4 Depts & 19 Work Programs)'
  }
];

export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="glass-frame about-glass">
        {/* Terminal Header */}
        <div className="terminal-header">
          <span className="terminal-prompt">$ cat about_me.md</span>
          <div className="about-header">
            <BlurText
              text="About Me"
              delay={100}
              animateBy="words"
              direction="top"
              stepDuration={0.4}
              className="section-title terminal-title"
              animationFrom={{ filter: 'blur(12px)', opacity: 0, y: 20 }}
              animationTo={[{ filter: 'blur(0px)', opacity: 1, y: 0 }]}
            />
            <div className="section-title-line" />
          </div>
        </div>

        <div className="about-content">
          {/* Left: Interactive ProfileCard */}
          <div className="about-card-wrapper">
            <ProfileCard
              avatarUrl="/Photo_Profile.png"
              iconUrl="/iconpattern.png"
              name={PERSONAL_DATA.shortName}
              title="IT Audit, Risk & Data Scientist"
              handle="yurnsz"
              status="Open to opportunities"
              contactText="Contact"
              showUserInfo={true}
              enableTilt={true}
              behindGlowEnabled={true}
              behindGlowColor="rgba(14, 165, 233, 0.4)"
              behindGlowSize="50%"
              innerGradient="linear-gradient(145deg, rgba(30,58,138,0.4) 0%, rgba(2,6,23,0.8) 100%)"
            />
          </div>

          {/* Right: Bio Details & Data */}
          <div className="about-bio">
            <BlurText
              text={PERSONAL_DATA.about.headline}
              delay={60}
              animateBy="words"
              direction="top"
              stepDuration={0.3}
              className="about-tagline"
              animationFrom={{ filter: 'blur(8px)', opacity: 0, y: 15 }}
              animationTo={[{ filter: 'blur(0px)', opacity: 1, y: 0 }]}
            />

            <BlurText
              text={PERSONAL_DATA.about.bio}
              delay={40}
              animateBy="words"
              direction="top"
              stepDuration={0.25}
              className="about-description"
              animationFrom={{ filter: 'blur(8px)', opacity: 0, y: 12 }}
              animationTo={[{ filter: 'blur(0px)', opacity: 1, y: 0 }]}
            />

            {/* Bio Highlights */}
            <div className="about-highlights">
              {BIO_HIGHLIGHTS.map((item, i) => (
                <div key={i} className="about-highlight-item">
                  <span className="about-highlight-icon">{item.icon}</span>
                  <div className="about-highlight-content">
                    <span className="about-highlight-label code-style-label">{item.label}</span>
                    <span className="about-highlight-text">{item.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
