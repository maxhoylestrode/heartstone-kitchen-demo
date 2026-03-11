import styles from './Events.module.css';

const offerings = [
  {
    icon: '🥩',
    title: 'Sunday Roast',
    desc: 'The weekly highlight. Slow-roasted meats, proper Yorkshire puddings, seasonal veg, and roasties that actually crunch. Booking essential — these fill up fast.',
    detail: 'Every Sunday • 12pm–5pm',
  },
  {
    icon: '🕯️',
    title: 'Private Dining',
    desc: "The private dining room seats up to 18 and can be dressed up or kept simple. We'll work with you on the menu, the flowers, the lot. Nothing is too much trouble.",
    detail: 'Flexible dates & times',
  },
  {
    icon: '💍',
    title: 'Wedding Receptions',
    desc: "We've hosted weddings from intimate elopements to full celebrations of 80. Our courtyard is beautiful in the warmer months, and the barn is magical year-round.",
    detail: 'Seasonal availability',
  },
  {
    icon: '🎄',
    title: 'Seasonal Events',
    desc: 'From our Harvest Supper in October to our much-loved Christmas menus, we celebrate the calendar properly. Watch this space — or sign up for our newsletter.',
    detail: 'Dates announced seasonally',
  },
];

export default function Events({ onBookTable }) {
  const scrollToContact = (e) => {
    e.preventDefault();
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="events" className={`section ${styles.events}`} aria-labelledby="events-heading">
      <div className="section-inner">
        <div className={styles.header}>
          <p className="section-label">Events & Private Dining</p>
          <h2 id="events-heading" className="section-heading">
            More Than Just a Meal
          </h2>
          <div className="divider" />
          <p className={styles.intro}>
            Whether you're after the best Sunday roast in the Cotswolds, planning a
            wedding, or want a private dinner that feels genuinely special — we make
            it happen without fuss, and with a lot of heart.
          </p>
        </div>

        <ul className={styles.grid} role="list">
          {offerings.map(({ icon, title, desc, detail }) => (
            <li key={title} className={styles.card}>
              <span className={styles.icon} aria-hidden="true">{icon}</span>
              <h3 className={styles.title}>{title}</h3>
              <p className={styles.desc}>{desc}</p>
              <span className={styles.detail}>{detail}</span>
            </li>
          ))}
        </ul>

        <div className={styles.ctas}>
          <button className="btn btn-primary" onClick={onBookTable}>
            Book a Table
          </button>
          <a href="#contact" className="btn btn-forest" onClick={scrollToContact}>
            Enquire About Private Dining
          </a>
        </div>
      </div>
    </section>
  );
}
