import { useEffect, useState } from 'react';
import { FiX, FiArrowLeft, FiArrowRight, FiCopy, FiCheck, FiMail } from 'react-icons/fi';
import { PERSONAL_DATA } from '../utils/data';

const TOPICS = [
  'IT Audit / IT Risk & Governance role',
  'Data Science & Analytics collaboration',
  'Academic research / publication',
  'Web development project',
  'General hello or networking'
];

const TIMELINES = [
  'Immediate / within a month',
  'Next 1 to 3 months',
  'Flexible schedule',
  'Just exploring opportunities'
];

export default function InquiryModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [topic, setTopic] = useState('');
  const [timeline, setTimeline] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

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

  const resetAndClose = () => {
    setStep(1);
    setTopic('');
    setTimeline('');
    setName('');
    setEmail('');
    setMessage('');
    setSent(false);
    onClose();
  };

  if (!isOpen) return null;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Hasan SR Portfolio] ${topic || 'Inquiry'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nReply email: ${email}\nTopic: ${topic}\nTimeline: ${timeline}\n\n${message}`
    );
    window.location.href = `mailto:${PERSONAL_DATA.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div className="modal-scrim" role="dialog" aria-modal="true" aria-label="Contact Hasan SR" onClick={resetAndClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.35rem' }}>
          <div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent)' }}>
              {sent ? 'Ready to send' : `Step ${step} of 3`}
            </span>
            <h2 style={{ margin: '0.2rem 0 0', fontSize: '1.45rem', fontWeight: 700, letterSpacing: '-0.025em' }}>
              Let&apos;s connect
            </h2>
          </div>
          <button type="button" className="modal-close" onClick={resetAndClose} aria-label="Close contact dialog">
            <FiX size={17} />
          </button>
        </div>

        {sent ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.6 }}>
              Your email client should open with your message addressed to{' '}
              <strong style={{ color: 'var(--ink)' }}>{PERSONAL_DATA.email}</strong>. You can also copy the address below.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              <button type="button" className="btn-primary" onClick={copyEmail}>
                {copied ? <FiCheck size={16} /> : <FiCopy size={16} />}
                <span>{copied ? 'Email copied' : 'Copy email'}</span>
              </button>
              <button type="button" className="btn-outline" onClick={resetAndClose}>
                Done
              </button>
            </div>
          </div>
        ) : step === 1 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <p style={{ margin: '0 0 0.35rem', color: 'var(--muted)', fontSize: '0.94rem' }}>
              What would you like to discuss?
            </p>
            {TOPICS.map((item) => (
              <button
                key={item}
                type="button"
                className={`qz-option${topic === item ? ' is-selected' : ''}`}
                onClick={() => {
                  setTopic(item);
                  setStep(2);
                }}
              >
                <span>{item}</span>
                <FiArrowRight size={15} aria-hidden="true" />
              </button>
            ))}
          </div>
        ) : step === 2 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <p style={{ margin: '0 0 0.35rem', color: 'var(--muted)', fontSize: '0.94rem' }}>
              What timeline do you have in mind?
            </p>
            {TIMELINES.map((item) => (
              <button
                key={item}
                type="button"
                className={`qz-option${timeline === item ? ' is-selected' : ''}`}
                onClick={() => {
                  setTimeline(item);
                  setStep(3);
                }}
              >
                <span>{item}</span>
                <FiArrowRight size={15} aria-hidden="true" />
              </button>
            ))}
            <button type="button" className="btn-ghost-sm" style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }} onClick={() => setStep(1)}>
              <FiArrowLeft size={14} /> Back
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(12rem, 1fr))', gap: '0.75rem' }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.32rem', fontSize: '0.82rem', color: 'var(--muted)' }}>
                Your name
                <input
                  required
                  className="qz-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name or team"
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.32rem', fontSize: '0.82rem', color: 'var(--muted)' }}>
                Your email
                <input
                  required
                  type="email"
                  className="qz-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                />
              </label>
            </div>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '0.32rem', fontSize: '0.82rem', color: 'var(--muted)' }}>
              Brief note
              <textarea
                required
                rows={4}
                className="qz-textarea"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a quick summary of the role, research topic, or project."
              />
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginTop: '0.25rem' }}>
              <button type="button" className="btn-ghost-sm" onClick={() => setStep(2)}>
                <FiArrowLeft size={14} /> Back
              </button>
              <button type="submit" className="btn-primary">
                <FiMail size={15} />
                <span>Compose email</span>
              </button>
            </div>
          </form>
        )}

        <div
          style={{
            marginTop: '1.35rem',
            paddingTop: '1rem',
            borderTop: '1px solid var(--line)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.5rem',
            fontSize: '0.8rem',
            color: 'var(--subtle)'
          }}
        >
          <span>{PERSONAL_DATA.email}</span>
          <button type="button" className="btn-ghost-sm" onClick={copyEmail}>
            {copied ? <FiCheck size={13} /> : <FiCopy size={13} />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

