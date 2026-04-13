"use client";
import { useEffect, useState, useCallback } from 'react';
import styles from './VacationPackages.module.css';

const CATEGORIES = ['All', 'Beach', 'Heritage', 'Adventure', 'Nature', 'Spiritual'];
const BADGE_MAP = {
  BESTSELLER: 'badge-bestseller',
  POPULAR: 'badge-popular',
  TRENDING: 'badge-trending',
  ADVENTURE: 'badge-adventure',
  SPIRITUAL: 'badge-spiritual',
};

function StarRating({ rating }) {
  return (
    <span className={styles.stars}>
      {'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))}
      <span className={styles.ratingNum}>{rating}</span>
    </span>
  );
}

export default function VacationPackages() {
  const [packages, setPackages] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [wishlist, setWishlist] = useState(new Set());

  const fetchPackages = useCallback(async () => {
    setLoading(true);
    try {
      const url = activeCategory !== 'All'
        ? `/api/packages?category=${activeCategory}`
        : '/api/packages';
      const res = await fetch(url);
      const data = await res.json();
      if (data.success) setPackages(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [activeCategory]);

  useEffect(() => { fetchPackages(); }, [fetchPackages]);

  const toggleWishlist = (id) => {
    setWishlist(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <section className={styles.section} id="packages">
      <div className={styles.header}>
        <span className={styles.pill}>🎒 Curated Packages</span>
        <h2 className={styles.title}>Top <span className={styles.gradient}>Indian Holiday</span> Packages</h2>
        <p className={styles.subtitle}>
          Handpicked experiences across India — from royal Rajasthan to tropical Andaman
        </p>
      </div>

      {/* Category Filter */}
      <div className={styles.filters}>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`${styles.filterBtn} ${activeCategory === cat ? styles.activeFilter : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Cards Grid */}
      {loading ? (
        <div className={styles.loadingGrid}>
          {Array(3).fill(0).map((_, i) => (
            <div key={i} className={styles.skeleton}></div>
          ))}
        </div>
      ) : (
        <div className={styles.grid}>
          {packages.map(pkg => (
            <article key={pkg.id} className={styles.card}>
              {/* Image */}
              <div className={styles.imageWrap}>
                <img src={pkg.image} alt={pkg.title} loading="lazy" />
                <div className={styles.imageOverlay}></div>

                {pkg.tag && (
                  <span className={`${styles.tag} ${BADGE_MAP[pkg.tag] ? styles[BADGE_MAP[pkg.tag]] : styles.tagDefault}`}>
                    {pkg.tag}
                  </span>
                )}
                <button
                  className={`${styles.wishBtn} ${wishlist.has(pkg.id) ? styles.wished : ''}`}
                  onClick={() => toggleWishlist(pkg.id)}
                  aria-label="Add to wishlist"
                >
                  {wishlist.has(pkg.id) ? '❤️' : '🤍'}
                </button>
              </div>

              {/* Content */}
              <div className={styles.content}>
                <div className={styles.meta}>
                  <span className={styles.location}>📍 {pkg.destination}, {pkg.state}</span>
                  <span className={styles.duration}>🕒 {pkg.duration}</span>
                </div>

                <h3 className={styles.cardTitle}>{pkg.title}</h3>

                <div className={styles.ratingRow}>
                  <StarRating rating={pkg.rating} />
                  <span className={styles.reviews}>({pkg.reviews.toLocaleString()} reviews)</span>
                </div>

                <p className={styles.desc}>{pkg.description}</p>

                {/* Inclusions */}
                <div className={styles.inclusions}>
                  {pkg.flights_included && <span className={styles.inclusion}>✈️ Flights</span>}
                  {pkg.hotels_included && <span className={styles.inclusion}>🏨 Hotel</span>}
                  {pkg.meals_included && <span className={styles.inclusion}>🍽️ Meals</span>}
                </div>

                <div className={styles.footer}>
                  <div className={styles.priceBlock}>
                    <span className={styles.priceFrom}>from</span>
                    <span className={styles.price}>₹{pkg.price.toLocaleString('en-IN')}</span>
                    <span className={styles.priceNote}>/person</span>
                  </div>
                  <button className={styles.bookBtn}>Book Now →</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
