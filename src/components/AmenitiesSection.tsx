"use client";

import { motion } from 'framer-motion';
import { Wifi, Coffee, Wind, Tv, Car, Shield } from 'lucide-react';
import styles from './AmenitiesSection.module.css';

const amenities = [
  {
    icon: <Wifi size={32} strokeWidth={1} />,
    title: "High-Speed Wi-Fi",
    description: "Stay seamlessly connected with complimentary high-speed internet."
  },
  {
    icon: <Wind size={32} strokeWidth={1} />,
    title: "Air Conditioning",
    description: "Keep cool with individual climate control in all living spaces."
  },
  {
    icon: <Coffee size={32} strokeWidth={1} />,
    title: "Fully Equipped Kitchen",
    description: "Gourmet facilities for your culinary desires or private chef services."
  },
  {
    icon: <Tv size={32} strokeWidth={1} />,
    title: "Premium Entertainment",
    description: "State-of-the-art screens with international satellite and streaming."
  },
  {
    icon: <Car size={32} strokeWidth={1} />,
    title: "Private Parking",
    description: "Secure, complimentary on-site parking for all our esteemed guests."
  },
  {
    icon: <Shield size={32} strokeWidth={1} />,
    title: "24/7 Security",
    description: "Total peace of mind with round-the-clock professional security."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

export default function AmenitiesSection() {
  return (
    <section id="amenities" className={`section ${styles.amenities}`}>
      <div className="container">
        
        <div className={styles.titleWrapper}>
          <span className="section-subtitle">Features</span>
          <h2 className="section-title">The Art of Comfort</h2>
        </div>
        
        <motion.div 
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {amenities.map((item, index) => (
            <motion.div key={index} className={styles.card} variants={itemVariants}>
              <div className={styles.iconWrapper}>
                {item.icon}
              </div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardText}>{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
        
      </div>
    </section>
  );
}
