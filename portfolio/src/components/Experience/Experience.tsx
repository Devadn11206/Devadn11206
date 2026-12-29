import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCE } from '../../data/portfolioData';
import './Experience.css';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-label">05 · Experience</span>
          <h2 className="section-title">Research &amp; Industry Timeline</h2>
        </motion.div>

        <div className="timeline">
          {EXPERIENCE.map((item, index) => (
            <motion.div
              key={item.id}
              className="timeline-item"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="timeline-marker" style={{ backgroundColor: item.accent }} />
              <div className="timeline-content">
                <div className="timeline-top">
                  <h3 className="timeline-org">{item.organization}</h3>
                  <span className="timeline-period">{item.period}</span>
                </div>
                <p className="timeline-role">{item.role}</p>
                <p className="timeline-focus">{item.focus}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
