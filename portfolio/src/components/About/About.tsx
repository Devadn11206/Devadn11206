import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { CrosshairMark } from '../Common/BrutalistMarks';
import { AboutBotanicals } from './AboutBotanicals';
import { ABOUT_INTERESTS, AboutInterestVisual } from './AboutInterestVisual';
import './About.css';

const HEADLINE_WORDS = [
  { text: 'WHERE', accent: 'default' },
  { text: 'MATHEMATICAL', accent: 'cobalt' },
  { text: 'RIGOR', accent: 'cobalt' },
  { text: 'MEETS', accent: 'default' },
  { text: 'MODERN', accent: 'default' },
  { text: 'MACHINE', accent: 'yellow' },
  { text: 'INTELLIGENCE.', accent: 'orange' },
] as const;

export const About: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(ABOUT_INTERESTS[0].id);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const reduced = useReducedMotion();

  const activeInterest =
    ABOUT_INTERESTS.find((item) => item.id === selectedId) || ABOUT_INTERESTS[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMouse({ x: nx, y: ny });
  };

  return (
    <section
      id="about"
      className="section about-section"
      onMouseMove={handleMouseMove}
    >
      <AboutBotanicals mouse={mouse} />

      <div className="container about-container">
        {/* Top Metadata & Experimental Split-Text Headline */}
        <div className="about-header-block">
          <div className="about-top-meta">
            <span className="section-label">01 · About</span>
            <span className="about-index-code">§ 01.A — IDENTITY &amp; RESEARCH</span>
          </div>

          <motion.h2
            className="about-headline"
            aria-label="Where mathematical rigor meets modern machine intelligence."
            initial={reduced ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {HEADLINE_WORDS.map((word, idx) => (
              <span key={word.text} className="about-word-mask">
                <motion.span
                  className={`about-word about-word--${word.accent}`}
                  variants={{
                    hidden: { y: '108%' },
                    visible: { y: '0%' },
                  }}
                  transition={{
                    duration: 0.72,
                    delay: idx * 0.055,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={
                    reduced
                      ? undefined
                      : {
                          x: mouse.x * ((idx % 3) - 1) * 4,
                        }
                  }
                >
                  {word.text}
                </motion.span>
              </span>
            ))}
          </motion.h2>
        </div>

        {/* Asymmetrical Two-Column Composition */}
        <div className="about-grid">
          {/* Left Column: Editorial Narrative */}
          <motion.div
            className="about-narrative"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="about-narrative-rule">
              <CrosshairMark />
              <span className="about-rule-line" />
              <span className="about-rule-tag">CHENNAI · B.E. CSE (AI &amp; ML)</span>
            </div>

            <p className="about-lead">
              I am <mark className="about-mark-yellow">{PERSONAL_INFO.name}</mark>, an
              undergraduate AI/ML researcher and engineer pursuing{' '}
              <span className="about-underline-cobalt">{PERSONAL_INFO.degree}</span> at{' '}
              <strong>{PERSONAL_INFO.institution}</strong>.
            </p>

            <p className="about-body">
              My work bridges{' '}
              <span className="about-highlight-text">scientific computing and deep learning</span>
              —designing Physics-Informed Neural Networks to solve nonlinear partial differential
              equations, building privacy-preserving federated learning frameworks, and engineering
              multi-agent AI systems grounded in mathematical structure.
            </p>

            <div className="about-editorial-footnote">
              <span>FOCUS</span>
              <span>PINNs · NONLINEAR PDEs · FEDERATED &amp; AGENTIC AI</span>
            </div>
          </motion.div>

          {/* Right Column: Interactive Mint-Green Research Interests Panel */}
          <motion.div
            className="about-interests"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="about-interests-header">
              <h3 className="about-interests-title">Research Interests</h3>
              <span className="about-interests-hint">SELECT TO INSPECT</span>
            </div>

            <div className="about-interests-list" role="tablist" aria-label="Research Interests">
              {ABOUT_INTERESTS.map((interest) => {
                const isActive = interest.id === activeInterest.id;
                return (
                  <motion.button
                    key={interest.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`interest-tag ${isActive ? 'interest-tag--active' : ''}`}
                    onClick={() => setSelectedId(interest.id)}
                    whileHover={reduced ? undefined : { y: -2 }}
                    whileTap={reduced ? undefined : { scale: 0.97 }}
                  >
                    <span
                      className="interest-dot"
                      style={{ backgroundColor: interest.accent }}
                    />
                    <span>{interest.label}</span>
                  </motion.button>
                );
              })}
            </div>

            {/* Dynamic Scientific Preview Drawer */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeInterest.id}
                className="about-interest-inspector"
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="inspector-meta">
                  <span className="inspector-code">{activeInterest.code}</span>
                  <span className="inspector-name">{activeInterest.label}</span>
                </div>
                <p className="inspector-summary">{activeInterest.summary}</p>
                <div className="inspector-visual-box">
                  <AboutInterestVisual type={activeInterest.visualType} />
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
