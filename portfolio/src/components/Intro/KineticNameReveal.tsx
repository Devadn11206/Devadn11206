import React from 'react';
import { motion } from 'framer-motion';

export const KineticNameReveal: React.FC = () => {
  return (
    <div className="intro-kinetic-wrap" aria-hidden="true">
      <div className="intro-kinetic-mask">
        <motion.span
          className="intro-kinetic-serif"
          initial={{ y: '105%', rotate: 2 }}
          animate={{ y: '0%', rotate: 0 }}
          transition={{ duration: 0.85, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          D.
        </motion.span>
      </div>

      <div className="intro-kinetic-mask">
        <motion.span
          className="intro-kinetic-sans"
          initial={{ y: '105%', letterSpacing: '0.08em' }}
          animate={{ y: '0%', letterSpacing: '-0.035em' }}
          transition={{ duration: 0.95, delay: 1.12, ease: [0.22, 1, 0.36, 1] }}
        >
          DEVANANDU
        </motion.span>
      </div>

      <motion.span
        className="intro-vertical-rail"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 0.65, y: 0 }}
        transition={{ duration: 0.75, delay: 1.35, ease: [0.22, 1, 0.36, 1] }}
      >
        SCIENTIFIC ML · COMPUTATIONAL MATH
      </motion.span>
    </div>
  );
};
