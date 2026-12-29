import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { ProjectId } from './projectsData';
import { SciAgentInteractiveVisual } from './SciAgentInteractiveVisual';
import { FedMedInteractiveVisual } from './FedMedInteractiveVisual';
import { AwiInteractiveVisual } from './AwiInteractiveVisual';
import { RagxInteractiveVisual } from './RagxInteractiveVisual';

interface ProjectVisualProps {
  id: ProjectId;
  mouse: { x: number; y: number };
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ id, mouse }) => {
  const reduced = useReducedMotion();
  const px = reduced ? 0 : mouse.x * 8;
  const py = reduced ? 0 : mouse.y * 6;

  switch (id) {
    case 'sciagent':
      return <SciAgentInteractiveVisual mouse={mouse} />;

    case 'fedmedvision':
      return <FedMedInteractiveVisual mouse={mouse} />;

    case 'awi':
      return <AwiInteractiveVisual mouse={mouse} />;

    case 'ragx':
      return <RagxInteractiveVisual mouse={mouse} />;

    case 'railpulse':
      // Railway network map + delay propagation & uncertainty band
      return (
        <svg viewBox="0 0 440 250" fill="none" className="proj-svg" aria-hidden="true">
          <rect width="440" height="250" fill="#292929" />
          <path d="M 36 168 L 136 122 L 246 138 L 348 82 L 408 94" stroke="#A7E8CE" strokeWidth="3" />
          <path d="M 136 122 L 210 64 L 348 82" stroke="#FF593D" strokeWidth="2.2" strokeDasharray="5 4" />
          {/* Uncertainty band */}
          <path d="M 246 120 Q 320 90 408 72 L 408 118 Q 320 128 246 154 Z" fill="rgba(36, 75, 255, 0.35)" />

          {[
            { x: 36, y: 168, c: '#E8F044', l: 'ST-01' },
            { x: 136, y: 122, c: '#FF593D', l: 'HUB' },
            { x: 246, y: 138, c: '#244BFF', l: 'ST-03' },
            { x: 348, y: 82, c: '#A7E8CE', l: 'ST-04' },
          ].map((s) => (
            <g key={s.l}>
              <circle cx={s.x} cy={s.y} r="9" fill={s.c} stroke="#F4F0E6" strokeWidth="2" />
              <text x={s.x - 12} y={s.y + 22} fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#F4F0E6">
                {s.l}
              </text>
            </g>
          ))}
          <text x="28" y="32" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#E8F044">
            RAILWAY DIGITAL TWIN · DELAY &amp; UNCERTAINTY
          </text>
        </svg>
      );

    case 'traffic-rl':
    default:
      // Animated traffic intersection + signal phases + vehicles
      return (
        <svg viewBox="0 0 440 250" fill="none" className="proj-svg" aria-hidden="true">
          <rect width="440" height="250" fill="#F4F0E6" />
          {/* Roads */}
          <rect x="176" y="0" width="88" height="250" fill="#EAE5DA" stroke="#292929" strokeWidth="1.5" />
          <rect x="0" y="86" width="440" height="78" fill="#EAE5DA" stroke="#292929" strokeWidth="1.5" />
          {/* Signal indicators */}
          <circle cx="164" cy="74" r="8" fill="#A7E8CE" stroke="#292929" strokeWidth="1.6" />
          <circle cx="276" cy="176" r="8" fill="#FF593D" stroke="#292929" strokeWidth="1.6" />
          {/* Moving vehicles */}
          <motion.rect
            x="64"
            y="102"
            width="28"
            height="14"
            fill="#244BFF"
            stroke="#292929"
            strokeWidth="1.5"
            animate={reduced ? undefined : { x: [64, 148, 64] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.rect
            x="228"
            y="36"
            width="14"
            height="28"
            fill="#E8F044"
            stroke="#292929"
            strokeWidth="1.5"
            animate={reduced ? undefined : { y: [36, 178, 36] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <text x="18" y="28" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#292929">
            SUMO INTERSECTION · RL + PINN (ONGOING)
          </text>
        </svg>
      );
  }
};
