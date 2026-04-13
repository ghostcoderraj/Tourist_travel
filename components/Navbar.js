"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTheme } from '@/context/ThemeContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        {/* Logo */}
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>🇮🇳</span>
          <span className={styles.logoText}>
            India<span className={styles.logoAccent}>Yatra</span>
          </span>
        </Link>

        {/* Nav Links */}
        <div className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
          <Link href="#packages" className={styles.link} onClick={() => setMenuOpen(false)}>Packages</Link>
          <Link href="#destinations" className={styles.link} onClick={() => setMenuOpen(false)}>Destinations</Link>
          <Link href="#about" className={styles.link} onClick={() => setMenuOpen(false)}>About</Link>
          <Link href="#contact" className={styles.link} onClick={() => setMenuOpen(false)}>Contact</Link>
        </div>

        {/* Actions */}
        <div className={styles.actions}>
          {/* Theme Toggle */}
          <button
            className={styles.themeToggle}
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <span className={styles.toggleTrack} data-state={theme}>
              <span className={styles.toggleThumb}>
                {theme === 'dark' ? '🌙' : '☀️'}
              </span>
            </span>
          </button>

          <button className={styles.ctaBtn}>
            ✈️ Book Now
          </button>

          {/* Hamburger */}
          <button
            className={styles.hamburger}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </nav>
  );
}
