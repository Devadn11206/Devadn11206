import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Code2, Briefcase, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import './Contact.css';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <motion.div
          className="contact-box"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-label">08 · Contact</span>
          <h2 className="contact-headline">
            Open to research collaborations, AI/ML engineering roles, and scientific computing
            conversations.
          </h2>

          <div className="contact-links">
            <a href={`mailto:${PERSONAL_INFO.email}`} className="contact-pill contact-pill--primary">
              <Mail size={18} />
              <span>{PERSONAL_INFO.email}</span>
              <ArrowUpRight size={16} />
            </a>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-pill"
            >
              <Code2 size={18} />
              <span>GitHub</span>
              <ArrowUpRight size={16} />
            </a>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-pill"
            >
              <Briefcase size={18} />
              <span>LinkedIn</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
