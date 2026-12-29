import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { ExperienceEntry } from './experienceData';
import { OrganisationLogo } from './OrganisationLogo';

interface ExperienceItemProps {
  entry: ExperienceEntry;
  index: number;
  expanded: boolean;
  onToggle: () => void;
}

export const ExperienceItem: React.FC<ExperienceItemProps> = ({
  entry,
  index,
  expanded,
  onToggle,
}) => {
  const reduced = useReducedMotion();

  return (
    <motion.article
      className={`exp-item ${expanded ? 'exp-item--expanded' : ''}`}
      initial={reduced ? false : { opacity: 0, x: -18 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Colour-coded Timeline Node */}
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
        onClick={onToggle}
        role="button"
        tabIndex={0}
        aria-expanded={expanded}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggle();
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
              <div className="exp-topics-inline">
                {entry.topics.join(' · ')}
              </div>
              <span className="exp-expand-cue">
                <span>{expanded ? 'LESS' : 'DETAILS'}</span>
                <ChevronDown
                  size={14}
                  style={{
                    transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s ease',
                  }}
                />
              </span>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              className="exp-expanded-drawer"
              initial={reduced ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={reduced ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="exp-drawer-inner">
                <span className="exp-drawer-label">KEY TOPICS &amp; METHODS</span>
                <div className="exp-drawer-pills">
                  {entry.topics.map((topic) => (
                    <span key={topic} className="exp-topic-pill">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
};
