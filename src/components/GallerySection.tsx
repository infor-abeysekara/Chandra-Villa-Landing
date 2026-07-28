"use client";

import { motion } from 'framer-motion';
import styles from './GallerySection.module.css';

const galleryImages = [
  "/images/518310548_726688166888103_8890673083493482013_n.jpg",
  "/images/484950433_638980338992220_7834197496722388817_n.jpg",
  "/images/517989533_726688430221410_4827634084047261335_n.jpg",
  "/images/518055890_726687880221465_4241021114771870543_n.jpg",
  "/images/516683019_726688376888082_5099065397300317292_n.jpg",
  "/images/469825943_566955999527988_3216299562926031009_n.jpg",
  "/images/469801099_566955919527996_4650400171943889003_n.jpg"
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

export default function GallerySection() {
  return (
    <section id="gallery" className={`section ${styles.gallery}`}>
      <div className="container" style={{ maxWidth: '100%', padding: '0 2vw' }}>
        
        <div className={styles.titleWrapper}>
          <span className={`section-subtitle ${styles.sectionSubtitle}`}>Visual Journey</span>
          <h2 className="section-title" style={{ color: '#fff' }}>Glimpses of Paradise</h2>
        </div>
        
        <motion.div 
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {galleryImages.map((src, index) => (
            <motion.div key={index} className={styles.item} variants={itemVariants}>
              <img src={src} alt={`Chandra Villa Gallery ${index + 1}`} className={styles.image} />
              <div className={styles.overlay}></div>
            </motion.div>
          ))}
        </motion.div>
        
        <div style={{ textAlign: 'center', marginTop: '5rem' }}>
           <button className="btn-outline" style={{ color: '#fff', borderColor: '#fff' }}>Discover Full Gallery</button>
        </div>
      </div>
    </section>
  );
}
