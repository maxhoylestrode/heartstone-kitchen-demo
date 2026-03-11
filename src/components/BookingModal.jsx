import { useEffect, useRef } from 'react';
import styles from './BookingModal.module.css';

export default function BookingModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      closeBtnRef.current?.focus();
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className={styles.modal} ref={dialogRef}>
        <button
          ref={closeBtnRef}
          className={styles.close}
          aria-label="Close booking modal"
          onClick={onClose}
        >
          ✕
        </button>

        <div className={styles.header}>
          <p className="section-label">Reserve Your Place</p>
          <h2 id="modal-title" className={styles.title}>Book a Table</h2>
          <div className="divider" />
          <p className={styles.intro}>
            We'd love to have you. For groups of 8 or more, or special occasions,
            please{' '}
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); onClose(); setTimeout(() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }), 100); }}
            >
              send us a message
            </a>{' '}
            instead.
          </p>
        </div>

        <div className={styles.body}>
          <a
            href="https://www.opentable.co.uk"
            target="_blank"
            rel="noopener noreferrer"
            className={`btn btn-primary ${styles.externalBtn}`}
          >
            Continue to OpenTable →
          </a>

          <div className={styles.dividerText}>
            <span>or call us directly</span>
          </div>

          <a href="tel:+441234567890" className={styles.phone}>
            01234 567 890
          </a>

          <div className={styles.hours}>
            <p><strong>Tuesday – Friday</strong> &nbsp; 12pm – 3pm · 6pm – 10pm</p>
            <p><strong>Saturday</strong> &nbsp; 12pm – 10pm</p>
            <p><strong>Sunday</strong> &nbsp; 12pm – 5pm (Roast only)</p>
            <p><strong>Monday</strong> &nbsp; Closed</p>
          </div>
        </div>
      </div>
    </div>
  );
}
