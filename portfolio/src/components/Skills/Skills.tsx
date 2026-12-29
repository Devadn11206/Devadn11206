import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { TECH_DOMAINS, type DomainId, type TechDomain, type TechItem } from './skillsData';
import { TechnologyIcon } from './TechnologyIcon';
import './Skills.css';

export const Skills: React.FC = () => {
  const [activeDomain, setActiveDomain] = useState<DomainId | null>(null);
  const [selectedTech, setSelectedTech] = useState<{
    item: TechItem;
    domain: TechDomain;
  } | null>(null);
  const reduced = useReducedMotion();

  const handleReset = () => {
    setActiveDomain(null);
    setSelectedTech(null);
  };

  return (
    <section id="skills" className="section eco-section">
      <div className="container">
        {/* Section Introduction */}
        <motion.div
          className="eco-header"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <div className="eco-top-row">
              <span className="section-label">06 · Technical Ecosystem</span>
              <span className="eco-evolving-badge">
                <span className="eco-pulse-dot" />
                TECHNICAL INTERESTS / CONTINUOUSLY EVOLVING
              </span>
            </div>
            <h2 className="section-title">Tools, Frameworks &amp; Foundations</h2>
            <p className="eco-supporting">
              An evolving collection of tools, technologies, and concepts I use to explore
              scientific computing, build intelligent systems, and engineer practical AI
              applications.
            </p>
          </div>

          <div className="eco-header-actions">
            <span className="eco-explore-hint">EXPLORE THE ECOSYSTEM ↗</span>
            {(activeDomain || selectedTech) && (
              <button type="button" className="eco-reset-btn" onClick={handleReset}>
                <RotateCcw size={13} />
                <span>FULL ECOSYSTEM</span>
              </button>
            )}
          </div>
        </motion.div>

        {/* Central Constellation Hub + Domain Selector */}
        <div className="eco-universe-wrap">
          <div className="eco-central-hub">
            <span className="eco-hub-name">D. DEVANANDU</span>
            <span className="eco-hub-sub">TECHNICAL ECOSYSTEM</span>
            <svg className="eco-constellation-lines" viewBox="0 0 800 56" fill="none" aria-hidden="true">
              {[80, 240, 400, 560, 720].map((tx, idx) => {
                const dom = TECH_DOMAINS[idx];
                const isLit = !activeDomain || activeDomain === dom.id;
                return (
                  <motion.path
                    key={dom.id}
                    d={`M 400 0 C 400 28, ${tx} 28, ${tx} 56`}
                    stroke={isLit ? dom.accent : '#292929'}
                    strokeOpacity={isLit ? 0.9 : 0.18}
                    strokeWidth={isLit ? 2.2 : 1.2}
                    initial={reduced ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.85, delay: idx * 0.08 }}
                  />
                );
              })}
            </svg>
          </div>

          {/* 5 Connected Domain Clusters */}
          <div className="eco-domains-grid">
            {TECH_DOMAINS.map((domain, dIdx) => {
              const isFocused = !activeDomain || activeDomain === domain.id;
              const isSelectedDomain = activeDomain === domain.id;

              return (
                <motion.div
                  key={domain.id}
                  className={`eco-domain-cluster ${isSelectedDomain ? 'eco-domain-cluster--active' : ''} ${
                    !isFocused ? 'eco-domain-cluster--subdued' : ''
                  }`}
                  style={{ borderTopColor: domain.accent }}
                  initial={reduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: dIdx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  onMouseEnter={() => {
                    if (!selectedTech) setActiveDomain(domain.id);
                  }}
                  onMouseLeave={() => {
                    if (!selectedTech) setActiveDomain(null);
                  }}
                >
                  <button
                    type="button"
                    className="eco-domain-header-btn"
                    onClick={() =>
                      setActiveDomain((prev) => (prev === domain.id ? null : domain.id))
                    }
                  >
                    <div className="eco-domain-top">
                      <span
                        className="eco-domain-num"
                        style={{ backgroundColor: domain.accent, color: domain.textOnAccent }}
                      >
                        {domain.num}
                      </span>
                      <span className="eco-domain-motif">{domain.motif}</span>
                    </div>
                    <h3 className="eco-domain-title">{domain.title}</h3>
                    <p className="eco-domain-desc">{domain.description}</p>
                  </button>

                  <div className="eco-tech-nodes">
                    {domain.items.map((item) => {
                      const isTechActive = selectedTech?.item.id === item.id;
                      return (
                        <motion.button
                          key={item.id}
                          type="button"
                          className={`eco-tech-node ${isTechActive ? 'eco-tech-node--active' : ''}`}
                          title={item.name}
                          onClick={() => {
                            setActiveDomain(domain.id);
                            setSelectedTech({ item, domain });
                          }}
                          whileHover={reduced ? undefined : { y: -2, scale: 1.03 }}
                          whileTap={reduced ? undefined : { scale: 0.97 }}
                        >
                          <TechnologyIcon item={item} />
                          <span>{item.name}</span>
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Selected Technology Detail Panel */}
        <AnimatePresence>
          {selectedTech && (
            <motion.div
              className="eco-detail-panel"
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: 10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="eco-detail-left">
                <div className="eco-detail-icon-box">
                  <TechnologyIcon item={selectedTech.item} />
                </div>
                <div>
                  <span
                    className="eco-detail-domain-badge"
                    style={{
                      backgroundColor: selectedTech.domain.accent,
                      color: selectedTech.domain.textOnAccent,
                    }}
                  >
                    {selectedTech.domain.num} · {selectedTech.domain.title}
                  </span>
                  <h4 className="eco-detail-name">{selectedTech.item.name}</h4>
                </div>
              </div>

              <p className="eco-detail-context">{selectedTech.item.context}</p>

              <button type="button" className="eco-reset-btn" onClick={handleReset}>
                <RotateCcw size={13} />
                <span>RETURN TO FULL ECOSYSTEM</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
