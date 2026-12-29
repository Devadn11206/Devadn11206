import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const HORIZONS = [
  { id: '15m', label: 't+15m', spread: 14, focusIdx: 1 },
  { id: '30m', label: 't+30m', spread: 24, focusIdx: 2 },
  { id: '60m', label: 't+60m', spread: 36, focusIdx: 3 },
] as const;

const STATIONS = [
  { id: 'ST-01', x: 42, y: 162, baseColor: '#E8F044' },
  { id: 'HUB', x: 142, y: 118, baseColor: '#FF593D' },
  { id: 'ST-03', x: 252, y: 136, baseColor: '#244BFF' },
  { id: 'ST-04', x: 356, y: 84, baseColor: '#A7E8CE' },
];

export const RailPulseInteractiveVisual: React.FC<{ mouse: { x: number; y: number } }> = ({
  mouse,
}) => {
  const [horizonIdx, setHorizonIdx] = useState(0);
  const [live, setLive] = useState(true);
  const [disruption, setDisruption] = useState(true);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!live || reduced) return;
    const t = window.setInterval(() => {
      setHorizonIdx((h) => (h + 1) % HORIZONS.length);
    }, 1700);
    return () => window.clearInterval(t);
  }, [live, reduced]);

  const horizon = HORIZONS[horizonIdx];
  const activeStation = STATIONS[horizon.focusIdx];
  const px = reduced ? 0 : mouse.x * 4;
  const py = reduced ? 0 : mouse.y * 3;

  const bandTop = 84 - horizon.spread;
  const bandBot = 84 + horizon.spread;

  return (
    <div className="sciagent-interactive" onClick={(e) => e.stopPropagation()}>
      <div className="sciagent-bar">
        <div className="sciagent-presets">
          {HORIZONS.map((h, i) => (
            <button
              key={h.id}
              type="button"
              className={`sciagent-ctrl ${horizonIdx === i ? 'sciagent-ctrl--active' : ''}`}
              onClick={() => {
                setLive(false);
                setHorizonIdx(i);
              }}
            >
              {h.label}
            </button>
          ))}
          <button
            type="button"
            className={`sciagent-ctrl ${disruption ? 'sciagent-ctrl--active' : ''}`}
            onClick={() => setDisruption((d) => !d)}
          >
            {disruption ? 'DISRUPTION: ON' : 'NOMINAL'}
          </button>
        </div>

        <div className="sciagent-bar-btns">
          <button
            type="button"
            className={`sciagent-ctrl ${live ? 'sciagent-ctrl--active' : ''}`}
            onClick={() => setLive((l) => !l)}
          >
            {live ? 'LIVE ●' : 'PAUSED'}
          </button>
        </div>
      </div>

      <svg viewBox="0 0 440 235" fill="none" className="proj-svg" aria-label="RailPulse AI Digital Twin">
        <rect width="440" height="235" fill="#292929" />
        <text x="20" y="26" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#E8F044" fontWeight="700">
          GATv2 + GRU · HORIZON {horizon.label} · {disruption ? 'DELAY CASCADE' : 'NOMINAL'}
        </text>

        <motion.g style={{ x: px, y: py }}>
          {/* Uncertainty Band */}
          <motion.path
            d={`M 252 ${136 - horizon.spread * 0.5} Q 305 ${bandTop}, 406 ${bandTop + 8} L 406 ${bandBot - 8} Q 305 ${bandBot}, 252 ${136 + horizon.spread * 0.5} Z`}
            fill="rgba(36, 75, 255, 0.36)"
            transition={{ duration: 0.45 }}
          />

          {/* Main & Branch Railway Routes */}
          <path d="M 42 162 L 142 118 L 252 136 L 356 84 L 406 94" stroke="#A7E8CE" strokeWidth="3" />
          <path
            d="M 142 118 L 214 66 L 356 84"
            stroke={disruption ? '#FF593D' : '#A7E8CE'}
            strokeWidth="2.2"
            strokeDasharray="5 4"
          />

          {/* Delay Propagation Pulse */}
          {!reduced && (
            <motion.circle
              r="5.5"
              fill="#FF593D"
              stroke="#F4F0E6"
              strokeWidth="1.5"
              animate={{ cx: activeStation.x, cy: activeStation.y }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
          )}

          {/* Stations */}
          {STATIONS.map((s, idx) => {
            const isVulnerable = disruption && idx >= 1 && idx <= horizon.focusIdx;
            return (
              <g key={s.id}>
                {isVulnerable && (
                  <circle
                    cx={s.x}
                    cy={s.y}
                    r="16"
                    stroke="#FF593D"
                    strokeOpacity="0.6"
                    strokeDasharray="3 3"
                  />
                )}
                <circle
                  cx={s.x}
                  cy={s.y}
                  r="9.5"
                  fill={isVulnerable && idx === horizon.focusIdx ? '#FF593D' : s.baseColor}
                  stroke="#F4F0E6"
                  strokeWidth="2"
                />
                <text x={s.x - 12} y={s.y + 24} fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#F4F0E6">
                  {s.id}
                </text>
              </g>
            );
          })}
        </motion.g>
      </svg>

      <div className="sciagent-telemetry">
        <span className="sciagent-tel-tag">[DECISION SUPPORT · {horizon.label}]</span>
        <span className="sciagent-tel-desc">
          {disruption
            ? `Simulated delay propagating to ${activeStation.id} — connection vulnerability flagged (simulation only)`
            : 'All corridor connections within nominal timetable tolerance (simulation only)'}
        </span>
      </div>
    </div>
  );
};
