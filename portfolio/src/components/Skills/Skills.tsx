import React from 'react';
import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../../data/portfolioData';
import './Skills.css';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-label">06 · Technical Ecosystem</span>
          <h2 className="section-title">Tools, Frameworks &amp; Foundations</h2>
        </motion.div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group, index) => (
            <motion.div
              key={group.category}
              className="skill-group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="skill-group-header">
                <span className="skill-dot" style={{ backgroundColor: group.accent }} />
                <h3 className="skill-group-title">{group.category}</h3>
              </div>
              <div className="skill-items">
                {group.items.map((item) => (
                  <span key={item} className="skill-item">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
