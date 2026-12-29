import React, { useEffect, useState } from 'react';
import { X, CheckCircle } from 'lucide-react';
import Button from './Button';
import ContactForm from './ContactForm';

export default function DemoModal({ isOpen, onClose, selectedSolution }) {
  const [submittedEmail, setSubmittedEmail] = useState(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    setSubmittedEmail(null);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (window.__piraiLenis) window.__piraiLenis.stop();

    const onKey = (event) => {
      if (event.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      if (window.__piraiLenis) window.__piraiLenis.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="contact-overlay" role="dialog" aria-modal="true" aria-label="Contact Us">
      <div className="contact-overlay-inner">
        <button className="contact-overlay-close" onClick={onClose} aria-label="Close contact overlay">
          <X size={28} strokeWidth={1.75} />
        </button>

        {!submittedEmail ? (
          <ContactForm
            key={selectedSolution?.title || 'general'}
            headingLevel="h2"
            idPrefix="contact-overlay"
            initialInterest={selectedSolution?.title || ''}
            onSubmit={(form) => setSubmittedEmail(form.email)}
          />
        ) : (
          <div className="contact-overlay-success">
            <div className="contact-success-icon">
              <CheckCircle size={56} />
            </div>
            <h3>Message Sent</h3>
            <p>
              Thank you for reaching out. A Pirai solution engineer will get back to you at{' '}
              <strong>{submittedEmail}</strong> within 1 business day.
            </p>
            <Button variant="type2" size="hero" showArrow={false} onClick={onClose}>
              Close
            </Button>
          </div>
        )}
      </div>

      <style>{`
        .contact-overlay {
          position: fixed;
          inset: 0;
          z-index: 3000;
          background: #FFFFFF;
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
        }

        .contact-overlay-inner {
          position: relative;
          min-height: 100%;
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 72px 40px 64px;
          box-sizing: border-box;
        }

        .contact-overlay-close {
          position: absolute;
          top: 28px;
          right: 28px;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: none;
          background: transparent;
          color: #334155;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background-color 0.2s ease, color 0.2s ease;
          z-index: 2;
        }

        .contact-overlay-close:hover,
        .contact-overlay-close:focus-visible {
          background: #EEF0F4;
          color: #0F172A;
        }

        .contact-overlay-success {
          min-height: 70vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 16px;
          padding: 80px 20px;
        }

        .contact-success-icon {
          color: #10B981;
          margin-bottom: 8px;
        }

        .contact-overlay-success h3 {
          margin: 0;
          font-size: 32px;
          font-weight: 600;
          color: #0F172A;
          font-family: 'Poppins', sans-serif;
        }

        .contact-overlay-success p {
          margin: 0 0 12px;
          max-width: 480px;
          font-size: 16px;
          line-height: 26px;
          color: #475569;
          font-family: 'Poppins', sans-serif;
        }

        @media (max-width: 900px) {
          .contact-overlay-inner {
            padding: 72px 20px 48px;
          }

          .contact-overlay-close {
            top: 16px;
            right: 12px;
          }
        }
      `}</style>
    </div>
  );
}
