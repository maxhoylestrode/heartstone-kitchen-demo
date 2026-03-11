import styles from './About.module.css';

export default function About() {
  const values = [
    {
      icon: '🌿',
      title: 'Seasonal & Local',
      desc: "Every dish starts with what's growing nearby. We work with Cotswolds farmers and foragers we've known for years.",
    },
    {
      icon: '🏡',
      title: 'Genuinely Home-from-Home',
      desc: 'No fuss, no pretension — just a warm room, an honest plate, and people who are genuinely glad you came.',
    },
    {
      icon: '👨‍👩‍👧',
      title: 'A Bit of a Family Affair',
      desc: 'Run by the Ashworth family since 2008, Hearthstone is as much a gathering place as it is a restaurant.',
    },
  ];

  return (
    <section id="about" className={`section ${styles.about}`} aria-labelledby="about-heading">
      <div className="section-inner">
        <div className={styles.grid}>
          <div className={styles.imageCol}>
            <div className={styles.imageWrap}>
              <img
                src="/images/image2.jpg"
                alt="The Ashworth family outside The Hearthstone Kitchen"
                loading="lazy"
                className={styles.img}
              />
            </div>
            <div className={styles.badge}>
              <span className={styles.badgeYear}>Est.</span>
              <span className={styles.badgeNum}>2008</span>
            </div>
          </div>

          <div className={styles.textCol}>
            <p className="section-label">Our Story</p>
            <h2 id="about-heading" className="section-heading">
              A Place That Feels Like It Belongs to You
            </h2>
            <div className="divider" />
            <p className={styles.lead}>
              The Hearthstone Kitchen started with a simple idea: cook the kind
              of food that makes people lean back in their chairs and smile. No
              trend-chasing, no theatre — just ingredients treated with genuine
              respect and a dining room that invites you to stay a little longer.
            </p>
            <p>
              Tom and Ellie Ashworth opened these doors in 2008 after years spent
              working in kitchens across Europe. What they brought home to the
              Cotswolds was a belief that the best meals happen around tables
              where everyone feels comfortable. Their daughter Rosie now runs
              front-of-house, and Tom &amp; Ellie are still behind the stove
              most days.
            </p>

            <ul className={styles.values}>
              {values.map(({ icon, title, desc }) => (
                <li key={title} className={styles.value}>
                  <span className={styles.valueIcon} aria-hidden="true">{icon}</span>
                  <div>
                    <h4>{title}</h4>
                    <p>{desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
