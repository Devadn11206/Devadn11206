import React from 'react';
import { motion } from 'framer-motion';
import portraitImg from '../../assets/portrait.jpg';

export const PortraitReveal: React.FC = () => {
  return (
    <div className="intro-portrait-stage">
      {/* Scene 4: Layered geometric field (2.6s - 3.6s) */}
      <motion.div
        className="portrait-shape portrait-shape--cobalt"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.92 }}
        transition={{ duration: 0.8, delay: 2.6, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        className="portrait-shape portrait-shape--pink"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.9 }}
        transition={{ duration: 0.8, delay: 2.75, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        className="portrait-shape portrait-shape--mint"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.85 }}
        transition={{ duration: 0.75, delay: 2.9, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        className="portrait-shape portrait-shape--tangerine"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.9 }}
        transition={{ duration: 0.7, delay: 3.05, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Fine curved SVG accent around portrait */}
      <motion.svg
        className="portrait-arc-svg"
        viewBox="0 0 360 420"
        fill="none"
        initial={{ opacity: 0, rotate: -10 }}
        animate={{ opacity: 1, rotate: 0 }}
        transition={{ duration: 1.0, delay: 3.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <path
          d="M 28 210 C 28 85, 332 85, 332 210"
          stroke="#202020"
          strokeWidth="1.2"
          strokeOpacity="0.28"
          strokeDasharray="5 6"
        />
        <circle cx="322" cy="118" r="7" fill="#F6C94B" />
        <circle cx="44" cy="312" r="5" fill="#B72A60" />
      </motion.svg>

      {/* Scene 5: Artistic Arch Clip-Path Portrait Reveal (3.6s - 4.8s) */}
      <motion.div
        className="intro-portrait-frame"
        layoutId="hero-portrait"
        initial={{
          clipPath: 'inset(100% 0% 0% 0% round 180px 180px 24px 24px)',
          scale: 1.08,
          opacity: 0.35,
        }}
        animate={{
          clipPath: 'inset(0% 0% 0% 0% round 180px 180px 24px 24px)',
          scale: 1,
          opacity: 1,
        }}
        transition={{
          duration: 1.15,
          delay: 3.6,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <img
          src={portraitImg}
          alt="D. Devanandu"
          className="intro-portrait-img"
        />
      </motion.div>

      {/* Scene 6: Governing Equation Signature (4.7s - 5.8s) */}
      <motion.div
        className="intro-equation-chip"
        initial={{ opacity: 0, y: 14, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 4.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="intro-eq-dot" />
        <code>i ∂ψ/∂z + ½ ∂²ψ/∂t² + γ|ψ|²ψ = 0</code>
      </motion.div>
    </div>
  );
};
