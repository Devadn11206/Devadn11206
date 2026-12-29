import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PUBLICATIONS } from '../../data/portfolioData';
import './Publications.css';

export const Publications: React.FC = () => {
  return (
    <section id="publications" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-label">03 · Publications</span>
          <h2 className="section-title">Peer-Reviewed Research</h2>
        </motion.div>

        <div className="publications-list">
          {PUBLICATIONS.map((pub, index) => (
            <motion.article
              key={pub.id}
              className="publication-item"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="pub-meta">
                <span
                  className="pub-status"
                  style={{
                    backgroundColor: pub.accent,
                    color: '#FFFFFF',
                  }}
                >
                  {pub.status} · {pub.year}
                </span>
                <span className="pub-area">{pub.researchArea}</span>
              </div>

              <h3 className="pub-title">{pub.title}</h3>

              <div className="pub-footer">
                <span className="pub-journal">{pub.journal}</span>
                <a
                  href={pub.doi}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pub-doi-link"
                >
                  <span>View DOI</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
