import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Animated background blobs */}
      <div className={styles.blob1}></div>
      <div className={styles.blob2}></div>
      <div className={styles.blob3}></div>

      {/* Stars */}
      {[...Array(30)].map((_, i) => (
        <div
          key={i}
          className={styles.star}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 4}s`,
            width: `${1 + Math.random() * 2}px`,
            height: `${1 + Math.random() * 2}px`,
          }}
        />
      ))}

      {/* Floating icons */}
      <div className={`${styles.float} ${styles.float1}`}>✈️</div>
      <div className={`${styles.float} ${styles.float2}`}>🏖️</div>
      <div className={`${styles.float} ${styles.float3}`}>🏔️</div>
      <div className={`${styles.float} ${styles.float4}`}>🕌</div>

      <div className={styles.content}>
        {/* Ticker */}
        <div className={styles.ticker}>
          <span>🇮🇳 Goa</span>
          <span>🌿 Kerala</span>
          <span>🏰 Rajasthan</span>
          <span>🏔️ Ladakh</span>
          <span>🌊 Andaman</span>
          <span>🕌 Varanasi</span>
          <span>🎿 Manali</span>
          <span>🧘 Rishikesh</span>
        </div>

        <h1 className={styles.title}>
          Discover the Magic of
          <span className={styles.titleGradient}> Incredible India</span>
        </h1>
        <p className={styles.subtitle}>
          From the golden beaches of Goa to the snow peaks of Ladakh —
          explore India's most breathtaking destinations with curated packages,
          expert guides &amp; unbeatable prices.
        </p>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>500+</span>
            <span className={styles.statLabel}>Destinations</span>
          </div>
          <div className={styles.statDivider}></div>
          <div className={styles.stat}>
            <span className={styles.statNum}>50K+</span>
            <span className={styles.statLabel}>Happy Travelers</span>
          </div>
          <div className={styles.statDivider}></div>
          <div className={styles.stat}>
            <span className={styles.statNum}>4.9★</span>
            <span className={styles.statLabel}>Avg. Rating</span>
          </div>
        </div>
      </div>
    </section>
  );
}
