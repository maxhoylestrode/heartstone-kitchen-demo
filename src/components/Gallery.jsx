import styles from './Gallery.module.css';

const photos = [
  {
    src: '/images/image4.png',
    fallback: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    alt: 'The warm candlelit interior of The Hearthstone Kitchen',
    span: 'wide',
  },
  {
    src: '/images/image2.jpg',
    fallback: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80',
    alt: 'Slow-braised lamb shoulder ready to serve',
  },
  {
    src: '/images/image3.jpg',
    fallback: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80',
    alt: 'Wild mushroom tart fresh from the oven',
  },
  {
    src: '/images/image1.webp',
    fallback: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80',
    alt: 'The courtyard at golden hour',
    span: 'tall',
  },
  {
    src: '/images/image5.jpg',
    fallback: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80',
    alt: 'Heritage beetroot salad with goat\'s cheese',
  },
  {
    src: null,
    fallback: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80',
    alt: 'Freshly baked bread from the kitchen',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className={`section ${styles.gallery}`} aria-labelledby="gallery-heading">
      <div className="section-inner">
        <div className={styles.intro}>
          <p className="section-label">The Kitchen & Beyond</p>
          <h2 id="gallery-heading" className="section-heading">
            A Glimpse of Hearthstone
          </h2>
          <div className="divider divider--center" />
        </div>

        <ul className={styles.grid} role="list" aria-label="Restaurant gallery">
          {photos.map((photo, i) => (
            <li
              key={i}
              className={`${styles.item} ${photo.span === 'wide' ? styles.wide : ''} ${photo.span === 'tall' ? styles.tall : ''}`}
            >
              <img
                src={photo.src || photo.fallback}
                alt={photo.alt}
                loading="lazy"
                className={styles.img}
                onError={(e) => { e.currentTarget.src = photo.fallback; }}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
