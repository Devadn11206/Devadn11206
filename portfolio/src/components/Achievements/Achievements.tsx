import React from 'react';
import { motion } from 'framer-motion';
import { ACHIEVEMENTS } from '../../data/portfolioData';
import './Achievements.css';

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="section achievements-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-label">07 · Recognition</span>
          <h2 className="section-title">Honors &amp; Certifications</h2>
        </motion.div>

        <div className="achievements-grid">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={item.title}
              className="achievement-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="achievement-bar" style={{ backgroundColor: item.accent }} />
              <h3 className="achievement-title">{item.title}</h3>
              <p className="achievement-detail">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
