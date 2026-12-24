import { FiShield, FiBarChart2, FiAward, FiGlobe, FiExternalLink, FiFileText } from 'react-icons/fi';
import { CERTIFICATIONS, SKILLS } from '../utils/data';

export default function CredentialsSection({ onOpenCv }) {
  return (
    <section id="credentials" className="credentials-section" aria-labelledby="credentials-heading">
      <div className="shell">
        <div className="credentials-header">
          <div>
            <p className="section-kicker">Frameworks &amp; verified credentials</p>
            <h2 id="credentials-heading" className="section-heading">
              Built on rigor &amp; curiosity
            </h2>
          </div>
          <button type="button" className="btn-outline" onClick={onOpenCv}>
            <FiFileText size={15} aria-hidden="true" />
            <span>Preview full CV</span>
          </button>
        </div>

        <div className="credentials-grid">
          <div className="cred-panel">
            <h3 className="cred-panel__title">
              <FiShield className="cred-panel__icon" aria-hidden="true" />
              <span>IT Audit &amp; GRC Frameworks</span>
            </h3>
            <div className="cred-chips">
              {SKILLS.frameworks.map((item) => (
                <span key={item} className="cred-chip">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="cred-panel">
            <h3 className="cred-panel__title">
              <FiBarChart2 className="cred-panel__icon" aria-hidden="true" />
              <span>Audit Practice &amp; Exploratory Analytics</span>
            </h3>
            <div className="cred-chips">
              {SKILLS.auditCompetencies.slice(0, 4).map((item) => (
                <span key={item} className="cred-chip">
                  {item}
                </span>
              ))}
              {SKILLS.exploratoryAnalytics.map((item) => (
                <span key={item} className="cred-chip">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="cred-panel is-wide">
            <h3 className="cred-panel__title">
              <FiAward className="cred-panel__icon" aria-hidden="true" />
              <span>Verified Certifications</span>
            </h3>
            {CERTIFICATIONS.map((group) => (
              <div key={group.category} className="cert-group">
                <span className="cert-group__label">{group.category}</span>
                <div className="cert-grid">
                  {group.badges.map((badge) => (
                    <a
                      key={badge.title}
                      href={badge.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-link"
                    >
                      <span>
                        <span className="cert-link__title">{badge.title}</span>
                        <span className="cert-link__issuer">{badge.issuer}</span>
                      </span>
                      <FiExternalLink size={15} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="cred-panel is-wide">
            <h3 className="cred-panel__title">
              <FiGlobe className="cred-panel__icon" aria-hidden="true" />
              <span>Languages</span>
            </h3>
            <div className="cred-chips">
              {SKILLS.languages.map((lang) => (
                <span key={lang} className="cred-chip">
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

