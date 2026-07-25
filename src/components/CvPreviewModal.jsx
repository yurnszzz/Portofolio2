import React, { useEffect } from 'react';
import './CvPreviewModal.css';

export default function CvPreviewModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="cv-modal-content glass-frame" onClick={(e) => e.stopPropagation()}>
        {/* Top Window Bar */}
        <div className="modal-header-bar">
          <div className="modal-window-dots">
            <span className="dot dot-red" onClick={onClose} title="Close" />
            <span className="dot dot-yellow" />
            <span className="dot dot-green" />
          </div>
          <span className="modal-category-badge">// CURRICULUM VITAE PREVIEW</span>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">✕</button>
        </div>

        <div className="cv-modal-body">
          <div className="cv-modal-info">
            <h3 className="cv-modal-name">Hasan Shofiyyur Rahman</h3>
            <p className="cv-modal-subtitle">Information Systems Student @ UPNVJ | GPA: 3.91 / 4.00</p>
          </div>

          {/* Embedded PDF Viewer Container */}
          <div className="cv-iframe-container">
            <iframe
              src="https://drive.google.com/file/d/1r1S755J6Nvz-kw8ieiHQsgHB1n-gJiUF/preview"
              title="Hasan Shofiyyur Rahman CV Preview"
              className="cv-pdf-iframe"
              allow="autoplay"
            />
          </div>

          {/* Action Buttons Grid */}
          <div className="modal-footer-action-grid">
            <a
              href="https://drive.google.com/uc?export=download&id=1r1S755J6Nvz-kw8ieiHQsgHB1n-gJiUF"
              target="_blank"
              rel="noopener noreferrer"
              className="modal-action-btn primary-btn"
            >
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              <span>Download Formal PDF</span>
            </a>
            <a
              href="https://drive.google.com/file/d/1r1S755J6Nvz-kw8ieiHQsgHB1n-gJiUF/view"
              target="_blank"
              rel="noopener noreferrer"
              className="modal-action-btn glass-btn"
            >
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              <span>Open Fullscreen Tab</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
