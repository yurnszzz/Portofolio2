import BlurText from '../components/BlurText';
import { EXPERIENCES } from '../utils/data';

export default function ExperienceSection() {
  return (
    <section id="experience" className="experience-section">
      <div className="glass-frame experience-glass">
        {/* Terminal/Git Header */}
        <div className="terminal-header">
          <span className="terminal-prompt">$ git log --oneline --stat</span>
          <div className="about-header">
            <BlurText
              text="Experience"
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

        {/* Git Log Timeline Grid */}
        <div className="git-log-timeline">
          {EXPERIENCES.map((exp, index) => (
            <div key={index} className="git-commit-item">
              <div className="git-commit-node" />

              <div className="git-commit-content">
                <div className="git-commit-header">
                  <h3 className="experience-role">{exp.role}</h3>
                  <span className="experience-period">{exp.period}</span>
                </div>

                <div className="experience-org">
                  <span className="code-comment-prefix">//</span> {exp.organization}
                </div>
                <p className="experience-desc">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
