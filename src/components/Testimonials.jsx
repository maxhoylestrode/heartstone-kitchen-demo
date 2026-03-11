import styles from './Testimonials.module.css';

const reviews = [
  {
    name: 'Sarah M.',
    location: 'Burford, Oxfordshire',
    rating: 5,
    quote:
      '"Our anniversary dinner was, genuinely, one of the best evenings we\'ve had in years. Rosie looked after us beautifully, and the lamb — I still think about it. Thank you, Hearthstone."',
    initials: 'SM',
  },
  {
    name: 'James & Helen T.',
    location: 'Cheltenham',
    rating: 5,
    quote:
      '"We held our wedding reception here in June and it was absolutely perfect. They did everything we asked, plus a few things we wouldn\'t have thought to ask for. The barn looked stunning."',
    initials: 'JH',
  },
  {
    name: 'Tom R.',
    location: 'Stow-on-the-Wold',
    rating: 5,
    quote:
      '"The Sunday roast is properly legendary. We\'ve been coming nearly every week for two years. It\'s become the kind of ritual that makes me look forward to Sundays. Highest recommendation."',
    initials: 'TR',
  },
];

function Stars({ count }) {
  return (
    <span className={styles.stars} aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} aria-hidden="true" className={i < count ? styles.starFilled : styles.starEmpty}>
          ★
        </span>
      ))}
    </span>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className={`section ${styles.testimonials}`} aria-labelledby="testimonials-heading">
      <div className="section-inner">
        <div className={styles.header}>
          <p className="section-label">What People Say</p>
          <h2 id="testimonials-heading" className="section-heading">
            Straight from the Table
          </h2>
          <div className="divider divider--center" />
        </div>

        <ul className={styles.grid} role="list">
          {reviews.map(({ name, location, rating, quote, initials }) => (
            <li key={name} className={styles.card}>
              <Stars count={rating} />
              <blockquote className={styles.quote}>{quote}</blockquote>
              <div className={styles.reviewer}>
                <div className={styles.avatar} aria-hidden="true">{initials}</div>
                <div>
                  <p className={styles.name}>{name}</p>
                  <p className={styles.location}>{location}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
