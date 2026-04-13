import styles from './Benefits.module.css';

const BENEFITS = [
  {
    icon: '🔍',
    title: 'Quick & Easy Search',
    desc: 'Find your perfect India trip in seconds with smart search, filters by budget, category, and destination.',
    color: 'purple',
  },
  {
    icon: '💰',
    title: 'Best Price Guarantee',
    desc: 'We price-match any Indian travel package. No hidden fees, no surprises — just transparent pricing in ₹.',
    color: 'teal',
  },
  {
    icon: '🛡️',
    title: 'Verified Local Guides',
    desc: 'Our 500+ partner guides are verified, licensed & rated by 50,000+ travelers across India.',
    color: 'gold',
  },
  {
    icon: '📞',
    title: '24/7 India Support',
    desc: 'Dedicated support in Hindi, English & regional languages. We\'re always there for your India journey.',
    color: 'rose',
  },
];

export default function Benefits() {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        {BENEFITS.map((b, i) => (
          <div key={i} className={`${styles.card} ${styles[`color_${b.color}`]}`}>
            <div className={styles.iconWrap}>
              <span className={styles.icon}>{b.icon}</span>
            </div>
            <h3 className={styles.title}>{b.title}</h3>
            <p className={styles.desc}>{b.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
