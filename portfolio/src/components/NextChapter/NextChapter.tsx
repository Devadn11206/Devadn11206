import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Compass, ArrowUpRight, ArrowDown } from 'lucide-react';
import './NextChapter.css';

interface CityMarker {
  id: string;
  city: string;
  x: number;
  y: number;
  coord: string;
  regionLabel: string;
  focus: string;
  accent: string;
}

// Accurate relative positions inside the Germany SVG silhouette (viewBox 0 0 480 480)
const GERMANY_MARKERS: CityMarker[] = [
  {
    id: 'hamburg',
    city: 'Hamburg',
    x: 238,
    y: 112,
    coord: '53.55°N, 9.99°E',
    regionLabel: 'Northern Engineering & AI Corridor',
    focus: 'Exploring public technical programmes in machine learning and autonomous systems.',
    accent: '#244BFF',
  },
  {
    id: 'berlin',
    city: 'Berlin',
    x: 334,
    y: 168,
    coord: '52.52°N, 13.40°E',
    regionLabel: 'Eastern Research & Theory Axis',
    focus: 'Investigating foundational AI research, scientific computing, and interdisciplinary labs.',
    accent: '#E8F044',
  },
  {
    id: 'aachen',
    city: 'Aachen',
    x: 138,
    y: 248,
    coord: '50.78°N, 6.08°E',
    regionLabel: 'Western Technical Belt',
    focus: 'Looking at numerical simulation, reinforcement learning, and high-performance computing.',
    accent: '#A7E8CE',
  },
  {
    id: 'munich',
    city: 'Munich',
    x: 288,
    y: 368,
    coord: '48.14°N, 11.58°E',
    regionLabel: 'Southern Scientific Computing Hub',
    focus: 'Prospective focus on Physics-Informed Neural Networks, deep learning, and SciML.',
    accent: '#FF593D',
  },
];

const DISCOVERY_LENSES = [
  {
    id: 'public',
    label: 'PUBLIC TECHNICAL UNIVERSITIES',
    detail:
      'Focusing on strong public technical universities in Germany known for rigorous mathematics and engineering.',
  },
  {
    id: 'aiml',
    label: "AI & ML MASTER'S PROGRAMMES",
    detail:
      'Evaluating research-oriented Master’s degrees in Artificial Intelligence, Machine Learning, and Data Science.',
  },
  {
    id: 'sciml',
    label: 'SCIENTIFIC ML & PINNs',
    detail:
      'Seeking active research groups working on differential equations, numerical solvers, and Physics-Informed Neural Networks.',
  },
  {
    id: 'env',
    label: 'RESEARCH ENVIRONMENT',
    detail:
      'Looking for collaborative academic laboratories bridging theoretical ML with production AI engineering.',
  },
];

const ACADEMIC_DIRECTIONS = [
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
    note: 'Bridging classical numerical analysis with differentiable neural architectures for physical systems.',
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

const SplitChars: React.FC<{ text: string; baseDelay?: number; reduced: boolean | null }> = ({
  text,
  baseDelay = 0,
  reduced,
}) => {
  if (reduced) return <>{text}</>;
  return (
    <>
      {text.split('').map((ch, idx) => (
        <motion.span
          key={`${ch}-${idx}`}
          className="nc-split-char"
          initial={{ y: 36, opacity: 0, rotate: idx % 2 === 0 ? -4 : 4 }}
          whileInView={{ y: 0, opacity: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.45,
            delay: baseDelay + idx * 0.028,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </motion.span>
      ))}
    </>
  );
};

export const NextChapter: React.FC = () => {
  const reduced = useReducedMotion();
  const [selectedCityId, setSelectedCityId] = useState<string | null>(null);
  const [activeLens, setActiveLens] = useState<string>('public');
  const [activeDir, setActiveDir] = useState<string>('02');
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const selectedCity = GERMANY_MARKERS.find((m) => m.id === selectedCityId) ?? null;
  const currentLens = DISCOVERY_LENSES.find((l) => l.id === activeLens) ?? DISCOVERY_LENSES[0];

  const handleMapMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 16,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 12,
    });
  };

  return (
    <section
      id="next-chapter"
      className="next-chapter-section section"
      aria-labelledby="next-chapter-heading"
    >
      {/* Subtle Paper Grain Layer */}
      <div className="nc-grain-overlay" aria-hidden="true" />

      <div className="container next-chapter-container">
        {/* Tasteful German-inspired 3-stripe editorial hairline */}
        <div className="nc-tricolor-rule" aria-hidden="true">
          <span className="nc-tri nc-tri--black" />
          <span className="nc-tri nc-tri--red" />
          <span className="nc-tri nc-tri--gold" />
        </div>

        {/* Floating Editorial Annotations */}
        <div className="nc-vertical-rail" aria-hidden="true">
          <span>SCENE 01—05 // NEXT STOP: GERMANY</span>
        </div>

        {/* SCENE 01 — THE AMBITION */}
        <header className="nc-hero">
          <div className="nc-meta-row">
            <span className="section-eyebrow">08 · SCENE 01 / THE AMBITION</span>
            <motion.span
              className="nc-status-chip"
              whileHover={reduced ? undefined : { scale: 1.04, rotate: -1 }}
            >
              <Compass size={13} />
              <span>UNIVERSITY / TO BE DISCOVERED</span>
            </motion.span>
          </div>

          <div className="nc-hero-grid">
            <h2 id="next-chapter-heading" className="nc-headline">
              <span className="nc-headline-line">
                <SplitChars text="NEXT STOP:" reduced={reduced} />
              </span>
              <span className="nc-headline-line nc-headline-line--germany">
                <SplitChars text="GERMANY." baseDelay={0.22} reduced={reduced} />
              </span>
            </h2>

            <motion.div
              className="nc-hero-aside"
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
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

          {/* Swiss Metadata Strip */}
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

        {/* SCENE 02 & 03 — THE DESTINATION & THE UNIVERSITY SEARCH */}
        <div className="nc-discovery-band">
          <div className="nc-discovery-copy">
            <span className="nc-mini-label">08.1 · SCENE 02—03 / THE UNIVERSITY SEARCH</span>
            <h3 className="nc-discovery-title">THE UNIVERSITY SEARCH.</h3>
            <p className="nc-discovery-desc">
              Searching for the right environment to explore advanced Artificial Intelligence,
              scientific computing, and research. University selection is still in progress.
            </p>

            {/* Interactive University Discovery Lenses */}
            <div className="nc-criteria-tabs" role="tablist" aria-label="University search criteria">
              {DISCOVERY_LENSES.map((lens) => {
                const isActive = activeLens === lens.id;
                return (
                  <button
                    key={lens.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`nc-crit-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => {
                      setActiveLens(lens.id);
                      setSelectedCityId(null);
                    }}
                  >
                    {lens.label}
                  </button>
                );
              })}
            </div>

            <div className="nc-discovery-readout" aria-live="polite">
              <span className="nc-readout-badge nc-readout-badge--open">
                {selectedCity
                  ? `${selectedCity.city.toUpperCase()} · ${selectedCity.coord}`
                  : 'UNIVERSITY / TO BE DISCOVERED'}
              </span>
              <strong className="nc-readout-title">
                {selectedCity ? selectedCity.regionLabel : currentLens.label}
              </strong>
              <p className="nc-readout-note">
                {selectedCity ? selectedCity.focus : currentLens.detail}
              </p>
            </div>
          </div>

          {/* Animated SVG Germany Geographic Experience */}
          <div
            className="nc-map-stage"
            onMouseMove={handleMapMove}
            onMouseLeave={() => setMouse({ x: 0, y: 0 })}
          >
            <div className="nc-map-header-bar">
              <span>ILLUSTRATIVE CARTOGRAPHY · NO UNIVERSITY SELECTED</span>
              <span>51.16°N 10.45°E</span>
            </div>

            <svg
              viewBox="0 0 480 470"
              className="nc-germany-svg"
              role="img"
              aria-label="Animated Germany map with regional city markers"
              style={{
                transform: reduced ? undefined : `translate(${mouse.x * 0.4}px, ${mouse.y * 0.4}px)`,
              }}
            >
              {/* Coordinate Grid */}
              {[80, 170, 260, 350].map((y) => (
                <line key={`g-lat-${y}`} x1="20" y1={y} x2="460" y2={y} className="nc-grid-line" />
              ))}
              {[100, 190, 280, 370].map((x) => (
                <line key={`g-lon-${x}`} x1={x} y1="20" x2={x} y2="440" className="nc-grid-line" />
              ))}

              {/* Germany Outline — Progressive Stroke Draw */}
              <motion.path
                d="M210,38 L254,48 L272,82 L338,76 L362,126 L388,188 L352,232 L322,262 L354,322 L336,374 L298,402 L248,392 L205,408 L158,386 L152,328 L122,286 L108,224 L132,164 L144,108 L184,78 Z"
                className="nc-germany-outline"
                initial={reduced ? false : { pathLength: 0, fillOpacity: 0 }}
                whileInView={{ pathLength: 1, fillOpacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Route Arc from Chennai (13.08°N, 80.27°E) with Travelling Pulse */}
              <path
                id="nc-route-arc"
                d="M 442 436 Q 368 324 264 236"
                fill="none"
                stroke="#244BFF"
                strokeWidth="2.2"
                strokeDasharray="6 6"
              />
              {!reduced && (
                <circle r="4.5" fill="#E8F044" stroke="#292929" strokeWidth="1.5">
                  <animateMotion dur="3.4s" repeatCount="indefinite">
                    <mpath href="#nc-route-arc" />
                  </animateMotion>
                </circle>
              )}
              <circle cx="442" cy="436" r="5" fill="#D92B2B" />
              <text x="292" y="452" className="nc-origin-label">
                FROM CHENNAI · 13.08°N 80.27°E
              </text>

              {/* Connecting Dashed Paths Between Regions */}
              {GERMANY_MARKERS.map((m) => (
                <line
                  key={`link-${m.id}`}
                  x1="264"
                  y1="236"
                  x2={m.x}
                  y2={m.y}
                  stroke={selectedCityId === m.id ? m.accent : 'var(--cobalt)'}
                  strokeWidth={selectedCityId === m.id ? 2.5 : 1.2}
                  strokeDasharray="4 4"
                  opacity={selectedCityId === m.id ? 1 : 0.45}
                />
              ))}

              {/* Central Anchor */}
              <circle cx="264" cy="236" r="5.5" fill="#E8F044" stroke="#292929" strokeWidth="2" />

              {/* Interactive City Markers */}
              {GERMANY_MARKERS.map((m, i) => {
                const isSelected = selectedCityId === m.id;
                return (
                  <motion.g
                    key={m.id}
                    className="nc-map-node"
                    initial={reduced ? false : { scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: 0.35 + i * 0.12 }}
                    onMouseEnter={() => setSelectedCityId(m.id)}
                    onClick={() =>
                      setSelectedCityId((prev) => (prev === m.id ? null : m.id))
                    }
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${m.city} (${m.coord})`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedCityId((prev) => (prev === m.id ? null : m.id));
                      }
                    }}
                  >
                    <circle
                      cx={m.x}
                      cy={m.y}
                      r={isSelected ? 22 : 14}
                      fill={m.accent}
                      fillOpacity={0.28}
                    />
                    <circle
                      cx={m.x}
                      cy={m.y}
                      r={isSelected ? 9 : 6.5}
                      fill={m.accent}
                      stroke="#292929"
                      strokeWidth="2"
                    />
                    <text x={m.x + 13} y={m.y + 4} className="nc-node-label">
                      {m.city.toUpperCase()}
                    </text>
                  </motion.g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* SCENE 04 — THE ACADEMIC DIRECTION */}
        <div className="nc-direction-grid">
          <div className="nc-direction-sticky">
            <span className="nc-mini-label">08.2 · SCENE 04 / ACADEMIC DIRECTION</span>
            <h3 className="nc-direction-heading">RESEARCH &amp; ENGINEERING INTERESTS</h3>
            <p className="nc-direction-tagline">
              Particular visual and academic focus on Scientific Machine Learning and
              Physics-Informed Neural Networks.
            </p>
          </div>

          <div className="nc-direction-list">
            {ACADEMIC_DIRECTIONS.map((item, idx) => {
              const isOpen = activeDir === item.num;
              return (
                <motion.button
                  key={item.num}
                  type="button"
                  className={`nc-dir-row ${isOpen ? 'is-open' : ''} ${item.featured ? 'is-featured' : ''}`}
                  onClick={() => setActiveDir(item.num)}
                  onMouseEnter={() => setActiveDir(item.num)}
                  initial={reduced ? false : { opacity: 0, x: 20 }}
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

        {/* SCENE 05 — CLOSING EXPERIENCE */}
        <motion.footer
          className="nc-closing-band"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="nc-closing-top">
            <span className="nc-closing-tag">SCENE 05 — THE NEXT CHAPTER</span>
            <a href="#contact" className="nc-closing-next-link">
              <span>CONNECT ON THIS JOURNEY</span>
              <ArrowDown size={14} />
            </a>
          </div>
          <blockquote className="nc-closing-quote">
            THE NEXT CHAPTER IS WAITING.
          </blockquote>
          <p className="nc-closing-sub">
            Building towards an international academic journey in Artificial Intelligence. Germany
            is the destination. The possibilities are still unfolding.
          </p>
        </motion.footer>
      </div>
    </section>
  );
};
