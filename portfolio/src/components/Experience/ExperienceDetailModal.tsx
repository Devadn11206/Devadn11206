import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { ExperienceEntry } from './experienceData';
import { OrganisationLogo } from './OrganisationLogo';

interface ExperienceDetailModalProps {
  entry: ExperienceEntry | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const ExperienceDetailModal: React.FC<ExperienceDetailModalProps> = ({
  entry,
  onClose,
  onPrev,
  onNext,
}) => {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!entry) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [entry, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {entry && (
        <motion.div
          className="exp-modal-backdrop"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="exp-modal-title"
        >
          <motion.div
            className="exp-modal-sheet"
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="exp-modal-topbar">
              <div className="exp-modal-nav">
                <button
                  type="button"
                  className="exp-modal-step-btn"
                  onClick={onPrev}
                  aria-label="Previous experience"
                >
                  <ArrowLeft size={15} />
                </button>
                <span className="exp-modal-ref">
                  EXPERIENCE {entry.num} · {entry.trackLabel}
                </span>
                <button
                  type="button"
                  className="exp-modal-step-btn"
                  onClick={onNext}
                  aria-label="Next experience"
                >
                  <ArrowRight size={15} />
                </button>
              </div>

              <button
                type="button"
                className="exp-modal-close"
                onClick={onClose}
                aria-label="Close experience details"
              >
                <X size={16} />
                <span>CLOSE</span>
              </button>
            </div>

            <div className="exp-modal-identity">
              <OrganisationLogo
                organization={entry.organization}
                logoSrc={entry.logoSrc}
                monogram={entry.monogram}
                accent={entry.accent}
              />
              <div>
                <span className="exp-date-badge">{entry.period}</span>
                <h3 id="exp-modal-title" className="exp-modal-org">
                  {entry.organization}
                </h3>
                <p className="exp-modal-role">{entry.role}</p>
              </div>
            </div>

            <div className="exp-modal-section">
              <h4>WORK &amp; RESEARCH FOCUS</h4>
              <p className="exp-modal-desc">{entry.description}</p>
            </div>

            <div className="exp-modal-section">
              <h4>KEY TOPICS &amp; METHODS</h4>
              <div className="exp-drawer-pills">
                {entry.topics.map((topic) => (
                  <span key={topic} className="exp-topic-pill">
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
