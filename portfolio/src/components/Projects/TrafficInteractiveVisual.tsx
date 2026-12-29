import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type SignalPhase = 'NS_GREEN' | 'EW_GREEN';
type AgentPolicy = 'PressLight' | 'CoLight' | 'PPO';

export const TrafficInteractiveVisual: React.FC<{ mouse: { x: number; y: number } }> = ({
  mouse,
}) => {
  const [phase, setPhase] = useState<SignalPhase>('EW_GREEN');
  const [live, setLive] = useState(true);
  const [policy, setPolicy] = useState<AgentPolicy>('CoLight');
  const [pinnOverlay, setPinnOverlay] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!live || reduced) return;
    const t = window.setInterval(() => {
      setPhase((p) => (p === 'EW_GREEN' ? 'NS_GREEN' : 'EW_GREEN'));
    }, 2200);
    return () => window.clearInterval(t);
  }, [live, reduced]);

  const px = reduced ? 0 : mouse.x * 4;
  const py = reduced ? 0 : mouse.y * 3;
  const ewGo = phase === 'EW_GREEN';

  return (
    <div className="sciagent-interactive" onClick={(e) => e.stopPropagation()}>
      <div className="sciagent-bar">
        <div className="sciagent-presets">
          {(['PressLight', 'CoLight', 'PPO'] as AgentPolicy[]).map((pol) => (
            <button
              key={pol}
              type="button"
              className={`sciagent-ctrl ${policy === pol ? 'sciagent-ctrl--active' : ''}`}
              onClick={() => setPolicy(pol)}
            >
              {pol.toUpperCase()}
            </button>
          ))}
          <button
            type="button"
            className={`sciagent-ctrl ${pinnOverlay ? 'sciagent-ctrl--active' : ''}`}
            onClick={() => setPinnOverlay((v) => !v)}
          >
            PINN (WIP)
          </button>
        </div>

        <div className="sciagent-bar-btns">
          <button
            type="button"
            className="sciagent-ctrl"
            onClick={() => {
              setLive(false);
              setPhase((p) => (p === 'EW_GREEN' ? 'NS_GREEN' : 'EW_GREEN'));
            }}
          >
            PHASE ⇄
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

      <svg viewBox="0 0 440 235" fill="none" className="proj-svg" aria-label="SUMO Traffic Signal Simulation">
        <rect width="440" height="235" fill="#F4F0E6" />
        <text x="16" y="22" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#292929" fontWeight="700">
          SUMO + TRACI · {policy.toUpperCase()} BASELINE · {ewGo ? 'EW GREEN' : 'NS GREEN'}
        </text>

        <motion.g style={{ x: px, y: py }}>
          {/* Roads */}
          <rect x="176" y="34" width="88" height="190" fill="#EAE5DA" stroke="#292929" strokeWidth="1.5" />
          <rect x="24" y="88" width="392" height="76" fill="#EAE5DA" stroke="#292929" strokeWidth="1.5" />

          {/* Lane dividers */}
          <line x1="220" y1="34" x2="220" y2="224" stroke="#292929" strokeOpacity="0.25" strokeDasharray="5 5" />
          <line x1="24" y1="126" x2="416" y2="126" stroke="#292929" strokeOpacity="0.25" strokeDasharray="5 5" />

          {/* Traffic Signals */}
          <circle cx="164" cy="76" r="8" fill={ewGo ? '#A7E8CE' : '#FF593D'} stroke="#292929" strokeWidth="1.8" />
          <circle cx="276" cy="176" r="8" fill={ewGo ? '#FF593D' : '#A7E8CE'} stroke="#292929" strokeWidth="1.8" />

          {/* EW Vehicles */}
          <motion.rect
            y="100"
            width="28"
            height="14"
            fill="#244BFF"
            stroke="#292929"
            strokeWidth="1.5"
            animate={{ x: ewGo ? [48, 360] : 134 }}
            transition={
              ewGo && !reduced
                ? { duration: 1.9, repeat: Infinity, ease: 'linear' }
                : { duration: 0.4 }
            }
          />
          <motion.rect
            y="138"
            width="28"
            height="14"
            fill="#244BFF"
            stroke="#292929"
            strokeWidth="1.5"
            animate={{ x: ewGo ? [360, 48] : 278 }}
            transition={
              ewGo && !reduced
                ? { duration: 2.1, repeat: Infinity, ease: 'linear' }
                : { duration: 0.4 }
            }
          />

          {/* NS Vehicles */}
          <motion.rect
            x="232"
            width="14"
            height="26"
            fill="#E8F044"
            stroke="#292929"
            strokeWidth="1.5"
            animate={{ y: !ewGo ? [40, 192] : 56 }}
            transition={
              !ewGo && !reduced
                ? { duration: 1.9, repeat: Infinity, ease: 'linear' }
                : { duration: 0.4 }
            }
          />
          <motion.rect
            x="194"
            width="14"
            height="26"
            fill="#E8F044"
            stroke="#292929"
            strokeWidth="1.5"
            animate={{ y: !ewGo ? [192, 40] : 172 }}
            transition={
              !ewGo && !reduced
                ? { duration: 2.0, repeat: Infinity, ease: 'linear' }
                : { duration: 0.4 }
            }
          />

          {/* Optional PINN Physics-Guided Queue Wave Overlay (Incomplete Experiment) */}
          {pinnOverlay && (
            <path
              d="M 24 126 Q 120 96, 220 126 T 416 126"
              stroke="#FF593D"
              strokeWidth="2.2"
              strokeDasharray="5 4"
              fill="none"
            />
          )}
        </motion.g>
      </svg>

      <div className="sciagent-telemetry">
        <span className="sciagent-tel-tag">
          [{pinnOverlay ? 'PINN LAYER · WIP' : `${policy.toUpperCase()} BASELINE`}]
        </span>
        <span className="sciagent-tel-desc">
          {pinnOverlay
            ? 'Physics-guided prediction layer (ongoing / incomplete experiment — no improvement claimed)'
            : `Completed RL baseline benchmark in SUMO (${ewGo ? 'East–West' : 'North–South'} green phase)`}
        </span>
      </div>
    </div>
  );
};
