import React, { useEffect } from 'react';
import './CardDetailModal.css';

export default function CardDetailModal({ isOpen, onClose, data, type = 'project' }) {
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

  if (!isOpen || !data) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content glass-frame" onClick={(e) => e.stopPropagation()}>
        {/* Top Window Bar */}
        <div className="modal-header-bar">
          <div className="modal-window-dots">
            <span className="dot dot-red" onClick={onClose} title="Close" />
            <span className="dot dot-yellow" />
            <span className="dot dot-green" />
          </div>
          <span className="modal-category-badge">{data.category || data.type}</span>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">✕</button>
        </div>

        <div className="modal-body">
          {/* Visual Header Banner */}
          <div className="modal-preview-banner">
            <div className="banner-glow" />
            <span className="banner-type">{type === 'project' ? 'PROJECT SPOTLIGHT' : 'RESEARCH PUBLICATION'}</span>
            <h2 className="modal-title">{data.title}</h2>
          </div>

          {/* Meta Info */}
          <div className="modal-meta-row">
            {data.role && <span className="modal-role-badge">Role: {data.role}</span>}
            {data.authors && <span className="modal-role-badge">Authors: {data.authors}</span>}
            {data.period && <span className="modal-period-pill">{data.period}</span>}
            {data.year && <span className="modal-period-pill">{data.year}</span>}
          </div>

          {data.venue && <p className="modal-venue">Published in: {data.venue}</p>}

          {/* Description */}
          <div className="modal-desc-box">
            <h4 className="modal-section-heading">Description & Executive Summary</h4>
            <p className="modal-description">{data.description || data.authors + ' — ' + data.venue}</p>
          </div>

          {/* Tags */}
          {data.tags && data.tags.length > 0 && (
            <div className="modal-tags-box">
              <h4 className="modal-section-heading">Key Domains & Technologies</h4>
              <div className="modal-tags-grid">
                {data.tags.map((tag, i) => (
                  <span key={i} className="modal-tag-pill">{tag}</span>
                ))}
              </div>
            </div>
          )}

          {/* External Action Buttons Grid */}
          <div className="modal-footer-action-grid">
            {data.liveUrl && (
              <a href={data.liveUrl} target="_blank" rel="noopener noreferrer" className="modal-action-btn primary-btn">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                <span>Open Live Application</span>
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
            )}
            {data.url && (
              <a href={data.url} target="_blank" rel="noopener noreferrer" className="modal-action-btn glass-btn">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                <span>{type === 'project' ? 'Open Document / Repository' : 'Read Paper / Access Link'}</span>
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
            )}
            {data.nistUrl && (
              <a href={data.nistUrl} target="_blank" rel="noopener noreferrer" className="modal-action-btn glass-btn">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                <span>Open NIST SP 800-30 Audit Doc</span>
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
            )}
            {data.landingRepo && (
              <a href={data.landingRepo} target="_blank" rel="noopener noreferrer" className="modal-action-btn glass-btn">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
                <span>Landing Page Repository</span>
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
            )}
            {data.adminRepo && (
              <a href={data.adminRepo} target="_blank" rel="noopener noreferrer" className="modal-action-btn glass-btn">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
                <span>Admin & POS Repository</span>
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
