import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { ResearchDirection, ResearchTopicId } from './researchData';

interface ResearchNavigatorProps {
  directions: ResearchDirection[];
  activeId: ResearchTopicId;
  onSelect: (id: ResearchTopicId) => void;
}

export const ResearchNavigator: React.FC<ResearchNavigatorProps> = ({
  directions,
  activeId,
  onSelect,
}) => {
  const reduced = useReducedMotion();

  return (
    <div className="lab-navigator" role="tablist" aria-label="Research Directions">
      {directions.map((dir) => {
        const isActive = dir.id === activeId;
        return (
          <motion.button
            key={dir.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`lab-nav-item ${isActive ? 'lab-nav-item--active' : ''}`}
            onClick={() => onSelect(dir.id)}
            whileHover={reduced ? undefined : { x: 4 }}
            transition={{ duration: 0.2 }}
          >
            <div className="lab-nav-row">
              <span
                className="lab-nav-num"
                style={{
                  backgroundColor: isActive ? dir.accent : 'transparent',
                  color: isActive && dir.accent === '#244BFF' ? '#FFFFFF' : '#292929',
                }}
              >
                {dir.num}
              </span>
              <span className="lab-nav-title">{dir.title}</span>
            </div>

            {isActive && (
              <motion.p
                className="lab-nav-desc"
                initial={reduced ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.25 }}
              >
                {dir.summary}
              </motion.p>
            )}
          </motion.button>
        );
      })}
    </div>
  );
};
