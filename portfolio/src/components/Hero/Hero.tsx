import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import portraitImg from '../../assets/portrait.jpg';
import { GeometricCanvas } from '../GeometricCanvas/GeometricCanvas';
import './Hero.css';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="hero">
      <div className="container hero-grid">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-pill">B.E. CSE (AI &amp; ML)</span>
            <span className="hero-eyebrow-text">{PERSONAL_INFO.name}</span>
          </div>

          <h1 className="hero-headline">
            <span className="hero-headline-serif">Exploring</span> the intersection of intelligence,
            mathematics and computation.
          </h1>

          <p className="hero-subheadline">{PERSONAL_INFO.subheadline}</p>

          <div className="hero-actions">
            <a href="#projects" className="hero-cta">
              <span>Explore Selected Work</span>
              <ArrowDownRight size={18} />
            </a>
            <a href="#research" className="hero-secondary-link">
              Research &amp; Publications
            </a>
          </div>
        </motion.div>

        <div className="hero-visual">
          <GeometricCanvas />
          <motion.div
            className="hero-portrait-card"
            layoutId="hero-portrait"
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src={portraitImg}
              alt="D. Devanandu"
              className="hero-portrait-img"
            />
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        className="hero-scroll-indicator"
        aria-label="Scroll to About section"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="scroll-line" />
        <span className="scroll-label">SCROLL</span>
      </motion.a>
    </section>
  );
};
