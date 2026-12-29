import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface MolecularInteractionVisualProps {
  mode: 'microtubule' | 'hbond';
}

export const MolecularInteractionVisual: React.FC<MolecularInteractionVisualProps> = ({
  mode,
}) => {
  const reduced = useReducedMotion();

  if (mode === 'microtubule') {
    const cols = 10;
    const rows = 4;
    return (
      <svg viewBox="0 0 640 260" fill="none" className="lab-svg">
        <rect x="0" y="0" width="640" height="260" fill="#F4F0E6" />
        {/* Cylindrical boundary lines */}
        <line x1="48" y1="54" x2="592" y2="54" stroke="#292929" strokeWidth="2" />
        <line x1="48" y1="210" x2="592" y2="210" stroke="#292929" strokeWidth="2" />

        {Array.from({ length: rows }).map((_, r) =>
          Array.from({ length: cols }).map((__, c) => {
            const cx = 82 + c * 52 + (r % 2) * 14;
            const cy = 78 + r * 36;
            const isExcited = c === 4 || c === 5;
            return (
              <motion.circle
                key={`${r}-${c}`}
                cx={cx}
                cy={cy}
                r={12}
                fill={isExcited ? '#FF593D' : (r + c) % 2 === 0 ? '#A7E8CE' : '#E8F044'}
                stroke="#292929"
                strokeWidth="1.6"
                animate={
                  reduced || !isExcited
                    ? undefined
                    : { scale: [1, 1.14, 1] }
                }
                transition={{ duration: 2.4, repeat: Infinity, delay: r * 0.2 }}
              />
            );
          })
        )}

        <text x="48" y="36" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#292929">
          TUBULIN PROTOFILAMENT LATTICE · COUPLED EXCITATION
        </text>
      </svg>
    );
  }

  // Hydrogen Bonding in Protein Systems
  return (
    <svg viewBox="0 0 640 260" fill="none" className="lab-svg">
      <rect x="0" y="0" width="640" height="260" fill="#F4F0E6" />
      {/* Backbone covalent segments */}
      <line x1="80" y1="130" x2="220" y2="130" stroke="#292929" strokeWidth="3" />
      <line x1="420" y1="130" x2="560" y2="130" stroke="#292929" strokeWidth="3" />

      {/* Hydrogen bond dashed interaction */}
      <motion.line
        x1="242"
        y1="130"
        x2="398"
        y2="130"
        stroke="#244BFF"
        strokeWidth="3"
        strokeDasharray="8 6"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: reduced ? 0 : 1, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Donor D, Hydrogen H, Acceptor A */}
      <circle cx="140" cy="130" r="22" fill="#A7E8CE" stroke="#292929" strokeWidth="2" />
      <text x="134" y="135" fontFamily="JetBrains Mono, monospace" fontSize="14" fontWeight="700" fill="#292929">
        D
      </text>

      <circle cx="225" cy="130" r="15" fill="#E8F044" stroke="#292929" strokeWidth="2" />
      <text x="220" y="135" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="700" fill="#292929">
        H
      </text>

      <circle cx="420" cy="130" r="22" fill="#F2B5C4" stroke="#292929" strokeWidth="2" />
      <text x="414" y="135" fontFamily="JetBrains Mono, monospace" fontSize="14" fontWeight="700" fill="#292929">
        A
      </text>

      <text x="262" y="108" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#244BFF">
        H-BOND ··· INTERACTION
      </text>
      <text x="80" y="42" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#292929">
        PROTEIN BACKBONE DONOR–ACCEPTOR GEOMETRY
      </text>
    </svg>
  );
};
