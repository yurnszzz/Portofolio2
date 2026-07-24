import React, { useState } from 'react';
import CardSwap, { Card } from '../components/CardSwap';
import BlurText from '../components/BlurText';
import CardDetailModal from '../components/CardDetailModal';
import { PUBLICATIONS } from '../utils/data';

// Visual preview banner gradients for publications
const PUB_PREVIEWS = {
  'pub-jsia': {
    gradient: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0284c7 100%)',
    venueTag: 'JSIA UPNVJ 2025',
    topic: 'Hospital EMR Cybersecurity Posture Assessment (NIST CSF 2.0 Tiers)'
  },
  'pub-seinasi': {
    gradient: 'linear-gradient(135deg, #091e3a 0%, #2f80ed 50%, #2d9cdb 100%)',
    venueTag: 'SEINASI-KESI 2025',
    topic: 'Hospital EMR Security Audit (NIST CSF 2.0)'
  },
  'pub-jsimtek': {
    gradient: 'linear-gradient(135deg, #1a102f 0%, #6b21a8 50%, #a855f7 100%)',
    venueTag: 'J-SIMTEK 2025',
    topic: 'Barbershop Reservation System Analysis & Design'
  },
  'pub-kohesi': {
    gradient: 'linear-gradient(135deg, #022c22 0%, #0d9488 50%, #14b8a6 100%)',
    venueTag: 'KOHESI 2025',
    topic: 'Database Modeling & ERD Architecture'
  }
};

export default function PublicationsSection() {
  const [selectedPublication, setSelectedPublication] = useState(null);

  return (
    <section id="publications" className="publications-section">
      <div className="section-layout-grid reverse-layout">
        {/* Left 3D CardSwap Deck Column */}
        <div className="section-deck-col">
          <CardSwap
            cardDistance={24}
            verticalDistance={24}
            delay={4800}
            pauseOnHover={true}
            reverse={true}
            onCardClick={(index) => setSelectedPublication(PUBLICATIONS[index])}
          >
            {PUBLICATIONS.map((pub) => {
              const preview = PUB_PREVIEWS[pub.id] || {
                gradient: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
                venueTag: pub.year,
                topic: pub.title
              };

              return (
                <Card key={pub.id} customClass="pub-visual-card">
                  {/* Top Bar Header */}
                  <div className="card-top-bar">
                    <div className="card-top-bar-left">
                      <div className="card-top-bar-dots">
                        <span className="card-top-dot red" />
                        <span className="card-top-dot yellow" />
                        <span className="card-top-dot green" />
                      </div>
                      <span className="card-top-bar-title">// {pub.type}</span>
                    </div>
                    <span className="card-top-bar-period">{pub.year}</span>
                  </div>

                  {/* Cover Banner */}
                  <div
                    className="card-preview-banner"
                    style={{
                      background: pub.coverImage ? `url(${pub.coverImage}) center/cover no-repeat` : preview.gradient
                    }}
                  >
                    {!pub.coverImage && (
                      <>
                        <h4 className="preview-icon-title">{preview.venueTag}</h4>
                        <p className="preview-subtext">{preview.topic}</p>
                      </>
                    )}
                  </div>

                  {/* Card Mini Body */}
                  <div className="card-mini-body">
                    <h3 className="card-project-title">{pub.title}</h3>
                    <div className="card-inspect-bar">
                      <span>Click to View Abstract & DOI</span>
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

        {/* Right Info Column */}
        <div className="section-info-col">
          <div className="terminal-header">
            <span className="terminal-prompt">$ grep -i "research" ./publications/</span>
            <div className="publications-header">
              <BlurText
                text="Research & Academic Publications"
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

          <p className="publications-subheading">
            Peer-reviewed journal articles and national conference proceedings in IT Security Audit, Systems Engineering, and Database Modeling.
          </p>

          <div className="deck-interaction-hint">
            <span className="hint-pill pub-hint-pill">// Drag or Click 3D Cards to Access DOI</span>
          </div>
        </div>
      </div>

      {/* Interactive Detail Modal Popup */}
      <CardDetailModal
        isOpen={!!selectedPublication}
        onClose={() => setSelectedPublication(null)}
        data={selectedPublication}
        type="publication"
      />
    </section>
  );
}
