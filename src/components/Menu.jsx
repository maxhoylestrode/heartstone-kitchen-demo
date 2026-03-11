import styles from './Menu.module.css';

const dishes = [
  {
    name: 'Slow-Braised Cotswolds Lamb Shoulder',
    description:
      'Six hours in the pot with thyme, rosemary, and a splash of local cider. Served with creamy root vegetable mash and a glossy red wine jus.',
    tags: ['Seasonal', 'Sunday Favourite'],
    image: '/images/image2.jpg',
    imageFallback: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80',
  },
  {
    name: 'Wild Mushroom & Aged Cheddar Tart',
    description:
      'A golden shortcrust shell piled with locally foraged mushrooms, Cotswolds cheddar, and a hint of truffle oil. Served warm with dressed leaves.',
    tags: ['Vegetarian', 'Forager\'s Pick'],
    image: '/images/image3.jpg',
    imageFallback: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80',
  },
  {
    name: 'Heritage Beetroot & Goat\'s Cheese Salad',
    description:
      "Roasted golden and ruby beetroot, whipped local goat's cheese, scattered walnuts, and a honey-balsamic dressing that ties it all together.",
    tags: ['Vegetarian', 'Light Bite'],
    image: '/images/image5.jpg',
    imageFallback: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80',
  },
  {
    name: 'Sticky Toffee Pudding',
    description:
      'A proper Hearthstone classic. Warm date sponge, a river of salted caramel sauce, and a scoop of our house vanilla ice cream.',
    tags: ['Dessert', 'Must-Try'],
    image: null,
    imageFallback: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80',
  },
];

export default function Menu() {
  return (
    <section id="menu" className={`section ${styles.menu}`} aria-labelledby="menu-heading">
      <div className="section-inner">
        <div className={styles.intro}>
          <p className="section-label">Seasonal Dishes</p>
          <h2 id="menu-heading" className="section-heading">
            Today's Kitchen Favourites
          </h2>
          <div className="divider divider--center" />
          <p className="section-subheading">
            Our menu changes with the seasons and whatever our local producers
            bring through the door. Here's a taste of what you might find.
          </p>
        </div>

        <ul className={styles.grid} role="list">
          {dishes.map((dish) => (
            <li key={dish.name} className={styles.card}>
              <div className={styles.imgWrap}>
                <img
                  src={dish.image || dish.imageFallback}
                  alt={dish.name}
                  loading="lazy"
                  className={styles.img}
                  onError={(e) => { e.currentTarget.src = dish.imageFallback; }}
                />
              </div>
              <div className={styles.body}>
                <div className={styles.tags}>
                  {dish.tags.map((t) => (
                    <span key={t} className={styles.tag}>{t}</span>
                  ))}
                </div>
                <h3 className={styles.name}>{dish.name}</h3>
                <p className={styles.desc}>{dish.description}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className={styles.cta}>
          <a
            href="#contact"
            className="btn btn-outline"
            onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
          >
            View Full Menu
          </a>
        </div>
      </div>
    </section>
  );
}
