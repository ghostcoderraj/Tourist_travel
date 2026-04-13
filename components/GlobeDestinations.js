"use client";
import { useEffect, useState } from 'react';
import styles from './GlobeDestinations.module.css';

const CATEGORIES = ['All', 'Beach', 'Heritage', 'Adventure', 'Nature', 'Spiritual'];

export default function GlobeDestinations() {
  const [destinations, setDestinations] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeIdx, setActiveIdx] = useState(null);

  useEffect(() => {
    fetch(`/api/destinations${activeCategory !== 'All' ? `?category=${activeCategory}` : ''}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) setDestinations(data.data);
      })
      .catch(console.error);
  }, [activeCategory]);

  return (
    <section className={styles.section} id="destinations">
      <div className={styles.header}>
        <span className={styles.pill}>🇮🇳 Destinations</span>
        <h2 className={styles.title}>Explore <span className={styles.gradient}>Incredible India</span></h2>
        <p className={styles.subtitle}>
          From royal deserts to tropical shores — discover India's most awe-inspiring places
        </p>
      </div>

      {/* Category Filter */}
      <div className={styles.categories}>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`${styles.catBtn} ${activeCategory === cat ? styles.catActive : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Arc Layout */}
      <div className={styles.arcWrapper}>
        <div className={styles.arcGlow}></div>
        <div className={styles.arcBase}></div>

        <div className={styles.destinations}>
          {destinations.slice(0, 9).map((dest, index) => {
            const total = Math.min(destinations.length, 9);
            const angleStart = 200;
            const angleEnd = 340;
            const angle = angleStart + ((angleEnd - angleStart) / Math.max(total - 1, 1)) * index;
            const rad = (angle * Math.PI) / 180;
            const r = 280;
            const x = Math.cos(rad) * r;
            const y = Math.sin(rad) * r;
            const isActive = activeIdx === index;

            return (
              <div
                key={dest.id}
                className={`${styles.destPoint} ${isActive ? styles.destActive : ''}`}
                style={{ transform: `translate(calc(${x}px - 50%), calc(${y}px - 50%))` }}
                onClick={() => setActiveIdx(isActive ? null : index)}
              >
                <div className={styles.destImgWrap}>
                  <img src={dest.image} alt={dest.name} />
                </div>
                <span className={styles.destName}>{dest.name.split(',')[0]}</span>
                <span className={styles.destState}>{dest.state}</span>
                {isActive && (
                  <div className={styles.destCard}>
                    <p className={styles.destCardDesc}>{dest.description}</p>
                    <span className={styles.destCardRating}>⭐ {dest.rating}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Center badge */}
        <div className={styles.centerBadge}>
          <span className={styles.centerIcon}>🇮🇳</span>
          <span className={styles.centerLabel}>India</span>
        </div>
      </div>
    </section>
  );
}
