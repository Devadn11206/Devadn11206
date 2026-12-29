import React from 'react';
import { motion } from 'framer-motion';

interface PublicationArtworkProps {
  id: 'csf-2026' | 'mplb-2026';
  mouse: { x: number; y: number };
}

export const PublicationArtwork: React.FC<PublicationArtworkProps> = ({ id, mouse }) => {
  if (id === 'csf-2026') {
    // Publication 01: Nonlinear wave structures, optical propagation & soliton graphics (Cobalt + Coral)
    return (
      <div className="pub-artwork-wrap">
        <svg viewBox="0 0 400 280" fill="none" className="pub-artwork-svg" aria-hidden="true">
          <rect width="400" height="280" fill="#F4F0E6" />
          {/* Optical fiber waveguide channel */}
          <rect
            x="24"
            y="72"
            width="352"
            height="136"
            fill="#EAE5DA"
            stroke="#292929"
            strokeWidth="1.8"
          />
          <line
            x1="24"
            y1="140"
            x2="376"
            y2="140"
            stroke="#292929"
            strokeOpacity="0.25"
            strokeDasharray="5 5"
          />

          <motion.g style={{ x: mouse.x * 10, y: mouse.y * 6 }}>
            <path
              d="M 24 140 C 78 140, 118 68, 168 68 C 218 68, 258 212, 308 212 C 342 212, 362 140, 376 140"
              stroke="#244BFF"
              strokeWidth="3.2"
              fill="none"
            />
            <path
              d="M 24 140 C 86 140, 134 196, 194 196 C 254 196, 294 86, 376 140"
              stroke="#FF593D"
              strokeWidth="2.4"
              strokeDasharray="6 4"
              fill="none"
            />
            <circle cx="168" cy="68" r="8" fill="#FF593D" stroke="#292929" strokeWidth="1.8" />
            <circle cx="308" cy="212" r="8" fill="#244BFF" stroke="#292929" strokeWidth="1.8" />
          </motion.g>

          <text
            x="24"
            y="48"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            fill="#292929"
          >
            FIG. A · OPTICAL SOLITON PROPAGATION
          </text>
        </svg>
      </div>
    );
  }

  // Publication 02: Higher-order wave & activation-function curves (Acid Yellow + Coral)
  return (
    <div className="pub-artwork-wrap">
      <svg viewBox="0 0 400 280" fill="none" className="pub-artwork-svg" aria-hidden="true">
        <rect width="400" height="280" fill="#292929" />
        {/* Coordinate axes */}
        <line x1="36" y1="224" x2="364" y2="224" stroke="#F4F0E6" strokeOpacity="0.4" />
        <line x1="200" y1="36" x2="200" y2="244" stroke="#F4F0E6" strokeOpacity="0.4" />

        <motion.g style={{ x: mouse.x * -10, y: mouse.y * 6 }}>
          {/* Activation-inspired smooth sigmoid/tanh curve */}
          <path
            d="M 44 206 C 128 206, 152 140, 200 140 C 248 140, 272 74, 356 74"
            stroke="#E8F044"
            strokeWidth="3.5"
            fill="none"
          />
          {/* Higher-order oscillatory wave envelope */}
          <path
            d="M 44 140 Q 96 68, 148 140 T 252 140 T 356 140"
            stroke="#FF593D"
            strokeWidth="2.4"
            fill="none"
          />
          <circle cx="200" cy="140" r="7" fill="#E8F044" stroke="#292929" strokeWidth="1.8" />
          <circle cx="148" cy="140" r="5" fill="#A7E8CE" />
          <circle cx="252" cy="140" r="5" fill="#A7E8CE" />
        </motion.g>

        <text
          x="36"
          y="36"
          fontFamily="JetBrains Mono, monospace"
          fontSize="10"
          fill="#E8F044"
        >
          FIG. B · ACTIVATION &amp; WAVE EVOLUTION
        </text>
      </svg>
    </div>
  );
};
