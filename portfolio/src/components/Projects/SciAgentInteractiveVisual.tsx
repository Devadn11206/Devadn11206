import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface AgentStage {
  id: string;
  step: string;
  name: string;
  tool: string;
  status: string;
  color: string;
  cx: number;
  cy: number;
}

const AGENT_STAGES: AgentStage[] = [
  {
    id: 'planner',
    step: '01',
    name: 'PLANNER',
    tool: 'SymPy Symbolic',
    status: 'Parsing PDE operator & boundary constraints',
    color: '#E8F044',
    cx: 82,
    cy: 76,
  },
  {
    id: 'solver',
    step: '02',
    name: 'PINN SOLVER',
    tool: 'PyTorch + DeepXDE',
    status: 'Optimizing neural surrogate & residual loss',
    color: '#244BFF',
    cx: 220,
    cy: 76,
  },
  {
    id: 'critic',
    step: '03',
    name: 'CRITIC',
    tool: 'LangGraph Loop',
    status: 'Verifying residual & resampling collocation points',
    color: '#FF593D',
    cx: 358,
    cy: 76,
  },
];

const PDE_PRESETS = [
  { id: 'nlse', label: 'NLSE', eq: 'i ψ_z + ½ ψ_tt + |ψ|²ψ = 0' },
  { id: 'burgers', label: 'BURGERS', eq: 'u_t + u u_x − ν u_xx = 0' },
  { id: 'heat', label: 'HEAT', eq: 'u_t − α u_xx = 0' },
] as const;

export const SciAgentInteractiveVisual: React.FC<{ mouse: { x: number; y: number } }> = ({
  mouse,
}) => {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [iteration, setIteration] = useState<number>(1);
  const [autoPlay, setAutoPlay] = useState<boolean>(true);
  const [presetIdx, setPresetIdx] = useState<number>(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!autoPlay || reduced) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => {
        const next = (prev + 1) % AGENT_STAGES.length;
        if (next === 0) setIteration((it) => (it >= 9 ? 1 : it + 1));
        return next;
      });
    }, 1500);
    return () => window.clearInterval(timer);
  }, [autoPlay, reduced]);

  const active = AGENT_STAGES[activeIdx];
  const preset = PDE_PRESETS[presetIdx];
  const px = reduced ? 0 : mouse.x * 5;
  const py = reduced ? 0 : mouse.y * 4;

  // Dynamic pulse position along the LangGraph loop
  const pulseTarget =
    activeIdx === 0
      ? { cx: 150, cy: 76 }
      : activeIdx === 1
        ? { cx: 290, cy: 76 }
        : { cx: 220, cy: 146 };

  return (
    <div className="sciagent-interactive" onClick={(e) => e.stopPropagation()}>
      <div className="sciagent-bar">
        <div className="sciagent-presets">
          {PDE_PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={`sciagent-ctrl ${presetIdx === i ? 'sciagent-ctrl--active' : ''}`}
              onClick={() => {
                setPresetIdx(i);
                setActiveIdx(0);
                setIteration(1);
              }}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="sciagent-bar-btns">
          <button
            type="button"
            className="sciagent-ctrl"
            onClick={() => {
              setAutoPlay(false);
              setActiveIdx((prev) => {
                const next = (prev + 1) % AGENT_STAGES.length;
                if (next === 0) setIteration((it) => (it >= 9 ? 1 : it + 1));
                return next;
              });
            }}
          >
            STEP →
          </button>
          <button
            type="button"
            className={`sciagent-ctrl ${autoPlay ? 'sciagent-ctrl--active' : ''}`}
            onClick={() => setAutoPlay((a) => !a)}
          >
            {autoPlay ? 'LIVE ●' : 'PAUSED'}
          </button>
        </div>
      </div>

      <svg
        viewBox="0 0 440 205"
        fill="none"
        className="proj-svg"
        aria-label="SciAgent Live LangGraph Agentic Workflow"
      >
        <rect width="440" height="205" fill="#F4F0E6" />

        {/* Live Equation Header */}
        <text x="18" y="24" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#244BFF" fontWeight="700">
          {preset.eq}
        </text>
        <text x="342" y="24" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#292929">
          EPOCH 0{iteration}
        </text>

        {/* Directed edges + Feedback loop */}
        <line x1="122" y1="76" x2="178" y2="76" stroke="#292929" strokeWidth="2" />
        <line x1="262" y1="76" x2="318" y2="76" stroke="#292929" strokeWidth="2" />
        <path
          d="M 358 106 L 358 146 L 82 146 L 82 106"
          stroke="#244BFF"
          strokeWidth="1.8"
          strokeDasharray="5 4"
          fill="none"
        />

        {/* Animated Data Packet Pulse */}
        {!reduced && (
          <motion.circle
            r="5.5"
            fill="#FF593D"
            stroke="#292929"
            strokeWidth="1.5"
            animate={pulseTarget}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          />
        )}

        {/* Live Wave / Surrogate Output Preview */}
        <motion.path
          d={`M 24 182 Q 120 ${160 - iteration * 2}, 220 182 T 416 182`}
          stroke="#244BFF"
          strokeWidth="2.2"
          fill="none"
          animate={reduced ? undefined : { opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />

        <motion.g style={{ x: px, y: py }}>
          {AGENT_STAGES.map((stage, idx) => {
            const isCurrent = idx === activeIdx;
            const isDark = stage.color === '#244BFF' && isCurrent;
            return (
              <g
                key={stage.id}
                onClick={() => {
                  setAutoPlay(false);
                  setActiveIdx(idx);
                }}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x={stage.cx - 42}
                  y={stage.cy - 28}
                  width="84"
                  height="56"
                  fill={isCurrent ? stage.color : '#FFFFFF'}
                  stroke="#292929"
                  strokeWidth={isCurrent ? 2.4 : 1.5}
                />
                <text
                  x={stage.cx - 34}
                  y={stage.cy - 10}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="8.5"
                  fontWeight="700"
                  fill={isDark ? '#E8F044' : '#292929'}
                >
                  {stage.step}
                </text>
                <text
                  x={stage.cx - 34}
                  y={stage.cy + 6}
                  fontFamily="Barlow Condensed, sans-serif"
                  fontSize="14"
                  fontWeight="800"
                  fill={isDark ? '#FFFFFF' : '#292929'}
                >
                  {stage.name}
                </text>
                <text
                  x={stage.cx - 34}
                  y={stage.cy + 20}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="7.5"
                  fill={isDark ? '#F4F0E6' : '#555555'}
                >
                  {stage.tool}
                </text>
              </g>
            );
          })}
        </motion.g>
      </svg>

      <div className="sciagent-telemetry">
        <span className="sciagent-tel-tag">[{active.name}]</span>
        <span className="sciagent-tel-desc">{active.status}</span>
      </div>
    </div>
  );
};
