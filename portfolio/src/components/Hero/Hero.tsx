import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import portraitImg from '../../assets/portrait.jpg';
import { GeometricCanvas } from '../GeometricCanvas/GeometricCanvas';
import { CrosshairMark } from '../Common/BrutalistMarks';
import './Hero.css';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="hero bg-halftone">
      <div className="container hero-grid">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-meta-strip">
            <span className="hero-tag-cobalt">AI/ML ENGINEER</span>
            <span className="hero-tag-outline">UNDERGRADUATE RESEARCHER</span>
            <span className="hero-tag-mint">SCIML ENTHUSIAST</span>
          </div>

          <h1 className="hero-name-display" aria-label={PERSONAL_INFO.name}>
            <span className="hero-name-prefix">D.</span>
            <span className="hero-name-main">DEVANANDU</span>
          </h1>

          <p className="hero-positioning">
            Turning mathematical ideas into intelligent systems.
          </p>

          <p className="hero-subheadline">{PERSONAL_INFO.subheadline}</p>

          <div className="hero-actions">
            <a href="#projects" className="hero-cta">
              <span>EXPLORE WORK</span>
              <ArrowDownRight size={18} />
            </a>
            <a href="#research" className="hero-secondary-link">
              RESEARCH LAB →
            </a>
          </div>
        </motion.div>

        <div className="hero-visual">
          <GeometricCanvas />

          <div className="hero-portrait-stack">
            <div className="hero-portrait-offset-yellow" aria-hidden="true" />
            <div className="hero-portrait-offset-cobalt" aria-hidden="true" />

            <motion.div
              className="hero-portrait-card"
              layoutId="hero-portrait"
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src={portraitImg} alt="D. Devanandu" className="hero-portrait-img" />
              <div className="hero-portrait-caption">
                <span>FIG. 01</span>
                <span>CHENNAI · 2026</span>
              </div>
            </motion.div>

            <CrosshairMark className="hero-crosshair-tl" />
            <CrosshairMark className="hero-crosshair-br" />
          </div>
        </div>
      </div>

      <div className="hero-ticker" aria-hidden="true">
        <span>PHYSICS-INFORMED NEURAL NETWORKS</span>
        <span>·</span>
        <span>NONLINEAR PDES</span>
        <span>·</span>
        <span>FEDERATED LEARNING</span>
        <span>·</span>
        <span>MULTI-AGENT RL</span>
        <span>·</span>
        <span>COMPUTATIONAL MATHEMATICS</span>
      </div>
    </section>
  );
};
