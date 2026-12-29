import React from 'react';
import { motion } from 'framer-motion';

const WORDMARK_CHARS = 'D. DEVANANDU'.split('');

export const OpeningWordmark: React.FC = () => {
  return (
    <div className="intro-scene-1">
      <motion.div className="intro-wordmark-row" layoutId="hero-wordmark">
        <span className="intro-wordmark-dot" />
        <span className="intro-wordmark-letters" aria-label="D. Devanandu">
          {WORDMARK_CHARS.map((char, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: 0.08 + idx * 0.035,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ display: 'inline-block', whiteSpace: char === ' ' ? 'pre' : 'normal' }}
            >
              {char}
            </motion.span>
          ))}
        </span>
      </motion.div>

      <motion.div
        className="intro-hairline"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      />

      <motion.span
        className="intro-year-label"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        PERSONAL PORTFOLIO / 2026
      </motion.span>
    </div>
  );
};
