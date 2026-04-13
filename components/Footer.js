import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.glow}></div>

      <div className={styles.top}>
        {/* Brand */}
        <div className={styles.brand}>
          <div className={styles.logo}>🇮🇳 India<span>Yatra</span></div>
          <p className={styles.tagline}>
            Your trusted partner for exploring Incredible India. Curated experiences, expert guides, & memories for a lifetime.
          </p>
          <div className={styles.socials}>
            {['f', 'in', 'X', '📸'].map((s, i) => (
              <a key={i} href="#" className={styles.social} aria-label={`Social ${i}`}>{s}</a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className={styles.col}>
          <h4 className={styles.colHeading}>Explore</h4>
          <ul className={styles.colLinks}>
            {['Goa Packages', 'Kerala Backwaters', 'Rajasthan Tours', 'Ladakh Adventure', 'Andaman Escape', 'Manali Snow'].map(l => (
              <li key={l}><a href="#packages">{l}</a></li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div className={styles.col}>
          <h4 className={styles.colHeading}>Company</h4>
          <ul className={styles.colLinks}>
            {['About Us', 'Careers', 'Blog', 'Press', 'Partner With Us', 'Become a Guide'].map(l => (
              <li key={l}><a href="#">{l}</a></li>
            ))}
          </ul>
        </div>

        {/* Contact + Newsletter */}
        <div className={styles.col}>
          <h4 className={styles.colHeading}>Stay in Touch</h4>
          <ul className={styles.contactList}>
            <li>📧 hello@indiayatra.in</li>
            <li>📞 1800-123-YATRA (98272)</li>
            <li>📍 Level 5, DLF Cyber City, Gurugram, Haryana 122002</li>
          </ul>
          <div className={styles.newsletter}>
            <input type="email" placeholder="Your email address" className={styles.emailInput} />
            <button className={styles.subscribeBtn}>Subscribe</button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.bottom}>
        <p>© 2024 IndiaYatra Pvt. Ltd. All rights reserved. | CIN: U74900DL2024PTC123456</p>
        <div className={styles.legal}>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Refund Policy</a>
        </div>
      </div>
    </footer>
  );
}
