import React from 'react';
import { motion } from 'framer-motion';

export const CoordinateGrid: React.FC = () => {
  return (
    <motion.div
      className="intro-coord-grid"
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.85 }}
    >
      <svg className="coord-svg" viewBox="0 0 1200 800" preserveAspectRatio="none" fill="none">
        <motion.line
          x1="0"
          y1="220"
          x2="1200"
          y2="220"
          stroke="#202020"
          strokeOpacity="0.08"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.line
          x1="0"
          y1="580"
          x2="1200"
          y2="580"
          stroke="#202020"
          strokeOpacity="0.08"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.line
          x1="420"
          y1="0"
          x2="420"
          y2="800"
          stroke="#202020"
          strokeOpacity="0.07"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.line
          x1="860"
          y1="0"
          x2="860"
          y2="800"
          stroke="#202020"
          strokeOpacity="0.07"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      <motion.span
        className="coord-tag coord-tag--tl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.55 }}
        transition={{ delay: 1.2, duration: 0.5 }}
      >
        λ = 2026 · PDE / SCIML
      </motion.span>
      <motion.span
        className="coord-tag coord-tag--br"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.55 }}
        transition={{ delay: 1.35, duration: 0.5 }}
      >
        13.0827° N, 80.2707° E
      </motion.span>
    </motion.div>
  );
};
