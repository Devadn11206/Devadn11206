import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type RagStage = 'QUERY' | 'RETRIEVE' | 'RRF' | 'RERANK';

const STAGES: { id: RagStage; label: string; desc: string }[] = [
  { id: 'QUERY', label: '01 · TENANT QUERY', desc: 'Scoped query enters isolated tenant namespace' },
  { id: 'RETRIEVE', label: '02 · MULTI-PATH', desc: 'Parallel Vector, Lexical & Graph retrieval' },
  { id: 'RRF', label: '03 · RRF FUSION', desc: 'Reciprocal Rank Fusion merges candidate ranks' },
  { id: 'RERANK', label: '04 · RERANK + MMR', desc: 'Cross-encoder scoring & MMR diversity selection' },
];

export const RagxInteractiveVisual: React.FC<{ mouse: { x: number; y: number } }> = ({
  mouse,
}) => {
  const [stageIdx, setStageIdx] = useState(0);
  const [live, setLive] = useState(true);
  const [tenant, setTenant] = useState<'A' | 'B'>('A');
  const [hybridMode, setHybridMode] = useState(true);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!live || reduced) return;
    const t = window.setInterval(() => {
      setStageIdx((prev) => (prev + 1) % STAGES.length);
    }, 1450);
    return () => window.clearInterval(t);
  }, [live, reduced]);

  const stage = STAGES[stageIdx];
  const px = reduced ? 0 : mouse.x * 4;
  const py = reduced ? 0 : mouse.y * 3;

  const pulsePos =
    stage.id === 'QUERY'
      ? { cx: 36, cy: 122 }
      : stage.id === 'RETRIEVE'
        ? { cx: 112, cy: 122 }
        : stage.id === 'RRF'
          ? { cx: 244, cy: 122 }
          : { cx: 372, cy: 122 };

  return (
    <div className="sciagent-interactive" onClick={(e) => e.stopPropagation()}>
      <div className="sciagent-bar">
        <div className="sciagent-presets">
          <button
            type="button"
            className={`sciagent-ctrl ${tenant === 'A' ? 'sciagent-ctrl--active' : ''}`}
            onClick={() => setTenant('A')}
          >
            TENANT A
          </button>
          <button
            type="button"
            className={`sciagent-ctrl ${tenant === 'B' ? 'sciagent-ctrl--active' : ''}`}
            onClick={() => setTenant('B')}
          >
            TENANT B
          </button>
          <button
            type="button"
            className={`sciagent-ctrl ${hybridMode ? 'sciagent-ctrl--active' : ''}`}
            onClick={() => setHybridMode((h) => !h)}
          >
            {hybridMode ? 'HYBRID V+L+G' : 'VECTOR ONLY'}
          </button>
        </div>

        <div className="sciagent-bar-btns">
          <button
            type="button"
            className="sciagent-ctrl"
            onClick={() => {
              setLive(false);
              setStageIdx((s) => (s + 1) % STAGES.length);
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

      <svg viewBox="0 0 440 240" fill="none" className="proj-svg" aria-label="RAGX Multi-Tenant Retrieval Pipeline">
        <rect width="440" height="240" fill="#F4F0E6" />

        <text x="18" y="24" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#292929" fontWeight="700">
          NAMESPACE: TENANT_{tenant} · {hybridMode ? 'HYBRID + GRAPH' : 'VECTOR ONLY'}
        </text>

        {/* Tenant Isolation Boundary */}
        <rect
          x="18"
          y="40"
          width="404"
          height="168"
          stroke={tenant === 'A' ? '#244BFF' : '#FF593D'}
          strokeDasharray="6 4"
          strokeWidth="1.6"
          fill="none"
        />

        <motion.g style={{ x: px, y: py }}>
          {/* Retrieval Branches */}
          <rect
            x="44"
            y="58"
            width="88"
            height="34"
            fill={stage.id === 'RETRIEVE' ? '#E8F044' : '#FFFFFF'}
            stroke="#292929"
            strokeWidth="1.6"
          />
          <text x="64" y="79" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700" fill="#292929">
            VECTOR
          </text>

          <rect
            x="44"
            y="106"
            width="88"
            height="34"
            fill={hybridMode && stage.id === 'RETRIEVE' ? '#A7E8CE' : '#FFFFFF'}
            fillOpacity={hybridMode ? 1 : 0.35}
            stroke="#292929"
            strokeOpacity={hybridMode ? 1 : 0.35}
            strokeWidth="1.6"
          />
          <text
            x="60"
            y="127"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9"
            fontWeight="700"
            fill="#292929"
            fillOpacity={hybridMode ? 1 : 0.35}
          >
            LEXICAL
          </text>

          <rect
            x="44"
            y="154"
            width="88"
            height="34"
            fill={hybridMode && stage.id === 'RETRIEVE' ? '#F2B5C4' : '#FFFFFF'}
            fillOpacity={hybridMode ? 1 : 0.35}
            stroke="#292929"
            strokeOpacity={hybridMode ? 1 : 0.35}
            strokeWidth="1.6"
          />
          <text
            x="68"
            y="175"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9"
            fontWeight="700"
            fill="#292929"
            fillOpacity={hybridMode ? 1 : 0.35}
          >
            GRAPH
          </text>

          {/* Edges to RRF */}
          <line x1="132" y1="75" x2="196" y2="123" stroke="#292929" strokeWidth="1.6" />
          <line
            x1="132"
            y1="123"
            x2="196"
            y2="123"
            stroke="#292929"
            strokeOpacity={hybridMode ? 1 : 0.25}
            strokeWidth="1.6"
          />
          <line
            x1="132"
            y1="171"
            x2="196"
            y2="123"
            stroke="#292929"
            strokeOpacity={hybridMode ? 1 : 0.25}
            strokeWidth="1.6"
          />

          {/* RRF Fusion */}
          <rect
            x="196"
            y="98"
            width="90"
            height="50"
            fill={stage.id === 'RRF' ? '#FF593D' : '#FFFFFF'}
            stroke="#292929"
            strokeWidth={stage.id === 'RRF' ? 2.4 : 1.8}
          />
          <text
            x="212"
            y="127"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9.5"
            fontWeight="700"
            fill={stage.id === 'RRF' ? '#FFFFFF' : '#292929'}
          >
            RRF FUSION
          </text>

          <line x1="286" y1="123" x2="324" y2="123" stroke="#292929" strokeWidth="2" />

          {/* Cross-Encoder Rerank + MMR */}
          <rect
            x="324"
            y="88"
            width="86"
            height="70"
            fill={stage.id === 'RERANK' ? '#244BFF' : '#FFFFFF'}
            stroke="#292929"
            strokeWidth={stage.id === 'RERANK' ? 2.4 : 1.8}
          />
          <text
            x="336"
            y="116"
            fontFamily="JetBrains Mono, monospace"
            fontSize="8.5"
            fontWeight="700"
            fill={stage.id === 'RERANK' ? '#FFFFFF' : '#292929'}
          >
            RERANK + MMR
          </text>
          <text
            x="336"
            y="136"
            fontFamily="JetBrains Mono, monospace"
            fontSize="8"
            fill={stage.id === 'RERANK' ? '#E8F044' : '#244BFF'}
          >
            TENANT_{tenant}
          </text>

          {/* Animated Query-to-Context Pulse */}
          {!reduced && (
            <motion.circle
              r="5"
              fill="#FF593D"
              stroke="#292929"
              strokeWidth="1.5"
              animate={pulsePos}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
          )}
        </motion.g>
      </svg>

      <div className="sciagent-telemetry">
        <span className="sciagent-tel-tag">[{stage.label}]</span>
        <span className="sciagent-tel-desc">{stage.desc}</span>
      </div>
    </div>
  );
};
