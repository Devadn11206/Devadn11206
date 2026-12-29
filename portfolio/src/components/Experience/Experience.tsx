import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EXPERIENCE_ENTRIES } from './experienceData';
import { ExperienceItem } from './ExperienceItem';
import './Experience.css';

export const Experience: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const reduced = useReducedMotion();

  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <motion.div
          className="exp-header"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <span className="section-label">05 · Experience</span>
            <h2 className="section-title">Research &amp; Industry Timeline</h2>
          </div>
          <span className="exp-archive-count">04 POSITIONS · 2025—PRESENT</span>
        </motion.div>

        <div className="exp-timeline">
          <motion.div
            className="exp-timeline-spine"
            aria-hidden="true"
            initial={reduced ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />

          {EXPERIENCE_ENTRIES.map((entry, index) => (
            <ExperienceItem
              key={entry.id}
              entry={entry}
              index={index}
              expanded={expandedId === entry.id}
              onToggle={() =>
                setExpandedId((prev) => (prev === entry.id ? null : entry.id))
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
};
