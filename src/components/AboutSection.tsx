"use client";

import { motion } from 'framer-motion';
import styles from './AboutSection.module.css';

export default function AboutSection() {
  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className={`container ${styles.grid}`}>
        
        <motion.div 
          className={styles.imageWrapper}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <img 
            src="/images/469597480_566366796253575_2344440143393406629_n.jpg" 
            alt="Chandra Villa Exterior" 
            className={styles.image} 
          />
          <div className={styles.imageOverlay}></div>
        </motion.div>

        <motion.div 
          className={styles.textContent}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-subtitle">Discover</span>
          <h2 className={styles.title}>
            A Sanctuary of <span>Elegance</span>
          </h2>
          <p className={styles.text}>
            Nestled in the beautiful coastal town of Ambalangoda, Chandra Villa offers a serene escape from the everyday hustle. Experience the perfect blend of modern luxury and traditional Sri Lankan hospitality in a setting designed to rejuvenate the soul.
          </p>
          <p className={styles.text}>
            Whether you are looking to relax by the pool under the tropical sun, explore the vibrant local culture, or simply unwind in a peaceful environment, our villa provides everything you need for an unforgettable stay.
          </p>
          <div style={{ marginTop: '3rem' }}>
            <a href="#gallery" className="btn-outline">View Gallery</a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
