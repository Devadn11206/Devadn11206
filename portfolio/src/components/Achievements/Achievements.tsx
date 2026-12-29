import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { HACKATHON_AWARDS, RECOGNITION_PUBLICATIONS } from './recognitionData';
import './Achievements.css';

export const Achievements: React.FC = () => {
  const [activeAwardId, setActiveAwardId] = useState<string | null>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const reduced = useReducedMotion();

  return (
    <section
      id="achievements"
      className="section rec-section"
      onMouseMove={(e) => {
        if (reduced) return;
        const rect = e.currentTarget.getBoundingClientRect();
        setMouse({
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
        });
      }}
    >
      <div className="container">
        {/* Section Introduction */}
        <motion.div
          className="rec-header"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <div className="rec-top-row">
              <span className="section-label">07 · Recognition</span>
              <span className="rec-archival-tag">
                PERSONAL ACHIEVEMENT RECORD / 2025—2026
              </span>
            </div>
            <h2 className="section-title">Honors, Research &amp; Recognition</h2>
            <p className="rec-supporting">
              Milestones, research contributions, and credentials gathered through experimentation,
              collaboration, and continuous learning.
            </p>
          </div>
        </motion.div>

        {/* AREA A — FEATURED RESEARCH PUBLICATIONS */}
        <div className="rec-area">
          <div className="rec-area-bar">
            <span className="rec-area-kicker">AREA A · RESEARCH PUBLICATIONS</span>
            <span className="rec-area-count">02 PEER-REVIEWED ENTRIES</span>
          </div>

          <div className="rec-pub-gallery">
            {RECOGNITION_PUBLICATIONS.map((pub, idx) => (
              <motion.article
                key={pub.id}
                className={`rec-pub-artefact rec-pub-artefact--${pub.id}`}
                initial={reduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="rec-pub-cover-col">
                  <motion.div
                    className="rec-pub-cover-frame"
                    style={reduced ? undefined : { x: mouse.x * 7, y: mouse.y * 5 }}
                  >
                    <img
                      src={pub.coverSrc}
                      alt={`${pub.journal} cover`}
                      className="rec-pub-cover-img"
                    />
                  </motion.div>
                </div>

                <div className="rec-pub-body">
                  <div className="rec-pub-top">
                    <span className="rec-pub-num">{pub.num}</span>
                    <div className="rec-pub-badges">
                      <span
                        className="rec-status-pill"
                        style={{
                          backgroundColor: pub.accent,
                          color: pub.status === 'Published' ? '#FFFFFF' : '#292929',
                        }}
                      >
                        {pub.status.toUpperCase()}
                      </span>
                      <span className="rec-year-pill">{pub.year}</span>
                    </div>
                  </div>

                  <div className="rec-pub-publisher-row">
                    <img
                      src={pub.publisherLogoSrc}
                      alt={`${pub.publisher} logo`}
                      className="rec-pub-logo"
                    />
                    <span className="rec-pub-journal-name">{pub.journal}</span>
                  </div>

                  <h3 className="rec-pub-title">{pub.title}</h3>

                  <div className="rec-pub-footer">
                    <span className="rec-pub-publisher-text">{pub.publisher}</span>
                    <a
                      href={pub.doi}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rec-doi-btn"
                    >
                      <span>VIEW DOI</span>
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* AREA B — AWARDS & HACKATHON RECOGNITION */}
        <div className="rec-area">
          <div className="rec-area-bar">
            <span className="rec-area-kicker">AREA B · AWARDS &amp; HACKATHON RECOGNITION</span>
            <span className="rec-area-count">04 HONORS</span>
          </div>

          <div className="rec-award-wall">
            {HACKATHON_AWARDS.map((award, idx) => {
              const isExpanded = activeAwardId === award.id;
              return (
                <motion.article
                  key={award.id}
                  className={`rec-award-tile rec-award-tile--${award.span}`}
                  style={{ borderTopColor: award.accent }}
                  initial={reduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setActiveAwardId(isExpanded ? null : award.id)}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isExpanded}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveAwardId(isExpanded ? null : award.id);
                    }
                  }}
                >
                  <div className="rec-award-top">
                    <span
                      className="rec-award-emblem"
                      style={{
                        backgroundColor: award.accent,
                        color: award.accent === '#244BFF' ? '#FFFFFF' : '#292929',
                      }}
                    >
                      {award.monogram}
                    </span>
                    <span className="rec-award-year">{award.year}</span>
                  </div>

                  <h3 className="rec-award-title">{award.event}</h3>
                  <p className="rec-award-role">{award.recognition}</p>

                  {isExpanded && award.organizer && (
                    <p className="rec-award-org">Organizer: {award.organizer}</p>
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
