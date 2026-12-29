import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface WaveDynamicsVisualProps {
  mode: 'hnls' | 'anticubic' | 'optics';
}

export const WaveDynamicsVisual: React.FC<WaveDynamicsVisualProps> = ({ mode }) => {
  const reduced = useReducedMotion();

  if (mode === 'optics') {
    return (
      <svg viewBox="0 0 640 260" fill="none" className="lab-svg">
        <rect x="0" y="0" width="640" height="260" fill="#F4F0E6" />
        {/* Optical waveguide core */}
        <rect x="24" y="68" width="592" height="124" fill="#EAE5DA" stroke="#292929" strokeWidth="1.8" />
        <line x1="24" y1="130" x2="616" y2="130" stroke="#292929" strokeOpacity="0.3" strokeDasharray="5 5" />

        {/* Propagating optical soliton envelope */}
        <motion.path
          d="M 24 130 Q 110 74, 196 130 T 368 130 T 540 130 L 616 130"
          stroke="#244BFF"
          strokeWidth="3"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: reduced ? 0 : 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M 24 130 Q 110 186, 196 130 T 368 130 T 540 130 L 616 130"
          stroke="#FF593D"
          strokeWidth="2.2"
          strokeDasharray="6 4"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: reduced ? 0 : 1.25, ease: [0.22, 1, 0.36, 1] }}
        />

        <circle cx="196" cy="130" r="6" fill="#E8F044" stroke="#292929" strokeWidth="1.5" />
        <circle cx="368" cy="130" r="6" fill="#A7E8CE" stroke="#292929" strokeWidth="1.5" />
        <text x="36" y="54" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#292929">
          NONLINEAR WAVEGUIDE CORE · PROPAGATION z →
        </text>
      </svg>
    );
  }

  if (mode === 'anticubic') {
    return (
      <svg viewBox="0 0 640 260" fill="none" className="lab-svg">
        <rect x="0" y="0" width="640" height="260" fill="#F4F0E6" />
        <line x1="36" y1="205" x2="604" y2="205" stroke="#292929" strokeWidth="1.6" />
        <line x1="320" y1="28" x2="320" y2="220" stroke="#292929" strokeOpacity="0.25" strokeDasharray="4 4" />

        {/* Bright + Anticubic localized profile */}
        <motion.path
          d="M 48 202 C 160 202, 230 194, 276 112 C 298 72, 310 48, 320 48 C 330 48, 342 72, 364 112 C 410 194, 480 202, 592 202"
          stroke="#FF593D"
          strokeWidth="3"
          fill="rgba(255, 89, 61, 0.12)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: reduced ? 0 : 1.15, ease: [0.22, 1, 0.36, 1] }}
        />

        <circle cx="320" cy="48" r="7" fill="#E8F044" stroke="#292929" strokeWidth="1.6" />
        <text x="36" y="42" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#292929">
          ANTICUBIC INTENSITY ENVELOPE |ψ(x, t)|²
        </text>
      </svg>
    );
  }

  // Default: HNLS evolving nonlinear wave patterns
  return (
    <svg viewBox="0 0 640 260" fill="none" className="lab-svg">
      <rect x="0" y="0" width="640" height="260" fill="#F4F0E6" />
      {[0, 1, 2, 3].map((layer) => {
        const yBase = 68 + layer * 42;
        return (
          <motion.path
            key={layer}
            d={`M 32 ${yBase} Q 120 ${yBase - 34}, 208 ${yBase} T 384 ${yBase} T 560 ${yBase} L 608 ${yBase}`}
            stroke={layer === 0 ? '#244BFF' : layer === 1 ? '#FF593D' : '#292929'}
            strokeOpacity={1 - layer * 0.2}
            strokeWidth={2.5 - layer * 0.35}
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: reduced ? 0 : 0.9 + layer * 0.15, ease: [0.22, 1, 0.36, 1] }}
          />
        );
      })}
      <text x="32" y="34" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#292929">
        HIGHER-ORDER NLSE · DISPERSIVE WAVE EVOLUTION (t₀ → t₃)
      </text>
    </svg>
  );
};
