import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const RESEARCH_AREAS = [
  'Physics-Informed Neural Networks',
  'Nonlinear Schrödinger Equations',
  'Scientific Machine Learning',
  'Computational Mathematics',
  'Numerical Simulations',
  'Nonlinear Optical Systems',
];

export const ResearchWindow: React.FC = () => {
  const reduced = useReducedMotion();

  return (
    <div className="os-research-layout">
      <div className="os-research-eq-bar">
        <span className="os-eq-badge">NOTEBOOK · NLSE</span>
        <code>i ∂ψ/∂z + ½ ∂²ψ/∂t² + γ|ψ|²ψ = 0</code>
      </div>

      <div className="os-research-visual">
        <svg viewBox="0 0 360 110" fill="none" className="os-research-svg" aria-hidden="true">
          <rect width="360" height="110" fill="#F4F0E6" stroke="#292929" strokeWidth="1.5" />
          <line x1="14" y1="55" x2="346" y2="55" stroke="#292929" strokeOpacity="0.2" strokeDasharray="4 4" />
          <motion.path
            d="M 14 55 Q 72 12, 130 55 T 246 55 T 346 55"
            stroke="#244BFF"
            strokeWidth="2.4"
            initial={reduced ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M 14 55 Q 84 94, 154 55 T 294 55 T 346 55"
            stroke="#FF593D"
            strokeWidth="1.8"
            strokeDasharray="5 3"
            initial={reduced ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          />
          <circle cx="130" cy="55" r="4.5" fill="#E8F044" stroke="#292929" strokeWidth="1.3" />
          <circle cx="246" cy="55" r="4.5" fill="#A7E8CE" stroke="#292929" strokeWidth="1.3" />
        </svg>
      </div>

      <div className="os-research-chips">
        {RESEARCH_AREAS.map((area) => (
          <span key={area} className="os-mini-chip">
            {area}
          </span>
        ))}
      </div>
    </div>
  );
};
