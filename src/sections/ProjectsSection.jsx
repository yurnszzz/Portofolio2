import React, { useState } from 'react';
import CardSwap, { Card } from '../components/CardSwap';
import BlurText from '../components/BlurText';
import CardDetailModal from '../components/CardDetailModal';
import { PROJECTS } from '../utils/data';

// Visual preview banner gradients for each project
const PROJECT_PREVIEWS = {
  'leads-upnvj-itil4': {
    gradient: 'linear-gradient(135deg, #0b1329 0%, #1e3a8a 50%, #0ea5e9 100%)',
    iconText: 'ITIL 4 GOVERNANCE',
    subText: 'LeADS UPNVJ SLA (99.5%), OLA, UC & GLPI Architecture'
  },
  'rs-radjak-nist': {
    gradient: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0284c7 100%)',
    iconText: 'NIST MATURITY AUDIT',
    subText: 'RS Radjak Salemba EMR Security Control Audit (1-5 Scale)'
  },
  'cobit-governance': {
    gradient: 'linear-gradient(135deg, #0b1329 0%, #1e3a8a 50%, #0ea5e9 100%)',
    iconText: 'COBIT 2019',
    subText: 'APO12, DSS02 & DSS05 Governance Capability Matrix'
  },
  'rs-radjak-octave': {
    gradient: 'linear-gradient(135deg, #0b1329 0%, #1e1b4b 50%, #4f46e5 100%)',
    iconText: 'OCTAVE ALLEGRO',
    subText: 'RS Radjak Salemba EMR IT Risk Profiling & NIST SP 800-30'
  },
  'indeks-kami-risk-register': {
    gradient: 'linear-gradient(135deg, #091e3a 0%, #1e3a8a 50%, #0284c7 100%)',
    iconText: 'INDEKS KAMI & RISK REGISTER',
    subText: 'BSSN Compliance & Hospital EMR IT Risk Register'
  },
  'new-fik-webqual': {
    gradient: 'linear-gradient(135deg, #061826 0%, #14532d 50%, #06b6d4 100%)',
    iconText: 'WEBQUAL 4.0',
    subText: 'Faculty Portal Service Quality Audit & SPSS Testing'
  },
  'rasa-jawara': {
    gradient: 'linear-gradient(135deg, #180e29 0%, #431407 50%, #d97706 100%)',
    iconText: 'RASA JAWARA',
    subText: 'Full-Stack E-Commerce, POS Cashier & Audit Trail System'
  },
  'ai-onboarding': {
    gradient: 'linear-gradient(135deg, #1e1035 0%, #581c87 50%, #3b82f6 100%)',
    iconText: 'RAG AGENT',
    subText: 'IBM Granite & LangChain Policy Lookup & Governance'
  },
  'clinical-ml': {
    gradient: 'linear-gradient(135deg, #022c22 0%, #065f46 50%, #10b981 100%)',
    iconText: 'POINTER 2026',
    subText: 'Clinical Dataset Zero-Code Anomaly Audit & ML'
  },
  'langflow-sentiment-ai': {
    gradient: 'linear-gradient(135deg, #2e1065 0%, #6b21a8 50%, #a855f7 100%)',
    iconText: 'LANGFLOW AI AGENT',
    subText: 'Gemini AI Sentiment & Actionable Business Insight Generator'
  },
  'ngabers-al-quran': {
    gradient: 'linear-gradient(135deg, #064e3b 0%, #047857 50%, #10b981 100%)',
    iconText: 'NGABERS AL-QURAN',
    subText: 'Interactive Digital Worship Platform by LDF UPNVJ'
  },
  'fragrance-matchmaker': {
    gradient: 'linear-gradient(135deg, #831843 0%, #be185d 50%, #f43f5e 100%)',
    iconText: 'FRAGRANCE MATCHMAKER',
    subText: 'Content-Based Recommendation System & Streamlit ML'
  }
};

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="projects-section">
      <div className="section-layout-grid">
        {/* Left Info Column */}
        <div className="section-info-col">
          <div className="terminal-header">
            <span className="terminal-prompt">$ ls -la ./projects/</span>
            <div className="projects-header">
              <BlurText
                text="Projects & Showcase"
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

          <p className="projects-subheading">
            Interactive 3D showcase of healthcare security audits, ITIL 4 service governance, COBIT 2019 matrices, full-stack POS systems, RAG AI agents, and ML recommendation systems.
          </p>

          <div className="deck-interaction-hint">
            <span className="hint-pill">// Drag or Click 3D Cards to Inspect</span>
          </div>
        </div>

        {/* Right 3D CardSwap Deck Column */}
        <div className="section-deck-col">
          <CardSwap
            cardDistance={24}
            verticalDistance={24}
            delay={4500}
            pauseOnHover={true}
            onCardClick={(index) => setSelectedProject(PROJECTS[index])}
          >
            {PROJECTS.map((proj) => {
              const preview = PROJECT_PREVIEWS[proj.id] || {
                gradient: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
                iconText: proj.category,
                subText: proj.title
              };

              return (
                <Card key={proj.id} customClass="project-visual-card">
                  {/* Window Top Bar */}
                  <div className="card-top-bar">
                    <div className="card-top-bar-left">
                      <div className="card-top-bar-dots">
                        <span className="card-top-dot red" />
                        <span className="card-top-dot yellow" />
                        <span className="card-top-dot green" />
                      </div>
                      <span className="card-top-bar-title">// {proj.category}</span>
                    </div>
                    <span className="card-top-bar-period">{proj.period}</span>
                  </div>

                  {/* Cover Banner Area */}
                  <div
                    className="card-preview-banner"
                    style={{
                      background: proj.coverImage ? `url(${proj.coverImage}) center/cover no-repeat` : preview.gradient
                    }}
                  >
                    {!proj.coverImage && (
                      <>
                        <h4 className="preview-icon-title">{preview.iconText}</h4>
                        <p className="preview-subtext">{preview.subText}</p>
                      </>
                    )}
                  </div>

                  {/* Card Mini Body */}
                  <div className="card-mini-body">
                    <h3 className="card-project-title">{proj.title}</h3>
                    <div className="card-inspect-bar">
                      <span>Click to Expand Details</span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </div>
                  </div>
                </Card>
              );
            })}
          </CardSwap>
        </div>
      </div>

      {/* Interactive Project Detail Modal */}
      <CardDetailModal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        data={selectedProject}
        type="project"
      />
    </section>
  );
}
