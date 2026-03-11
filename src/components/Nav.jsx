import { useState, useEffect } from 'react';
import styles from './Nav.module.css';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Events', href: '#events' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Find Us', href: '#contact' },
];

export default function Nav({ onBookTable }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`} role="banner">
      <nav className={styles.nav} aria-label="Main navigation">
        <a
          href="#hero"
          className={styles.logo}
          onClick={(e) => handleNavClick(e, '#hero')}
          aria-label="The Hearthstone Kitchen — home"
        >
          <img
            src="/images/logo.png"
            alt="The Hearthstone Kitchen"
            className={styles.logoImg}
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
          <span className={styles.logoText}>The Hearthstone Kitchen</span>
        </a>

        <ul className={`${styles.links} ${menuOpen ? styles.open : ''}`} role="list">
          {links.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className={styles.link}
                onClick={(e) => handleNavClick(e, href)}
              >
                {label}
              </a>
            </li>
          ))}
          <li className={styles.ctaMobile}>
            <button className="btn btn-primary" onClick={() => { setMenuOpen(false); onBookTable(); }}>
              Book a Table
            </button>
          </li>
        </ul>

        <div className={styles.actions}>
          <button className="btn btn-primary" onClick={onBookTable}>
            Book a Table
          </button>
          <button
            className={styles.burger}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          className={styles.overlay}
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </header>
  );
}
