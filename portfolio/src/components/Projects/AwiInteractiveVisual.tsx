import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const R1_PATH_CLEAR = [
  { x: 56, y: 62 },
  { x: 140, y: 62 },
  { x: 220, y: 122 },
  { x: 300, y: 122 },
  { x: 384, y: 122 },
];

const R1_PATH_REROUTE = [
  { x: 56, y: 62 },
  { x: 140, y: 62 },
  { x: 220, y: 62 },
  { x: 300, y: 62 },
  { x: 384, y: 122 },
];

const R2_PATH = [
  { x: 384, y: 186 },
  { x: 300, y: 186 },
  { x: 220, y: 186 },
  { x: 140, y: 122 },
  { x: 56, y: 122 },
];

export const AwiInteractiveVisual: React.FC<{ mouse: { x: number; y: number } }> = ({
  mouse,
}) => {
  const [tick, setTick] = useState(0);
  const [live, setLive] = useState(true);
  const [obstacleActive, setObstacleActive] = useState(true);
  const [showFov, setShowFov] = useState(true);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!live || reduced) return;
    const timer = window.setInterval(() => {
      setTick((t) => (t + 1) % R1_PATH_CLEAR.length);
    }, 1300);
    return () => window.clearInterval(timer);
  }, [live, reduced]);

  const r1Path = obstacleActive ? R1_PATH_REROUTE : R1_PATH_CLEAR;
  const r1 = r1Path[tick];
  const r2 = R2_PATH[tick];
  const px = reduced ? 0 : mouse.x * 4;
  const py = reduced ? 0 : mouse.y * 3;

  const r1D = r1Path.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const r2D = R2_PATH.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  return (
    <div className="sciagent-interactive" onClick={(e) => e.stopPropagation()}>
      <div className="sciagent-bar">
        <div className="sciagent-presets">
          <button
            type="button"
            className={`sciagent-ctrl ${obstacleActive ? 'sciagent-ctrl--active' : ''}`}
            onClick={() => setObstacleActive((o) => !o)}
          >
            {obstacleActive ? 'OBSTACLE: ON' : 'OBSTACLE: CLEAR'}
          </button>
          <button
            type="button"
            className={`sciagent-ctrl ${showFov ? 'sciagent-ctrl--active' : ''}`}
            onClick={() => setShowFov((f) => !f)}
          >
            FOV {showFov ? 'ON' : 'OFF'}
          </button>
        </div>

        <div className="sciagent-bar-btns">
          <button
            type="button"
            className="sciagent-ctrl"
            onClick={() => {
              setLive(false);
              setTick((t) => (t + 1) % R1_PATH_CLEAR.length);
            }}
          >
            STEP →
          </button>
          <button
            type="button"
            className={`sciagent-ctrl ${live ? 'sciagent-ctrl--active' : ''}`}
            onClick={() => setLive((l) => !l)}
          >
            {live ? 'LIVE ●' : 'PAUSED'}
          </button>
        </div>
      </div>

      <svg viewBox="0 0 440 240" fill="none" className="proj-svg" aria-label="AWI Warehouse Multi-Robot Simulation">
        <rect width="440" height="240" fill="#F4F0E6" />

        {/* Warehouse Spatial Grid */}
        {[62, 122, 186].map((y) => (
          <line key={y} x1="28" y1={y} x2="412" y2={y} stroke="#292929" strokeOpacity="0.16" />
        ))}
        {[56, 140, 220, 300, 384].map((x) => (
          <line key={x} x1={x} y1="36" x2={x} y2="214" stroke="#292929" strokeOpacity="0.16" />
        ))}

        {/* Static Warehouse Racks */}
        <rect x="92" y="78" width="40" height="30" fill="#292929" />
        <rect x="268" y="138" width="40" height="30" fill="#292929" />

        {/* Dynamic Obstacle */}
        {obstacleActive && (
          <rect
            x="198"
            y="106"
            width="44"
            height="32"
            fill="#FF593D"
            stroke="#292929"
            strokeWidth="1.8"
          />
        )}

        <motion.g style={{ x: px, y: py }}>
          {/* Planned Paths */}
          <path d={r1D} stroke="#244BFF" strokeWidth="2.6" strokeDasharray="6 4" fill="none" />
          <path d={r2D} stroke="#292929" strokeWidth="2.2" fill="none" />

          {/* Partial Observability FOV Rings */}
          {showFov && (
            <>
              <motion.circle
                r="34"
                fill="rgba(232, 240, 68, 0.18)"
                stroke="#244BFF"
                strokeDasharray="3 3"
                animate={{ cx: r1.x, cy: r1.y }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.circle
                r="34"
                fill="rgba(167, 232, 206, 0.22)"
                stroke="#292929"
                strokeDasharray="3 3"
                animate={{ cx: r2.x, cy: r2.y }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              />
            </>
          )}

          {/* Robot R1 */}
          <motion.g
            animate={{ x: r1.x, y: r1.y }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <circle r="11" fill="#E8F044" stroke="#292929" strokeWidth="2" />
            <text x="-6" y="3.5" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700" fill="#292929">
              R1
            </text>
          </motion.g>

          {/* Robot R2 */}
          <motion.g
            animate={{ x: r2.x, y: r2.y }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <circle r="11" fill="#A7E8CE" stroke="#292929" strokeWidth="2" />
            <text x="-6" y="3.5" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700" fill="#292929">
              R2
            </text>
          </motion.g>
        </motion.g>

        <text x="24" y="24" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#292929" fontWeight="700">
          SPACE-TIME RESERVATION · STEP t+{tick}
        </text>
      </svg>

      <div className="sciagent-telemetry">
        <span className="sciagent-tel-tag">[R1 + R2]</span>
        <span className="sciagent-tel-desc">
          {obstacleActive
            ? 'Dynamic obstacle detected — Double DQN rerouting R1 via upper aisle'
            : 'Clear corridor — A* + space-time reservation nominal'}
        </span>
      </div>
    </div>
  );
};
