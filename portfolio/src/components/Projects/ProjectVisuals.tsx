import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { ProjectId } from './projectsData';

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
      // Mathematical wave + neural discovery pipeline
      return (
        <svg viewBox="0 0 440 250" fill="none" className="proj-svg" aria-hidden="true">
          <rect width="440" height="250" fill="#F4F0E6" />
          <line x1="24" y1="125" x2="416" y2="125" stroke="#292929" strokeOpacity="0.2" strokeDasharray="4 4" />
          <motion.g style={{ x: px, y: py }}>
            <path d="M 28 125 Q 100 45, 172 125 T 316 125 T 412 125" stroke="#244BFF" strokeWidth="3" />
            <path d="M 28 125 Q 112 195, 196 125 T 364 125" stroke="#FF593D" strokeWidth="2.2" strokeDasharray="5 4" />
            <circle cx="100" cy="85" r="7" fill="#E8F044" stroke="#292929" strokeWidth="1.6" />
            <circle cx="244" cy="165" r="7" fill="#A7E8CE" stroke="#292929" strokeWidth="1.6" />
            <rect x="306" y="42" width="106" height="36" fill="#244BFF" stroke="#292929" strokeWidth="1.6" />
            <text x="318" y="64" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#FFFFFF">
              L_PDE + SYMPY
            </text>
          </motion.g>
          <text x="24" y="34" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#292929">
            DISCOVERY WORKFLOW · PINN + SOLVER
          </text>
        </svg>
      );

    case 'fedmedvision':
      // Six interconnected hospital nodes + central aggregator
      return (
        <svg viewBox="0 0 440 250" fill="none" className="proj-svg" aria-hidden="true">
          <rect width="440" height="250" fill="#F4F0E6" />
          <circle cx="220" cy="128" r="82" stroke="#292929" strokeOpacity="0.25" strokeDasharray="5 5" />
          {[0, 60, 120, 180, 240, 300].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            const nx = 220 + Math.cos(rad) * 82;
            const ny = 128 + Math.sin(rad) * 82;
            return (
              <g key={deg}>
                <line x1="220" y1="128" x2={nx} y2={ny} stroke="#292929" strokeWidth="1.4" />
                <circle
                  cx={nx}
                  cy={ny}
                  r="14"
                  fill={i % 2 === 0 ? '#A7E8CE' : '#E8F044'}
                  stroke="#292929"
                  strokeWidth="1.8"
                />
                <text
                  x={nx - 7}
                  y={ny + 4}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9"
                  fontWeight="700"
                  fill="#292929"
                >
                  H{i + 1}
                </text>
              </g>
            );
          })}
          <motion.circle
            cx="220"
            cy="128"
            r="24"
            fill="#244BFF"
            stroke="#292929"
            strokeWidth="2"
            style={{ x: px * 0.5, y: py * 0.5 }}
          />
          <text x="206" y="132" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#FFFFFF">
            FED-AGG
          </text>
          <text x="24" y="28" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#292929">
            6 SIMULATED HOSPITALS · DP SHIELD
          </text>
        </svg>
      );

    case 'awi':
      // Top-down warehouse map with dynamic obstacles and robot paths
      return (
        <svg viewBox="0 0 440 250" fill="none" className="proj-svg" aria-hidden="true">
          <rect width="440" height="250" fill="#F4F0E6" />
          {[60, 120, 180].map((y) => (
            <line key={y} x1="28" y1={y} x2="412" y2={y} stroke="#292929" strokeOpacity="0.16" />
          ))}
          {[100, 180, 260, 340].map((x) => (
            <line key={x} x1={x} y1="36" x2={x} y2="218" stroke="#292929" strokeOpacity="0.16" />
          ))}
          {/* Warehouse shelves */}
          <rect x="115" y="72" width="50" height="36" fill="#292929" />
          <rect x="275" y="72" width="50" height="36" fill="#292929" />
          <rect x="195" y="134" width="50" height="36" fill="#FF593D" stroke="#292929" strokeWidth="1.6" />
          {/* Robot planned paths */}
          <path d="M 48 54 L 180 54 L 180 120 L 380 120" stroke="#244BFF" strokeWidth="2.8" strokeDasharray="6 4" />
          <path d="M 48 196 L 260 196 L 260 146 L 380 146" stroke="#292929" strokeWidth="2.4" />
          <motion.circle
            cx="180"
            cy="120"
            r="10"
            fill="#E8F044"
            stroke="#292929"
            strokeWidth="2"
            style={{ x: px, y: py }}
          />
          <circle cx="260" cy="146" r="10" fill="#A7E8CE" stroke="#292929" strokeWidth="2" />
          <text x="28" y="28" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#292929">
            WAREHOUSE GRID · A* + DOUBLE DQN
          </text>
        </svg>
      );

    case 'ragx':
      // Knowledge graph + hybrid retrieval pathways
      return (
        <svg viewBox="0 0 440 250" fill="none" className="proj-svg" aria-hidden="true">
          <rect width="440" height="250" fill="#F4F0E6" />
          <rect x="24" y="64" width="84" height="34" fill="#E8F044" stroke="#292929" strokeWidth="1.6" />
          <rect x="24" y="112" width="84" height="34" fill="#A7E8CE" stroke="#292929" strokeWidth="1.6" />
          <rect x="24" y="160" width="84" height="34" fill="#F2B5C4" stroke="#292929" strokeWidth="1.6" />
          <text x="36" y="85" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#292929">VECTOR</text>
          <text x="36" y="133" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#292929">LEXICAL</text>
          <text x="36" y="181" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#292929">GRAPH</text>

          <line x1="108" y1="81" x2="196" y2="128" stroke="#292929" strokeWidth="1.6" />
          <line x1="108" y1="129" x2="196" y2="128" stroke="#292929" strokeWidth="1.6" />
          <line x1="108" y1="177" x2="196" y2="128" stroke="#292929" strokeWidth="1.6" />

          <rect x="196" y="106" width="86" height="44" fill="#FF593D" stroke="#292929" strokeWidth="1.8" />
          <text x="214" y="132" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700" fill="#FFFFFF">
            RRF FUSION
          </text>

          <line x1="282" y1="128" x2="330" y2="128" stroke="#292929" strokeWidth="2" />
          <motion.rect
            x="330"
            y="96"
            width="86"
            height="64"
            fill="#244BFF"
            stroke="#292929"
            strokeWidth="1.8"
            style={{ x: px * 0.5, y: py * 0.5 }}
          />
          <text x="342" y="126" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#FFFFFF">RERANK</text>
          <text x="342" y="144" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#E8F044">TENANT-ISO</text>
        </svg>
      );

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
