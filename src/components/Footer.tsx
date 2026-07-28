"use client";

import { Facebook, Instagram, Twitter } from 'lucide-react';
import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        
        <div className={styles.topSection}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logoWrapper}>
              <div className={styles.logoText}>
                Chandra Villa
                <span className={styles.logoSub}>Ambalangoda</span>
              </div>
            </Link>
            <p className={styles.brandText}>
              Discover an exclusive sanctuary where modern luxury intertwines with authentic Sri Lankan charm. Your private tropical oasis awaits on the golden coasts of Ambalangoda.
            </p>
          </div>
          
          <div className={styles.linksContainer}>
            <div className={styles.linkGroup}>
              <h4 className={styles.groupTitle}>Explore</h4>
              <nav className={styles.nav}>
                <Link href="#about" className={styles.navLink}>About</Link>
                <Link href="#amenities" className={styles.navLink}>Amenities</Link>
                <Link href="#gallery" className={styles.navLink}>Gallery</Link>
                <Link href="#contact" className={styles.navLink}>Contact</Link>
              </nav>
            </div>
            
            <div className={styles.linkGroup}>
              <h4 className={styles.groupTitle}>Contact</h4>
              <nav className={styles.nav}>
                <a href="tel:+94771244164" className={styles.navLink}>+94 77 124 4164</a>
                <a href="tel:+94912252905" className={styles.navLink}>+94 91 225 2905</a>
                <a href="mailto:info@chandravilla.com" className={styles.navLink}>info@chandravilla.com</a>
                <a href="https://maps.app.goo.gl/eYN1hf7Z2nGgnUzj6" target="_blank" rel="noopener noreferrer" className={styles.navLink}>Ambalangoda, Sri Lanka</a>
              </nav>
            </div>
          </div>
        </div>

        <div className={styles.divider}></div>
        
        <div className={styles.bottomSection}>
          <div className={styles.copy}>
            &copy; {new Date().getFullYear()} Chandra Villa. All Rights Reserved. Designed for luxury.
          </div>
          
          <div className={styles.socials}>
            <a href="#" className={styles.socialIcon}><Facebook size={18} strokeWidth={1.5} /></a>
            <a href="#" className={styles.socialIcon}><Instagram size={18} strokeWidth={1.5} /></a>
            <a href="#" className={styles.socialIcon}><Twitter size={18} strokeWidth={1.5} /></a>
          </div>
        </div>

      </div>
    </footer>
  );
}
