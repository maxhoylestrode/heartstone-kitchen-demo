import { useState } from 'react';
import styles from './Contact.module.css';

const occasions = [
  'Sunday Lunch',
  'Private Dining',
  'Wedding Reception',
  'Birthday Celebration',
  'Corporate Event',
  'Seasonal Event',
  'Other',
];

const hours = [
  { day: 'Tuesday – Friday', time: '12pm–3pm & 6pm–10pm' },
  { day: 'Saturday', time: '12pm–10pm' },
  { day: 'Sunday', time: '12pm–5pm (Roast only)' },
  { day: 'Monday', time: 'Closed' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', occasion: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className={`section ${styles.contact}`} aria-labelledby="contact-heading">
      <div className="section-inner">
        <div className={styles.grid}>
          {/* ── Info column ── */}
          <div className={styles.infoCol}>
            <p className="section-label">Find Us</p>
            <h2 id="contact-heading" className="section-heading">
              Come and See Us
            </h2>
            <div className="divider" />

            <address className={styles.address}>
              <p>The Hearthstone Kitchen</p>
              <p>12 Mill Lane, Bourton-on-the-Water</p>
              <p>Cheltenham, GL54 2BT</p>
            </address>

            <div className={styles.contactLinks}>
              <a href="tel:+441234567890" className={styles.contactLink}>
                <span aria-hidden="true">📞</span> 01234 567 890
              </a>
              <a href="mailto:hello@hearthstonekitchen.co.uk" className={styles.contactLink}>
                <span aria-hidden="true">✉️</span> hello@hearthstonekitchen.co.uk
              </a>
            </div>

            <h3 className={styles.hoursHeading}>Opening Hours</h3>
            <ul className={styles.hours}>
              {hours.map(({ day, time }) => (
                <li key={day} className={styles.hoursRow}>
                  <span>{day}</span>
                  <span>{time}</span>
                </li>
              ))}
            </ul>

            {/* Map placeholder */}
            <div className={styles.mapPlaceholder} aria-label="Map placeholder — The Hearthstone Kitchen, Bourton-on-the-Water">
              <div className={styles.mapInner}>
                <span aria-hidden="true">🗺️</span>
                <p>Bourton-on-the-Water, Cotswolds</p>
                <a
                  href="https://maps.google.com/?q=Bourton-on-the-Water,+Cotswolds"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.mapLink}
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>
          </div>

          {/* ── Form column ── */}
          <div className={styles.formCol}>
            <p className="section-label">Get in Touch</p>
            <h3 className={styles.formTitle}>
              Make an Enquiry
            </h3>
            <p className={styles.formIntro}>
              Planning something special? Tell us a little about it and we'll get back
              to you within one business day.
            </p>

            {submitted ? (
              <div className={styles.success} role="alert">
                <span aria-hidden="true">🎉</span>
                <h4>Thank you!</h4>
                <p>We've received your message and will be in touch very soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.form} noValidate>
                <div className={styles.field}>
                  <label htmlFor="name">Your Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. Sarah Morgan"
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="sarah@example.com"
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="occasion">Occasion Type</label>
                  <select
                    id="occasion"
                    name="occasion"
                    value={form.occasion}
                    onChange={handleChange}
                  >
                    <option value="">Select an occasion…</option>
                    {occasions.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your plans, preferred dates, party size, any dietary needs…"
                  />
                </div>

                <button type="submit" className="btn btn-primary">
                  Send Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
