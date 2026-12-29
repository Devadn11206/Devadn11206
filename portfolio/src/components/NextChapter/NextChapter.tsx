import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Compass, ArrowUpRight } from 'lucide-react';
import './NextChapter.css';

interface DiscoveryNode {
  id: string;
  x: number;
  y: number;
  coord: string;
  horizon: string;
  note: string;
  accent: string;
}

const DISCOVERY_NODES: DiscoveryNode[] = [
  {
    id: 'eur',
    x: 470,
    y: 122,
    coord: '48°N · 11°E',
    horizon: 'European Research Labs',
    note: 'Exploring fundamental AI, scientific computing, and mathematical machine learning groups.',
    accent: '#244BFF',
  },
  {
    id: 'uk',
    x: 412,
    y: 102,
    coord: '51°N · 0°W',
    horizon: 'UK & Nordic Institutes',
    note: 'Investigating theoretical deep learning, probabilistic modeling, and interdisciplinary AI.',
    accent: '#A7E8CE',
  },
  {
    id: 'na',
    x: 205,
    y: 138,
    coord: '42°N · 71°W',
    horizon: 'North American Centers',
    note: 'Looking at large-scale AI systems, reinforcement learning, and computational science.',
    accent: '#E8F044',
  },
  {
    id: 'apac',
    x: 735,
    y: 162,
    coord: '35°N · 139°E',
    horizon: 'Asia-Pacific Frontiers',
    note: 'Connecting with robotics, multi-agent control, and applied intelligence laboratories.',
    accent: '#FF593D',
  },
];

const ACADEMIC_DIRECTIONS = [
  {
    num: '01',
    title: 'Artificial Intelligence & Machine Learning',
    note: 'Statistical learning theory, representation learning, and generalizable intelligent systems.',
    accent: '#244BFF',
  },
  {
    num: '02',
    title: 'Scientific Machine Learning',
    note: 'Bridging classical numerical analysis with differentiable neural architectures for physical systems.',
    accent: '#A7E8CE',
  },
  {
    num: '03',
    title: 'Physics-Informed Neural Networks',
    note: 'Embedding governing partial differential equations and conservation laws into neural training.',
    accent: '#E8F044',
  },
  {
    num: '04',
    title: 'Advanced Deep Learning',
    note: 'Neural operators, architectural inductive biases, and principled optimization dynamics.',
    accent: '#FF593D',
  },
  {
    num: '05',
    title: 'Reinforcement Learning',
    note: 'Sequential decision-making, multi-agent coordination, and physics-guided control policies.',
    accent: '#B72A60',
  },
  {
    num: '06',
    title: 'AI Research & Engineering',
    note: 'Translating mathematical formulations into reproducible, high-reliability open-source systems.',
    accent: '#F2B5C4',
  },
];

export const NextChapter: React.FC = () => {
  const reduced = useReducedMotion();
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
  const [activeDir, setActiveDir] = useState<string>('01');
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const activeNode = DISCOVERY_NODES.find((n) => n.id === activeNodeId) ?? null;

  const handleMapMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 14,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 10,
    });
  };

  return (
    <section
      id="next-chapter"
      className="next-chapter-section section"
      aria-labelledby="next-chapter-heading"
    >
      <div className="container next-chapter-container">
        {/* Vertical editorial margin label */}
        <div className="nc-vertical-rail" aria-hidden="true">
          <span>CHAPTER 08 // POSTGRADUATE HORIZON</span>
        </div>

        {/* 01. Editorial Hero */}
        <header className="nc-hero">
          <div className="nc-meta-row">
            <span className="section-eyebrow">08 · THE NEXT CHAPTER</span>
            <span className="nc-status-chip">
              <Compass size={13} />
              <span>DESTINATION: YET TO BE DISCOVERED</span>
            </span>
          </div>

          <div className="nc-hero-grid">
            <motion.h2
              id="next-chapter-heading"
              className="nc-headline"
              initial={reduced ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="nc-headline-line">THE NEXT</span>
              <span className="nc-headline-line nc-headline-line--accent">CHAPTER.</span>
            </motion.h2>

            <motion.div
              className="nc-hero-aside"
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="nc-subheadline">Beyond borders. Beyond boundaries.</p>
              <p className="nc-intro-copy">
                An ambition to pursue postgraduate studies in Artificial Intelligence, explore
                international research environments, and deepen my understanding of intelligent
                systems.
              </p>
            </motion.div>
          </div>
        </header>

        {/* 02. Destination — Still Undiscovered */}
        <div className="nc-discovery-band">
          <div className="nc-discovery-copy">
            <span className="nc-mini-label">08.1 · OPEN HORIZON</span>
            <h3 className="nc-discovery-title">Somewhere beyond the familiar.</h3>
            <p className="nc-discovery-desc">
              Exploring opportunities across international universities, research institutions, and
              academic environments.
            </p>

            <div className="nc-discovery-readout" aria-live="polite">
              {activeNode ? (
                <>
                  <span
                    className="nc-readout-badge"
                    style={{
                      backgroundColor: activeNode.accent,
                      color: activeNode.accent === '#244BFF' ? '#FFFFFF' : '#18191E',
                    }}
                  >
                    {activeNode.coord}
                  </span>
                  <strong className="nc-readout-title">{activeNode.horizon}</strong>
                  <p className="nc-readout-note">{activeNode.note}</p>
                </>
              ) : (
                <>
                  <span className="nc-readout-badge nc-readout-badge--open">OPEN SEARCH</span>
                  <strong className="nc-readout-title">Destination: Yet to be discovered</strong>
                  <p className="nc-readout-note">
                    Hover or tap any coordinate marker on the map to inspect prospective research
                    horizons.
                  </p>
                </>
              )}
            </div>
          </div>

          <div
            className="nc-map-stage"
            onMouseMove={handleMapMove}
            onMouseLeave={() => setMouse({ x: 0, y: 0 })}
          >
            <svg
              viewBox="0 0 920 340"
              className="nc-world-svg"
              role="img"
              aria-label="Abstract world map illustrating open international Master's discovery"
              style={{
                transform: reduced ? undefined : `translate(${mouse.x * 0.4}px, ${mouse.y * 0.4}px)`,
              }}
            >
              {/* Meridian & Parallel Grid */}
              {[70, 140, 210, 280].map((y) => (
                <line key={`lat-${y}`} x1="20" y1={y} x2="900" y2={y} className="nc-grid-line" />
              ))}
              {[140, 300, 460, 620, 780].map((x) => (
                <line key={`lon-${x}`} x1={x} y1="20" x2={x} y2="320" className="nc-grid-line" />
              ))}

              {/* Abstract Editorial Continent Silhouettes */}
              <path
                d="M110,95 L235,78 L278,125 L245,180 L175,182 L130,145 Z"
                className="nc-continent"
              />
              <path
                d="M210,196 L285,205 L268,292 L218,285 Z"
                className="nc-continent"
              />
              <path
                d="M395,72 L535,66 L565,128 L495,148 L405,140 Z"
                className="nc-continent"
              />
              <path
                d="M420,165 L525,168 L515,272 L438,262 Z"
                className="nc-continent"
              />
              <path
                d="M575,78 L785,88 L810,175 L690,192 L585,165 Z"
                className="nc-continent"
              />
              <path
                d="M725,222 L828,226 L818,288 L735,280 Z"
                className="nc-continent"
              />

              {/* Origin: Chennai, India (13°N, 80°E) */}
              <g>
                <circle cx="635" cy="196" r="7" fill="#B72A60" stroke="#292929" strokeWidth="2" />
                <text x="648" y="200" className="nc-origin-label">
                  ORIGIN · 13°N 80°E
                </text>
              </g>

              {/* Connecting Exploration Arcs from Origin */}
              {DISCOVERY_NODES.map((node) => {
                const midX = (635 + node.x) / 2;
                const midY = Math.min(196, node.y) - 48;
                const isSelected = activeNodeId === node.id;
                return (
                  <path
                    key={`arc-${node.id}`}
                    d={`M 635 196 Q ${midX} ${midY} ${node.x} ${node.y}`}
                    fill="none"
                    stroke={isSelected ? node.accent : 'var(--cobalt)'}
                    strokeWidth={isSelected ? 2.6 : 1.5}
                    strokeDasharray="6 6"
                    opacity={isSelected ? 1 : 0.45}
                  />
                );
              })}

              {/* Open Discovery Coordinate Nodes */}
              {DISCOVERY_NODES.map((node) => {
                const isSelected = activeNodeId === node.id;
                return (
                  <g
                    key={node.id}
                    className="nc-map-node"
                    onMouseEnter={() => setActiveNodeId(node.id)}
                    onClick={() =>
                      setActiveNodeId((prev) => (prev === node.id ? null : node.id))
                    }
                    role="button"
                    tabIndex={0}
                    aria-label={`Explore ${node.horizon}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveNodeId((prev) => (prev === node.id ? null : node.id));
                      }
                    }}
                  >
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? 20 : 14}
                      fill={node.accent}
                      fillOpacity={0.26}
                    />
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? 9 : 6.5}
                      fill={node.accent}
                      stroke="#292929"
                      strokeWidth="2"
                    />
                    <text x={node.x + 14} y={node.y + 4} className="nc-node-label">
                      {node.coord}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* 03. Academic Direction — Asymmetric Editorial Index */}
        <div className="nc-direction-grid">
          <div className="nc-direction-sticky">
            <span className="nc-mini-label">08.2 · ACADEMIC DIRECTION</span>
            <h3 className="nc-direction-heading">
              INTENDED RESEARCH FOCUS
            </h3>
            <p className="nc-direction-tagline">
              &ldquo;An unfinished destination. An ambitious direction. A world of possibilities.&rdquo;
            </p>
          </div>

          <div className="nc-direction-list">
            {ACADEMIC_DIRECTIONS.map((item, idx) => {
              const isOpen = activeDir === item.num;
              return (
                <motion.button
                  key={item.num}
                  type="button"
                  className={`nc-dir-row ${isOpen ? 'is-open' : ''}`}
                  onClick={() => setActiveDir(item.num)}
                  onMouseEnter={() => setActiveDir(item.num)}
                  initial={reduced ? false : { opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                >
                  <span
                    className="nc-dir-num"
                    style={{
                      backgroundColor: isOpen ? item.accent : 'transparent',
                      color:
                        isOpen && (item.accent === '#244BFF' || item.accent === '#B72A60')
                          ? '#FFFFFF'
                          : isOpen
                            ? '#18191E'
                            : 'var(--charcoal)',
                    }}
                  >
                    {item.num}
                  </span>

                  <div className="nc-dir-content">
                    <div className="nc-dir-title-row">
                      <span className="nc-dir-title">{item.title}</span>
                      <ArrowUpRight size={16} className="nc-dir-arrow" />
                    </div>
                    {isOpen && <p className="nc-dir-note">{item.note}</p>}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
