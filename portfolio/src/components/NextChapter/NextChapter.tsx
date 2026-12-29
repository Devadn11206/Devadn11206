import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Compass, ArrowUpRight } from 'lucide-react';
import './NextChapter.css';

interface GermanyBeacon {
  id: string;
  x: number;
  y: number;
  coord: string;
  region: string;
  focus: string;
  accent: string;
}

const GERMANY_BEACONS: GermanyBeacon[] = [
  {
    id: 'north',
    x: 245,
    y: 118,
    coord: '53.55°N · 9.99°E',
    region: 'Northern Tech Corridor',
    focus: 'Applied machine learning, autonomous systems, and engineering-driven Master’s curricula.',
    accent: '#244BFF',
  },
  {
    id: 'east',
    x: 345,
    y: 162,
    coord: '52.52°N · 13.40°E',
    region: 'Eastern Research Axis',
    focus: 'Foundational AI theory, scientific computing, and interdisciplinary research institutes.',
    accent: '#E8F044',
  },
  {
    id: 'west',
    x: 158,
    y: 235,
    coord: '50.77°N · 6.08°E',
    region: 'Western Technical Belt',
    focus: 'High-performance numerical simulation, robotics, and public technical university labs.',
    accent: '#A7E8CE',
  },
  {
    id: 'south',
    x: 282,
    y: 356,
    coord: '48.13°N · 11.58°E',
    region: 'Southern Scientific Hub',
    focus: 'Physics-informed neural networks, deep learning, and mathematical modeling.',
    accent: '#D92B2B',
  },
];

const DISCOVERY_CRITERIA = [
  {
    id: 'public',
    label: 'PUBLIC TECHNICAL UNIVERSITIES',
    summary:
      'Targeting strong public technical universities in Germany known for rigorous mathematical and engineering foundations.',
  },
  {
    id: 'aiml',
    label: "AI & ML MASTER'S PROGRAMMES",
    summary:
      'Evaluating research-oriented Master’s curricula spanning statistical learning, deep learning, and intelligent systems.',
  },
  {
    id: 'sciml',
    label: 'SCIENTIFIC COMPUTING & RESEARCH',
    summary:
      'Seeking active research groups working on differential equations, numerical analysis, and Physics-Informed Neural Networks.',
  },
  {
    id: 'env',
    label: 'ACADEMIC ENVIRONMENT',
    summary:
      'Looking for collaborative international laboratories where theoretical rigor meets production-grade AI engineering.',
  },
];

const ACADEMIC_FOCUS = [
  {
    num: '01',
    title: 'Artificial Intelligence & Machine Learning',
    note: 'Statistical learning theory, representation learning, and generalizable intelligent systems.',
    accent: '#244BFF',
    featured: false,
  },
  {
    num: '02',
    title: 'Scientific Machine Learning',
    note: 'Bridging classical numerical solvers with differentiable neural architectures for physical systems.',
    accent: '#E8F044',
    featured: true,
  },
  {
    num: '03',
    title: 'Physics-Informed Neural Networks',
    note: 'Embedding governing partial differential equations and conservation laws directly into neural training.',
    accent: '#A7E8CE',
    featured: true,
  },
  {
    num: '04',
    title: 'Deep Learning',
    note: 'Neural operators, architectural inductive biases, and principled optimization dynamics.',
    accent: '#FF593D',
    featured: false,
  },
  {
    num: '05',
    title: 'Reinforcement Learning',
    note: 'Sequential decision-making, multi-agent coordination, and physics-guided control policies.',
    accent: '#B72A60',
    featured: false,
  },
  {
    num: '06',
    title: 'Production AI & MLOps',
    note: 'Translating mathematical formulations into reproducible, containerized, and reliable software systems.',
    accent: '#F2B5C4',
    featured: false,
  },
];

export const NextChapter: React.FC = () => {
  const reduced = useReducedMotion();
  const [activeBeaconId, setActiveBeaconId] = useState<string | null>(null);
  const [activeCriterion, setActiveCriterion] = useState<string>('public');
  const [activeFocus, setActiveFocus] = useState<string>('02');
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const activeBeacon = GERMANY_BEACONS.find((b) => b.id === activeBeaconId) ?? null;
  const currentCriterion =
    DISCOVERY_CRITERIA.find((c) => c.id === activeCriterion) ?? DISCOVERY_CRITERIA[0];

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
        {/* Tasteful German-inspired 3-stripe editorial hairline */}
        <div className="nc-tricolor-rule" aria-hidden="true">
          <span className="nc-tri nc-tri--black" />
          <span className="nc-tri nc-tri--red" />
          <span className="nc-tri nc-tri--gold" />
        </div>

        {/* Vertical margin annotation */}
        <div className="nc-vertical-rail" aria-hidden="true">
          <span>NEXT STOP: GERMANY // 51.16°N 10.45°E</span>
        </div>

        {/* 01. CINEMATIC HERO */}
        <header className="nc-hero">
          <div className="nc-meta-row">
            <span className="section-eyebrow">08 · NEXT STOP: GERMANY</span>
            <span className="nc-status-chip">
              <Compass size={13} />
              <span>UNIVERSITY / TO BE DISCOVERED</span>
            </span>
          </div>

          <div className="nc-hero-grid">
            <motion.h2
              id="next-chapter-heading"
              className="nc-headline"
              initial={reduced ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="nc-headline-line">NEXT STOP:</span>
              <span className="nc-headline-line nc-headline-line--germany">GERMANY.</span>
            </motion.h2>

            <motion.div
              className="nc-hero-aside"
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="nc-subheadline">
                One destination. A thousand possibilities. A new chapter in AI.
              </p>
              <p className="nc-intro-copy">
                From building intelligent systems to exploring advanced AI research — the next
                chapter is taking shape in Germany.
              </p>
            </motion.div>
          </div>

          {/* Swiss-inspired Metadata Strip */}
          <div className="nc-metadata-strip">
            <div className="nc-meta-cell">
              <span className="nc-meta-k">DESTINATION</span>
              <span className="nc-meta-v">GERMANY</span>
            </div>
            <div className="nc-meta-cell">
              <span className="nc-meta-k">ACADEMIC GOAL</span>
              <span className="nc-meta-v">MASTER&apos;S</span>
            </div>
            <div className="nc-meta-cell">
              <span className="nc-meta-k">FIELD</span>
              <span className="nc-meta-v">ARTIFICIAL INTELLIGENCE &amp; ML</span>
            </div>
            <div className="nc-meta-cell">
              <span className="nc-meta-k">STATUS</span>
              <span className="nc-meta-v">PLANNING MY NEXT CHAPTER</span>
            </div>
          </div>
        </header>

        {/* 02. GERMANY AS THE DESTINATION + UNIVERSITY SEARCH */}
        <div className="nc-discovery-band">
          <div className="nc-discovery-copy">
            <span className="nc-mini-label">08.1 · THE JOURNEY LEADS TO GERMANY.</span>
            <h3 className="nc-discovery-title">THE UNIVERSITY SEARCH.</h3>
            <p className="nc-discovery-desc">
              My goal is to pursue a Master&apos;s degree at a strong public technical university in
              Germany. University selection is still in progress.
            </p>

            {/* Interactive University Discovery Lenses */}
            <div className="nc-criteria-tabs" role="tablist" aria-label="University search criteria">
              {DISCOVERY_CRITERIA.map((crit) => {
                const isActive = activeCriterion === crit.id;
                return (
                  <button
                    key={crit.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`nc-crit-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActiveCriterion(crit.id)}
                  >
                    {crit.label}
                  </button>
                );
              })}
            </div>

            <div className="nc-discovery-readout" aria-live="polite">
              <span className="nc-readout-badge nc-readout-badge--open">
                {activeBeacon ? activeBeacon.coord : 'UNIVERSITY / TO BE DISCOVERED'}
              </span>
              <strong className="nc-readout-title">
                {activeBeacon ? activeBeacon.region : currentCriterion.label}
              </strong>
              <p className="nc-readout-note">
                {activeBeacon ? activeBeacon.focus : currentCriterion.summary}
              </p>
            </div>
          </div>

          {/* Artistic Germany Geographic Visualization */}
          <div
            className="nc-map-stage"
            onMouseMove={handleMapMove}
            onMouseLeave={() => setMouse({ x: 0, y: 0 })}
          >
            <svg
              viewBox="0 0 480 460"
              className="nc-germany-svg"
              role="img"
              aria-label="Artistic map of Germany with open regional research beacons"
              style={{
                transform: reduced ? undefined : `translate(${mouse.x * 0.45}px, ${mouse.y * 0.45}px)`,
              }}
            >
              {/* Swiss Coordinate Grid */}
              {[80, 170, 260, 350].map((y) => (
                <line key={`g-lat-${y}`} x1="20" y1={y} x2="460" y2={y} className="nc-grid-line" />
              ))}
              {[100, 190, 280, 370].map((x) => (
                <line key={`g-lon-${x}`} x1={x} y1="20" x2={x} y2="440" className="nc-grid-line" />
              ))}

              {/* Artistic Germany Silhouette */}
              <path
                d="M210,38 L254,48 L272,82 L338,76 L362,126 L388,188 L352,232 L322,262 L354,322 L336,374 L298,402 L248,392 L205,408 L158,386 L152,328 L122,286 L108,224 L132,164 L144,108 L184,78 Z"
                className="nc-germany-outline"
              />

              {/* Route Arc from Chennai Origin */}
              <path
                d="M 442 428 Q 370 320 264 236"
                fill="none"
                stroke="#D92B2B"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <circle cx="442" cy="428" r="5" fill="#D92B2B" />
              <text x="315" y="442" className="nc-origin-label">
                FROM CHENNAI · 13.08°N
              </text>

              {/* Connecting Lines Between Regions */}
              {GERMANY_BEACONS.map((b) => (
                <line
                  key={`link-${b.id}`}
                  x1="264"
                  y1="236"
                  x2={b.x}
                  y2={b.y}
                  stroke={activeBeaconId === b.id ? b.accent : 'var(--cobalt)'}
                  strokeWidth={activeBeaconId === b.id ? 2.4 : 1.2}
                  strokeDasharray="4 4"
                  opacity={activeBeaconId === b.id ? 1 : 0.45}
                />
              ))}

              {/* Central Germany Coordinate Anchor */}
              <circle cx="264" cy="236" r="6" fill="#E8F044" stroke="#292929" strokeWidth="2" />

              {/* Interactive Regional Beacons */}
              {GERMANY_BEACONS.map((b) => {
                const isSelected = activeBeaconId === b.id;
                return (
                  <g
                    key={b.id}
                    className="nc-map-node"
                    onMouseEnter={() => setActiveBeaconId(b.id)}
                    onClick={() =>
                      setActiveBeaconId((prev) => (prev === b.id ? null : b.id))
                    }
                    role="button"
                    tabIndex={0}
                    aria-label={`Explore ${b.region}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveBeaconId((prev) => (prev === b.id ? null : b.id));
                      }
                    }}
                  >
                    <circle
                      cx={b.x}
                      cy={b.y}
                      r={isSelected ? 22 : 14}
                      fill={b.accent}
                      fillOpacity={0.28}
                    />
                    <circle
                      cx={b.x}
                      cy={b.y}
                      r={isSelected ? 9 : 6.5}
                      fill={b.accent}
                      stroke="#292929"
                      strokeWidth="2"
                    />
                    <text x={b.x + 14} y={b.y + 4} className="nc-node-label">
                      {b.coord}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* 03. ACADEMIC FOCUS (01-06, emphasizing SciML & PINNs) */}
        <div className="nc-direction-grid">
          <div className="nc-direction-sticky">
            <span className="nc-mini-label">08.2 · ACADEMIC FOCUS</span>
            <h3 className="nc-direction-heading">RESEARCH &amp; ENGINEERING INTERESTS</h3>
            <p className="nc-direction-tagline">
              Particular focus on Scientific Machine Learning and Physics-Informed Neural Networks.
            </p>
          </div>

          <div className="nc-direction-list">
            {ACADEMIC_FOCUS.map((item, idx) => {
              const isOpen = activeFocus === item.num;
              return (
                <motion.button
                  key={item.num}
                  type="button"
                  className={`nc-dir-row ${isOpen ? 'is-open' : ''} ${item.featured ? 'is-featured' : ''}`}
                  onClick={() => setActiveFocus(item.num)}
                  onMouseEnter={() => setActiveFocus(item.num)}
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
                        isOpen &&
                        (item.accent === '#244BFF' ||
                          item.accent === '#B72A60' ||
                          item.accent === '#D92B2B')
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
                      <span className="nc-dir-title">
                        {item.title}
                        {item.featured && <span className="nc-core-tag">CORE FOCUS</span>}
                      </span>
                      <ArrowUpRight size={16} className="nc-dir-arrow" />
                    </div>
                    {isOpen && <p className="nc-dir-note">{item.note}</p>}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* 04. CLOSING STATEMENT */}
        <footer className="nc-closing-band">
          <div className="nc-closing-tag">CHAPTER 02 — THE JOURNEY CONTINUES.</div>
          <blockquote className="nc-closing-quote">
            THE FUTURE ISN&apos;T A PLACE I&apos;VE REACHED YET.
            <br />
            IT&apos;S A DIRECTION I&apos;M BUILDING TOWARDS.
          </blockquote>
          <p className="nc-closing-sub">
            Germany is the next academic destination I&apos;m working towards — bringing together
            advanced AI research, scientific exploration, and engineering ambition.
          </p>
        </footer>
      </div>
    </section>
  );
};
