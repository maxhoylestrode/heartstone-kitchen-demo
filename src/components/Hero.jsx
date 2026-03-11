import styles from './Hero.module.css';

export default function Hero({ onBookTable }) {
  const scrollToEnquiry = (e) => {
    e.preventDefault();
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className={styles.hero} aria-label="Welcome to The Hearthstone Kitchen">
      <div className={styles.media}>
        <img
          src="/images/image4.png"
          alt="The warm, candlelit interior of The Hearthstone Kitchen"
          className={styles.heroImg}
          loading="eager"
          fetchpriority="high"
        />
        <div className={styles.overlay} aria-hidden="true" />
      </div>

      <div className={styles.content}>
        <p className={styles.eyebrow}>The Cotswolds, England</p>
        <h1 className={styles.headline}>
          Where Good Food<br />
          <em>Brings People Home</em>
        </h1>
        <p className={styles.tagline}>
          A family-run kitchen in the heart of the Cotswolds — seasonal dishes,
          a genuine welcome, and a table that always feels like yours.
        </p>
        <div className={styles.ctas}>
          <button className="btn btn-primary" onClick={onBookTable}>
            Book a Table
          </button>
          <a href="#contact" className="btn btn-secondary" onClick={scrollToEnquiry}>
            Private Dining Enquiry
          </a>
        </div>
      </div>

      <a
        href="#about"
        className={styles.scroll}
        aria-label="Scroll down to learn about us"
        onClick={(e) => { e.preventDefault(); document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' }); }}
      >
        <span className={styles.scrollLine} aria-hidden="true" />
        <span className={styles.scrollLabel}>Scroll</span>
      </a>
    </section>
  );
}
