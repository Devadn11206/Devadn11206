import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const AMR_ROUTES = [
  {
    id: 'A1',
    color: '#E8F044',
    clear: [
      { x: 52, y: 58 },
      { x: 136, y: 58 },
      { x: 220, y: 118 },
      { x: 304, y: 118 },
      { x: 388, y: 118 },
    ],
    avoid: [
      { x: 52, y: 58 },
      { x: 136, y: 58 },
      { x: 220, y: 58 },
      { x: 304, y: 58 },
      { x: 388, y: 118 },
    ],
  },
  {
    id: 'A2',
    color: '#A7E8CE',
    clear: [
      { x: 388, y: 184 },
      { x: 304, y: 184 },
      { x: 220, y: 184 },
      { x: 136, y: 118 },
      { x: 52, y: 118 },
    ],
    avoid: [
      { x: 388, y: 184 },
      { x: 304, y: 184 },
      { x: 220, y: 184 },
      { x: 136, y: 118 },
      { x: 52, y: 118 },
    ],
  },
  {
    id: 'A3',
    color: '#244BFF',
    clear: [
      { x: 52, y: 184 },
      { x: 136, y: 184 },
      { x: 136, y: 118 },
      { x: 220, y: 58 },
      { x: 304, y: 58 },
    ],
    avoid: [
      { x: 52, y: 184 },
      { x: 136, y: 184 },
      { x: 136, y: 118 },
      { x: 220, y: 58 },
      { x: 304, y: 58 },
    ],
  },
  {
    id: 'A4',
    color: '#F2B5C4',
    clear: [
      { x: 388, y: 58 },
      { x: 304, y: 58 },
      { x: 304, y: 184 },
      { x: 220, y: 184 },
      { x: 136, y: 184 },
    ],
    avoid: [
      { x: 388, y: 58 },
      { x: 304, y: 58 },
      { x: 304, y: 184 },
      { x: 220, y: 184 },
      { x: 136, y: 184 },
    ],
  },
];

const WORKER_PATROL = [
  { x: 220, y: 152 },
  { x: 220, y: 118 },
  { x: 220, y: 118 },
  { x: 220, y: 152 },
  { x: 220, y: 184 },
];

export const AwiInteractiveVisual: React.FC<{ mouse: { x: number; y: number } }> = ({
  mouse,
}) => {
  const [tick, setTick] = useState(0);
  const [live, setLive] = useState(true);
  const [workerOn, setWorkerOn] = useState(true);
  const [lidarOn, setLidarOn] = useState(true);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!live || reduced) return;
    const timer = window.setInterval(() => {
      setTick((t) => (t + 1) % 5);
    }, 1250);
    return () => window.clearInterval(timer);
  }, [live, reduced]);

  const workerPos = WORKER_PATROL[tick];
  const ddqnOverride = workerOn && (tick === 1 || tick === 2);
  const px = reduced ? 0 : mouse.x * 4;
  const py = reduced ? 0 : mouse.y * 3;

  return (
    <div className="sciagent-interactive" onClick={(e) => e.stopPropagation()}>
      <div className="sciagent-bar">
        <div className="sciagent-presets">
          <button
            type="button"
            className={`sciagent-ctrl ${workerOn ? 'sciagent-ctrl--active' : ''}`}
            onClick={() => setWorkerOn((w) => !w)}
          >
            WORKER {workerOn ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            className={`sciagent-ctrl ${lidarOn ? 'sciagent-ctrl--active' : ''}`}
            onClick={() => setLidarOn((l) => !l)}
          >
            7×7 LIDAR {lidarOn ? 'ON' : 'OFF'}
          </button>
        </div>

        <div className="sciagent-bar-btns">
          <button
            type="button"
            className="sciagent-ctrl"
            onClick={() => {
              setLive(false);
              setTick((t) => (t + 1) % 5);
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

      <svg viewBox="0 0 440 240" fill="none" className="proj-svg" aria-label="AWI 4-AMR Command Center">
        <rect width="440" height="240" fill="#F4F0E6" />

        {/* Multi-aisle warehouse grid */}
        {[58, 118, 184].map((y) => (
          <line key={y} x1="28" y1={y} x2="412" y2={y} stroke="#292929" strokeOpacity="0.16" />
        ))}
        {[52, 136, 220, 304, 388].map((x) => (
          <line key={x} x1={x} y1="36" x2={x} y2="212" stroke="#292929" strokeOpacity="0.16" />
        ))}

        {/* Warehouse Racks */}
        <rect x="84" y="74" width="38" height="28" fill="#292929" />
        <rect x="248" y="74" width="38" height="28" fill="#292929" />
        <rect x="84" y="138" width="38" height="28" fill="#292929" />
        <rect x="318" y="138" width="38" height="28" fill="#292929" />

        <motion.g style={{ x: px, y: py }}>
          {/* Space-Time 3D Reservation Paths */}
          {AMR_ROUTES.map((amr) => {
            const pts = workerOn ? amr.avoid : amr.clear;
            const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
            const pos = pts[tick];
            return (
              <g key={amr.id}>
                <path
                  d={d}
                  stroke={amr.id === 'A1' && ddqnOverride ? '#FF593D' : amr.color === '#E8F044' ? '#244BFF' : '#292929'}
                  strokeOpacity={amr.id === 'A1' ? 0.9 : 0.35}
                  strokeWidth={amr.id === 'A1' ? 2.4 : 1.5}
                  strokeDasharray={amr.id === 'A1' ? '5 4' : undefined}
                  fill="none"
                />

                {/* 7x7 Fog-of-War LiDAR Box on AMR-1 */}
                {lidarOn && amr.id === 'A1' && (
                  <motion.rect
                    width="58"
                    height="58"
                    fill={ddqnOverride ? 'rgba(255, 89, 61, 0.14)' : 'rgba(36, 75, 255, 0.1)'}
                    stroke={ddqnOverride ? '#FF593D' : '#244BFF'}
                    strokeDasharray="3 3"
                    animate={{ x: pos.x - 29, y: pos.y - 29 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}

                <motion.g
                  animate={{ x: pos.x, y: pos.y }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <circle r="10.5" fill={amr.color} stroke="#292929" strokeWidth="1.8" />
                  <text
                    x="-6"
                    y="3.5"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="8"
                    fontWeight="700"
                    fill={amr.color === '#244BFF' ? '#FFFFFF' : '#292929'}
                  >
                    {amr.id}
                  </text>
                </motion.g>
              </g>
            );
          })}

          {/* Patrolling Dynamic Worker */}
          {workerOn && (
            <motion.g
              animate={{ x: workerPos.x, y: workerPos.y }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <circle r="24" stroke="#FF593D" strokeOpacity="0.45" strokeDasharray="3 3" />
              <rect x="-8" y="-8" width="16" height="16" fill="#FF593D" stroke="#292929" strokeWidth="1.6" />
              <text x="-5" y="3" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700" fill="#FFFFFF">
                W1
              </text>
            </motion.g>
          )}
        </motion.g>

        <text x="20" y="24" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#292929" fontWeight="700">
          4-AMR FLEET · STEP t+{tick} · &lt;0.7 ms/step
        </text>
      </svg>

      <div className="sciagent-telemetry">
        <span className="sciagent-tel-tag">
          {ddqnOverride ? '[DDQN OVERRIDE]' : '[A* SPACE-TIME]'}
        </span>
        <span className="sciagent-tel-desc">
          {ddqnOverride
            ? 'Worker W1 inside 3-cell radius — DDQN reactive override active (ΔQ > 0)'
            : '4 concurrent AMRs synchronized via Space-Time 3D Reservation A*'}
        </span>
      </div>
    </div>
  );
};
