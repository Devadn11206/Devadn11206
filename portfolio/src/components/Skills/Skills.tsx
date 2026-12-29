import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { TECH_DOMAINS, type DomainId, type TechDomain, type TechItem } from './skillsData';
import { TechnologyIcon } from './TechnologyIcon';
import { DomainIllustration } from './DomainIllustration';
import './Skills.css';

export const Skills: React.FC = () => {
  const [focusedDomain, setFocusedDomain] = useState<DomainId | null>(null);
  const [selectedTech, setSelectedTech] = useState<{
    item: TechItem;
    domain: TechDomain;
  } | null>(null);
  const reduced = useReducedMotion();

  const visibleDomains = focusedDomain
    ? TECH_DOMAINS.filter((d) => d.id === focusedDomain)
    : TECH_DOMAINS;

  const handleReset = () => {
    setFocusedDomain(null);
    setSelectedTech(null);
  };

  return (
    <section id="skills" className="section atlas-section">
      <div className="container">
        {/* Section Introduction */}
        <motion.div
          className="atlas-header"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <div className="atlas-top-row">
              <span className="section-label">06 · THE TECHNOLOGY ATLAS</span>
              <span className="atlas-evolving-badge">
                <span className="atlas-pulse-dot" />
                TECHNICAL INTERESTS / CONTINUOUSLY EVOLVING
              </span>
            </div>
            <h2 className="section-title">Tools, Frameworks &amp; Foundations</h2>
            <p className="atlas-supporting">
              The technologies and mathematical foundations behind the systems I research, design,
              and build.
            </p>
          </div>

          <div className="atlas-header-right">
            <div className="atlas-centerpiece-badge">
              <span className="atlas-cp-name">D. DEVANANDU</span>
              <span className="atlas-cp-sub">TECHNOLOGY ATLAS</span>
            </div>
            {(focusedDomain || selectedTech) && (
              <button type="button" className="atlas-reset-btn" onClick={handleReset}>
                <RotateCcw size={13} />
                <span>FULL ATLAS</span>
              </button>
            )}
          </div>
        </motion.div>

        {/* Interactive Domain Navigation */}
        <nav className="atlas-domain-nav" aria-label="Technology Domains">
          <button
            type="button"
            className={`atlas-nav-pill ${focusedDomain === null ? 'atlas-nav-pill--active' : ''}`}
            onClick={handleReset}
          >
            ALL DOMAINS (05)
          </button>
          {TECH_DOMAINS.map((dom) => (
            <button
              key={dom.id}
              type="button"
              className={`atlas-nav-pill ${focusedDomain === dom.id ? 'atlas-nav-pill--active' : ''}`}
              onClick={() => {
                setFocusedDomain(dom.id);
                setSelectedTech(null);
              }}
            >
              <span>{dom.num}</span>
              <span>{dom.title}</span>
            </button>
          ))}
        </nav>

        {/* Asymmetric Bento Technology Exhibition */}
        <div className={`atlas-bento-grid ${focusedDomain ? 'atlas-bento-grid--single' : ''}`}>
          {visibleDomains.map((domain, idx) => (
            <motion.article
              key={domain.id}
              className={`atlas-zone atlas-zone--${domain.id}`}
              style={{ borderTopColor: domain.accent }}
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="atlas-zone-header">
                <div>
                  <div className="atlas-zone-meta">
                    <span
                      className="atlas-zone-num"
                      style={{ backgroundColor: domain.accent, color: domain.textOnAccent }}
                    >
                      {domain.num}
                    </span>
                    <span className="atlas-zone-motif">{domain.motif}</span>
                  </div>
                  <h3 className="atlas-zone-title">{domain.title}</h3>
                  <p className="atlas-zone-desc">{domain.description}</p>
                </div>

                {!focusedDomain && (
                  <button
                    type="button"
                    className="atlas-expand-btn"
                    onClick={() => setFocusedDomain(domain.id)}
                  >
                    FOCUS ↗
                  </button>
                )}
              </div>

              <div className="atlas-illustration-box">
                <DomainIllustration domainId={domain.id} />
              </div>

              <div className="atlas-logos-stage">
                {domain.items.map((item) => {
                  const isActive = selectedTech?.item.id === item.id;
                  const logoPx = focusedDomain
                    ? item.tier === 'featured'
                      ? 76
                      : 52
                    : item.tier === 'featured'
                      ? 62
                      : 40;

                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      className={`atlas-brand-tile atlas-brand-tile--${item.tier} ${
                        isActive ? 'atlas-brand-tile--active' : ''
                      }`}
                      onClick={() => setSelectedTech({ item, domain })}
                      whileHover={reduced ? undefined : { y: -4, scale: 1.03 }}
                      whileTap={reduced ? undefined : { scale: 0.97 }}
                    >
                      <div className="atlas-brand-pedestal">
                        <TechnologyIcon item={item} size={logoPx} />
                      </div>
                      <span className="atlas-brand-name">{item.name}</span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Selected Technology Detail Panel */}
        <AnimatePresence>
          {selectedTech && (
            <motion.div
              className="atlas-detail-panel"
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: 10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="atlas-detail-left">
                <div className="atlas-detail-icon-box">
                  <TechnologyIcon item={selectedTech.item} size={52} />
                </div>
                <div>
                  <span
                    className="atlas-detail-badge"
                    style={{
                      backgroundColor: selectedTech.domain.accent,
                      color: selectedTech.domain.textOnAccent,
                    }}
                  >
                    {selectedTech.domain.num} · {selectedTech.domain.title}
                  </span>
                  <h4 className="atlas-detail-name">{selectedTech.item.name}</h4>
                </div>
              </div>

              <p className="atlas-detail-context">{selectedTech.item.context}</p>

              <button type="button" className="atlas-reset-btn" onClick={handleReset}>
                <RotateCcw size={13} />
                <span>RETURN TO ATLAS</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
