import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const HORIZONS = [
  { id: '15m', label: 't+15m', x: 112, delayY: 162, spread: 10, focusIdx: 1 },
  { id: '30m', label: 't+30m', x: 224, delayY: 146, spread: 18, focusIdx: 2 },
  { id: '60m', label: 't+60m', x: 368, delayY: 132, spread: 28, focusIdx: 3 },
] as const;

const STATIONS = [
  { id: 'ST-01', x: 52, y: 74, baseColor: '#E8F044' },
  { id: 'HUB', x: 158, y: 54, baseColor: '#FF593D' },
  { id: 'ST-03', x: 274, y: 68, baseColor: '#244BFF' },
  { id: 'ST-04', x: 384, y: 50, baseColor: '#A7E8CE' },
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

      <svg viewBox="0 0 440 245" fill="none" className="proj-svg" aria-label="RailPulse AI Network and Delay Forecast Graph">
        <rect width="440" height="245" fill="#292929" />
        <text x="18" y="22" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#E8F044" fontWeight="700">
          RAILWAY NETWORK + MULTI-HORIZON DELAY GRAPH ({horizon.label})
        </text>

        {/* Top: Station Graph */}
        <motion.g style={{ x: px, y: py }}>
          <path d="M 52 74 L 158 54 L 274 68 L 384 50" stroke="#A7E8CE" strokeWidth="2.4" />
          <path
            d="M 158 54 L 228 36 L 384 50"
            stroke={disruption ? '#FF593D' : '#A7E8CE'}
            strokeWidth="1.6"
            strokeDasharray="4 4"
          />
          {STATIONS.map((s, idx) => {
            const isVuln = disruption && idx >= 1 && idx <= horizon.focusIdx;
            return (
              <g key={s.id}>
                <circle
                  cx={s.x}
                  cy={s.y}
                  r="7.5"
                  fill={isVuln && idx === horizon.focusIdx ? '#FF593D' : s.baseColor}
                  stroke="#F4F0E6"
                  strokeWidth="1.6"
                />
                <text x={s.x - 10} y={s.y + 18} fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#F4F0E6">
                  {s.id}
                </text>
              </g>
            );
          })}
        </motion.g>

        {/* Divider */}
        <line x1="18" y1="106" x2="422" y2="106" stroke="#F4F0E6" strokeOpacity="0.2" />

        {/* Bottom: Multi-Horizon Delay & Uncertainty Graph */}
        <line x1="42" y1="120" x2="42" y2="216" stroke="#F4F0E6" strokeOpacity="0.45" />
        <line x1="42" y1="216" x2="408" y2="216" stroke="#F4F0E6" strokeOpacity="0.45" />
        {[144, 172, 196].map((gy) => (
          <line key={gy} x1="42" y1={gy} x2="408" y2={gy} stroke="#F4F0E6" strokeOpacity="0.1" />
        ))}

        {/* Uncertainty Band Polygon */}
        <path
          d={
            disruption
              ? 'M 42 204 Q 160 156, 396 112 L 396 168 Q 160 184, 42 208 Z'
              : 'M 42 204 Q 180 198, 396 192 L 396 206 Q 180 206, 42 208 Z'
          }
          fill="rgba(36, 75, 255, 0.38)"
        />

        {/* Delay Forecast Mean Curve */}
        <path
          d={
            disruption
              ? 'M 42 206 Q 160 170, 396 140'
              : 'M 42 206 Q 180 202, 396 199'
          }
          stroke={disruption ? '#FF593D' : '#A7E8CE'}
          strokeWidth="2.6"
          fill="none"
        />

        {/* Active Horizon Marker on Graph */}
        <motion.line
          y1="118"
          y2="216"
          stroke="#E8F044"
          strokeDasharray="3 3"
          animate={{ x1: horizon.x, x2: horizon.x }}
          transition={{ duration: 0.4 }}
        />
        <motion.circle
          r="5"
          fill="#E8F044"
          stroke="#292929"
          strokeWidth="1.5"
          animate={{ cx: horizon.x, cy: disruption ? horizon.delayY : 201 }}
          transition={{ duration: 0.4 }}
        />

        <text x="44" y="232" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#F4F0E6">
          t0
        </text>
        <text x="104" y="232" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#F4F0E6">
          t+15m
        </text>
        <text x="214" y="232" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#F4F0E6">
          t+30m
        </text>
        <text x="356" y="232" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#F4F0E6">
          t+60m
        </text>
      </svg>

      <div className="sciagent-telemetry">
        <span className="sciagent-tel-tag">[FORECAST · {horizon.label}]</span>
        <span className="sciagent-tel-desc">
          {disruption
            ? `Delay propagation & uncertainty band at ${activeStation.id} (simulation decision support)`
            : 'Nominal timetable trajectory with low forecast uncertainty (simulation only)'}
        </span>
      </div>
    </div>
  );
};
