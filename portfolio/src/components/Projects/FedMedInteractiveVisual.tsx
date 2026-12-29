import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type FedPhase = 'LOCAL_TRAIN' | 'UPLOAD_DP' | 'AGGREGATE' | 'BROADCAST';

const PHASES: { id: FedPhase; label: string; desc: string }[] = [
  { id: 'LOCAL_TRAIN', label: '01 · LOCAL TRAIN', desc: '6 simulated hospitals train FedBN + FedProto locally' },
  { id: 'UPLOAD_DP', label: '02 · DP UPLOAD', desc: 'Privacy-bounded updates sent to central aggregator' },
  { id: 'AGGREGATE', label: '03 · FED-AGG', desc: 'Robust aggregation filters anomalous updates' },
  { id: 'BROADCAST', label: '04 · BROADCAST', desc: 'Updated global prototypes synced back to clients' },
];

export const FedMedInteractiveVisual: React.FC<{ mouse: { x: number; y: number } }> = ({
  mouse,
}) => {
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [round, setRound] = useState(1);
  const [live, setLive] = useState(true);
  const [dpShield, setDpShield] = useState(true);
  const [poisonAlert, setPoisonAlert] = useState(false);
  const [selectedHosp, setSelectedHosp] = useState<number | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!live || reduced) return;
    const t = window.setInterval(() => {
      setPhaseIdx((prev) => {
        const next = (prev + 1) % PHASES.length;
        if (next === 0) setRound((r) => (r >= 12 ? 1 : r + 1));
        return next;
      });
    }, 1500);
    return () => window.clearInterval(t);
  }, [live, reduced]);

  const phase = PHASES[phaseIdx];
  const px = reduced ? 0 : mouse.x * 5;
  const py = reduced ? 0 : mouse.y * 4;

  const hospitals = [0, 60, 120, 180, 240, 300].map((deg, i) => {
    const rad = (deg * Math.PI) / 180;
    return {
      idx: i,
      label: `H${i + 1}`,
      x: 220 + Math.cos(rad) * 82,
      y: 122 + Math.sin(rad) * 82,
      isPoisoned: poisonAlert && i === 3,
    };
  });

  return (
    <div className="sciagent-interactive" onClick={(e) => e.stopPropagation()}>
      <div className="sciagent-bar">
        <div className="sciagent-presets">
          <button
            type="button"
            className={`sciagent-ctrl ${dpShield ? 'sciagent-ctrl--active' : ''}`}
            onClick={() => setDpShield((d) => !d)}
          >
            DP SHIELD {dpShield ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            className={`sciagent-ctrl ${poisonAlert ? 'sciagent-ctrl--active' : ''}`}
            onClick={() => setPoisonAlert((p) => !p)}
          >
            {poisonAlert ? 'POISON BLOCKED' : 'TEST DEFENCE'}
          </button>
        </div>

        <div className="sciagent-bar-btns">
          <button
            type="button"
            className="sciagent-ctrl"
            onClick={() => {
              setLive(false);
              setPhaseIdx((p) => (p + 1) % PHASES.length);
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

      <svg viewBox="0 0 440 245" fill="none" className="proj-svg" aria-label="FedMedVision Live Federated Simulation">
        <rect width="440" height="245" fill="#F4F0E6" />
        <text x="18" y="24" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#292929" fontWeight="700">
          SIMULATED 6-HOSPITAL FEDERATION · ROUND {String(round).padStart(2, '0')}
        </text>

        <circle cx="220" cy="122" r="82" stroke="#292929" strokeOpacity="0.22" strokeDasharray="5 5" />

        {/* Differential Privacy Shield Ring */}
        {dpShield && (
          <motion.circle
            cx="220"
            cy="122"
            r="34"
            stroke="#244BFF"
            strokeWidth="2"
            strokeDasharray="6 4"
            animate={reduced ? undefined : { rotate: 360 }}
            transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '220px', originY: '122px' }}
          />
        )}

        {hospitals.map((h) => {
          const isSelected = selectedHosp === h.idx;
          const packetProgress =
            phase.id === 'UPLOAD_DP'
              ? { cx: 220 + (h.x - 220) * 0.35, cy: 122 + (h.y - 122) * 0.35 }
              : phase.id === 'BROADCAST'
                ? { cx: h.x, cy: h.y }
                : { cx: h.x, cy: h.y };

          return (
            <g
              key={h.label}
              onClick={() => setSelectedHosp(isSelected ? null : h.idx)}
              style={{ cursor: 'pointer' }}
            >
              <line
                x1="220"
                y1="122"
                x2={h.x}
                y2={h.y}
                stroke={h.isPoisoned ? '#FF593D' : '#292929'}
                strokeWidth={h.isPoisoned ? 2.2 : 1.4}
                strokeDasharray={h.isPoisoned ? '4 4' : undefined}
              />

              {!reduced && (phase.id === 'UPLOAD_DP' || phase.id === 'BROADCAST') && !h.isPoisoned && (
                <motion.circle
                  r="4"
                  fill={phase.id === 'UPLOAD_DP' ? '#244BFF' : '#A7E8CE'}
                  stroke="#292929"
                  strokeWidth="1"
                  animate={packetProgress}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                />
              )}

              <circle
                cx={h.x}
                cy={h.y}
                r={isSelected ? 17 : 14}
                fill={
                  h.isPoisoned
                    ? '#FF593D'
                    : phase.id === 'LOCAL_TRAIN'
                      ? '#E8F044'
                      : h.idx % 2 === 0
                        ? '#A7E8CE'
                        : '#E8F044'
                }
                stroke="#292929"
                strokeWidth={isSelected ? 2.5 : 1.8}
              />
              <text
                x={h.x - 7}
                y={h.y + 4}
                fontFamily="JetBrains Mono, monospace"
                fontSize="9"
                fontWeight="700"
                fill="#292929"
              >
                {h.label}
              </text>
            </g>
          );
        })}

        <motion.circle
          cx="220"
          cy="122"
          r="24"
          fill={phase.id === 'AGGREGATE' ? '#FF593D' : '#244BFF'}
          stroke="#292929"
          strokeWidth="2"
          style={{ x: px * 0.5, y: py * 0.5 }}
        />
        <text x="200" y="126" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#FFFFFF" fontWeight="700">
          FED-AGG
        </text>
      </svg>

      <div className="sciagent-telemetry">
        <span className="sciagent-tel-tag">[{phase.label}]</span>
        <span className="sciagent-tel-desc">
          {selectedHosp !== null
            ? `Hospital H${selectedHosp + 1}: ${
                poisonAlert && selectedHosp === 3
                  ? 'Anomalous update quarantined by poisoning defence'
                  : 'Local FedBN + FedProto partition (simulated)'
              }`
            : phase.desc}
        </span>
      </div>
    </div>
  );
};
