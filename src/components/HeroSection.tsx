"use client";

import { motion } from 'framer-motion';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.bgImage}></div>
      <div className={styles.overlay}></div>
      
      <div className={styles.content}>
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className={styles.subtitle}>Escape to Serenity</h2>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className={styles.title}>Chandra Villa</h1>
          <span className={`${styles.scriptText} script-font`}>Ambalangoda</span>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className={styles.description}>
            Discover an exclusive sanctuary where modern luxury intertwines with authentic Sri Lankan charm. 
            Your private tropical oasis awaits on the golden coasts of Ambalangoda.
          </p>
        </motion.div>
        
        <motion.div 
          className={styles.ctaGroup}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <a href="#contact" className="btn-primary" style={{ backgroundColor: '#fff', color: '#111', borderColor: '#fff' }}>Reserve Your Stay</a>
        </motion.div>
      </div>
    </section>
  );
}
