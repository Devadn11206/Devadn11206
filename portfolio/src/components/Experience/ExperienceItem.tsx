import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ExperienceEntry } from './experienceData';
import { OrganisationLogo } from './OrganisationLogo';

interface ExperienceItemProps {
  entry: ExperienceEntry;
  index: number;
  onSelect: () => void;
}

export const ExperienceItem: React.FC<ExperienceItemProps> = ({
  entry,
  index,
  onSelect,
}) => {
  const reduced = useReducedMotion();

  return (
    <motion.article
      className="exp-item"
      initial={reduced ? false : { opacity: 0, x: -18 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="exp-node"
        style={{ backgroundColor: entry.accent }}
        initial={reduced ? false : { scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.35, delay: index * 0.08 }}
      />

      <div
        className="exp-card"
        onClick={onSelect}
        role="button"
        tabIndex={0}
        aria-label={`Inspect experience ${entry.num}: ${entry.organization}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect();
          }
        }}
      >
        <div className="exp-card-grid">
          <OrganisationLogo
            organization={entry.organization}
            logoSrc={entry.logoSrc}
            monogram={entry.monogram}
            accent={entry.accent}
          />

          <div className="exp-card-body">
            <div className="exp-card-meta-row">
              <span className="exp-num-tag">
                {entry.num} · {entry.trackLabel}
              </span>
              <span className="exp-date-badge">{entry.period}</span>
            </div>

            <h3 className="exp-org-title">{entry.organization}</h3>
            <p className="exp-role-title">{entry.role}</p>
            <p className="exp-desc">{entry.description}</p>

            <div className="exp-card-footer">
              <div className="exp-topics-inline">{entry.topics.join(' · ')}</div>
              <span className="exp-inspect-btn">
                <span>INSPECT ROLE</span>
                <ArrowUpRight size={14} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
};
