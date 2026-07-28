"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Header.module.css';
import logoWithBg from '../../images/logo.png';
import logoNoBg from '../../images/re-bag logo.png';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <Link href="/" className={styles.logo}>
        <div className={styles.logoText}>
          Chandra Villa
          <span className={styles.logoSub}>Ambalangoda</span>
        </div>
      </Link>
      
      <nav className={styles.nav}>
        <Link href="#about" className={styles.navLink}>About</Link>
        <Link href="#amenities" className={styles.navLink}>Amenities</Link>
        <Link href="#gallery" className={styles.navLink}>Gallery</Link>
        <Link href="#contact" className={styles.navLink}>Contact</Link>
        <a href="#contact" className={styles.bookBtn}>Book Now</a>
      </nav>
    </header>
  );
}
