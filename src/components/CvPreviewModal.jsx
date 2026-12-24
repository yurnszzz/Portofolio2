import { useEffect } from 'react';
import { FiX, FiDownload, FiExternalLink } from 'react-icons/fi';
import { PERSONAL_DATA } from '../utils/data';

export default function CvPreviewModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-scrim" role="dialog" aria-modal="true" aria-label="Curriculum Vitae Preview" onClick={onClose}>
      <div className="modal-panel is-wide" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent)' }}>
              Curriculum Vitae
            </span>
            <h2 style={{ margin: '0.2rem 0 0', fontSize: '1.35rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
              {PERSONAL_DATA.name}
            </h2>
            <p style={{ margin: '0.2rem 0 0', fontSize: '0.86rem', color: 'var(--muted)' }}>
              {PERSONAL_DATA.subRole}
            </p>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close CV preview">
            <FiX size={17} />
          </button>
        </div>

        <iframe
          src={PERSONAL_DATA.cvPreviewUrl}
          title="Hasan Shofiyyur Rahman CV Preview"
          className="cv-frame"
          allow="autoplay"
        />

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.15rem' }}>
          <a
            href={PERSONAL_DATA.cvDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <FiDownload size={15} aria-hidden="true" />
            <span>Download PDF</span>
          </a>
          <a
            href={PERSONAL_DATA.cvViewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <FiExternalLink size={15} aria-hidden="true" />
            <span>Open in new tab</span>
          </a>
        </div>
      </div>
    </div>
  );
}
