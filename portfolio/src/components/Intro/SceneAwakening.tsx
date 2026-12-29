import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const SceneAwakening: React.FC = () => {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className="os-awakening"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Dot -> Growing Botanical Emblem */}
      <motion.svg
        width="92"
        height="92"
        viewBox="-44 -44 88 88"
        fill="none"
        className="os-awakening-flower"
        aria-hidden="true"
      >
        <motion.circle
          cx="0"
          cy="0"
          r="5"
          fill="#244BFF"
          initial={reduced ? false : { scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.28 }}
        />
        {[0, 60, 120, 180, 240, 300].map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          const cx = Math.cos(rad) * 18;
          const cy = Math.sin(rad) * 18;
          const fills = ['#E8F044', '#F2B5C4', '#A7E8CE', '#FF593D', '#E8F044', '#F2B5C4'];
          return (
            <motion.circle
              key={deg}
              cx={cx}
              cy={cy}
              r="11"
              fill={fills[i]}
              stroke="#292929"
              strokeWidth="1.6"
              initial={reduced ? false : { scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.95 }}
              transition={{ duration: 0.45, delay: 0.2 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            />
          );
        })}
        <circle cx="0" cy="0" r="6" fill="#244BFF" stroke="#292929" strokeWidth="1.6" />
      </motion.svg>

      {/* Travelling Particle & Editorial Line */}
      <div className="os-awakening-track-wrap">
        <motion.div
          className="os-awakening-line"
          initial={reduced ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.75, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
        />
        {!reduced && (
          <motion.span
            className="os-awakening-particle"
            initial={{ left: '0%', opacity: 1, scale: 0.8 }}
            animate={{ left: '100%', opacity: [1, 1, 0], scale: [0.8, 1.3, 0.9] }}
            transition={{ duration: 0.85, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          />
        )}
      </div>

      <motion.h1
        className="os-awakening-title"
        layoutId="hero-wordmark"
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.48 }}
      >
        DEVANANDU OS
      </motion.h1>

      <motion.p
        className="os-awakening-sub"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.65 }}
      >
        PERSONAL DIGITAL SPACE / 2026
      </motion.p>

      <div className="os-awakening-loader">
        <span className="os-init-label">SYSTEM INITIALISING...</span>
        <div className="os-init-track">
          <motion.div
            className="os-init-fill"
            initial={reduced ? { width: '100%' } : { width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>
    </motion.div>
  );
};
