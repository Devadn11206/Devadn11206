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
    status: 'Parses PDE operator & boundary conditions',
    color: '#E8F044',
    cx: 82,
    cy: 92,
  },
  {
    id: 'solver',
    step: '02',
    name: 'PINN SOLVER',
    tool: 'PyTorch + DeepXDE',
    status: 'Trains neural surrogate & numerical reference',
    color: '#244BFF',
    cx: 220,
    cy: 92,
  },
  {
    id: 'critic',
    step: '03',
    name: 'CRITIC',
    tool: 'LangGraph Loop',
    status: 'Checks residual error & refines collocation',
    color: '#FF593D',
    cx: 358,
    cy: 92,
  },
];

export const SciAgentInteractiveVisual: React.FC<{ mouse: { x: number; y: number } }> = ({
  mouse,
}) => {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [autoPlay, setAutoPlay] = useState<boolean>(true);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!autoPlay || reduced) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % AGENT_STAGES.length);
    }, 1900);
    return () => window.clearInterval(timer);
  }, [autoPlay, reduced]);

  const active = AGENT_STAGES[activeIdx];
  const px = reduced ? 0 : mouse.x * 5;
  const py = reduced ? 0 : mouse.y * 4;

  return (
    <div
      className="sciagent-interactive"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="sciagent-bar">
        <span className="sciagent-bar-label">LANGGRAPH AGENTIC LOOP</span>
        <div className="sciagent-bar-btns">
          <button
            type="button"
            className="sciagent-ctrl"
            onClick={() => {
              setAutoPlay(false);
              setActiveIdx((prev) => (prev + 1) % AGENT_STAGES.length);
            }}
          >
            STEP →
          </button>
          <button
            type="button"
            className={`sciagent-ctrl ${autoPlay ? 'sciagent-ctrl--active' : ''}`}
            onClick={() => setAutoPlay((a) => !a)}
          >
            {autoPlay ? 'AUTO ●' : 'PAUSED'}
          </button>
        </div>
      </div>

      <svg viewBox="0 0 440 205" fill="none" className="proj-svg" aria-label="SciAgent LangGraph Agentic Workflow">
        <rect width="440" height="205" fill="#F4F0E6" />

        {/* Directed edges + Feedback loop */}
        <line x1="122" y1="92" x2="178" y2="92" stroke="#292929" strokeWidth="2" />
        <line x1="262" y1="92" x2="318" y2="92" stroke="#292929" strokeWidth="2" />
        <path
          d="M 358 122 L 358 164 L 82 164 L 82 122"
          stroke="#244BFF"
          strokeWidth="1.8"
          strokeDasharray="5 4"
          fill="none"
        />
        <text x="166" y="180" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#244BFF">
          ADAPTIVE FEEDBACK LOOP
        </text>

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
        <span className="sciagent-tel-tag">ACTIVE: {active.name}</span>
        <span className="sciagent-tel-desc">{active.status}</span>
      </div>
    </div>
  );
};
