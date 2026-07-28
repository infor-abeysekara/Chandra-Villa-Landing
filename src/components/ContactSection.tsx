"use client";

import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';
import styles from './ContactSection.module.css';

export default function ContactSection() {
  return (
    <section id="contact" className={`section ${styles.contact}`}>
      <div className="container">
        <motion.div 
          className={styles.wrapper}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.info}>
            <h3 className={styles.infoTitle}>Get in Touch</h3>
            
            <div className={styles.infoItem}>
              <MapPin size={20} color="var(--color-secondary)" className={styles.infoIcon} strokeWidth={1} />
              <span className={styles.infoText}>
                <a href="https://maps.app.goo.gl/eYN1hf7Z2nGgnUzj6" target="_blank" rel="noopener noreferrer">
                  Chandra Villa,<br />
                  Galle Road,<br />
                  Ambalangoda, Sri Lanka
                </a>
              </span>
            </div>
            
            <div className={styles.infoItem}>
              <Phone size={20} color="var(--color-secondary)" className={styles.infoIcon} strokeWidth={1} />
              <span className={styles.infoText}>
                <a href="tel:+94771244164">077 124 4164</a><br />
                <a href="tel:+94912252905">+94 91 225 2905</a>
              </span>
            </div>
            
            <div className={styles.infoItem}>
              <Mail size={20} color="var(--color-secondary)" className={styles.infoIcon} strokeWidth={1} />
              <span className={styles.infoText}>
                <a href="mailto:info@chandravilla.com">info@chandravilla.com</a>
              </span>
            </div>
            
            <div style={{ marginTop: '5rem' }}>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', fontWeight: 300, lineHeight: 2 }}>
                We are looking forward to hosting you at Chandra Villa. For direct bookings or specialized inquiries, please fill out the form or reach out to us directly.
              </p>
            </div>
          </div>
          
          <div className={styles.form}>
            <h3 className={styles.formTitle}>Inquiries</h3>
            <form>
              <div className={styles.inputGroup}>
                <input type="text" placeholder="Name" className={styles.input} required />
              </div>
              <div className={styles.inputGroup}>
                <input type="email" placeholder="Email" className={styles.input} required />
              </div>
              <div className={styles.inputGroup}>
                <input type="tel" placeholder="Phone" className={styles.input} />
              </div>
              <div className={styles.inputGroup}>
                <textarea placeholder="Message" className={styles.textarea} required></textarea>
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%' }}>Send Message</button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
