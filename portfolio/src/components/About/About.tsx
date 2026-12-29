import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../../data/portfolioData';
import './About.css';

const RESEARCH_INTERESTS = [
  'Physics-Informed Neural Networks',
  'Scientific Machine Learning',
  'Nonlinear Partial Differential Equations',
  'Numerical Analysis',
  'Nonlinear Schrödinger Equations',
  'Computational Mathematics',
  'Reinforcement Learning',
  'Federated Learning',
  'Agentic AI',
];

export const About: React.FC = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-label">01 · About</span>
          <h2 className="section-title">
            Where mathematical rigor meets modern machine intelligence.
          </h2>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-narrative"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="about-lead">
              I am <strong>{PERSONAL_INFO.name}</strong>, an undergraduate AI/ML researcher and
              engineer pursuing {PERSONAL_INFO.degree} at{' '}
              <strong>{PERSONAL_INFO.institution}</strong>.
            </p>
            <p className="about-body">
              My work bridges scientific computing and deep learning—designing Physics-Informed
              Neural Networks to solve nonlinear partial differential equations, building
              privacy-preserving federated learning frameworks, and engineering multi-agent AI
              systems grounded in mathematical structure.
            </p>
          </motion.div>

          <motion.div
            className="about-interests"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="about-interests-title">Research Interests</h3>
            <div className="about-interests-list">
              {RESEARCH_INTERESTS.map((interest, idx) => (
                <span key={interest} className="interest-tag">
                  <span
                    className="interest-dot"
                    style={{
                      backgroundColor:
                        idx % 4 === 0
                          ? 'var(--cobalt)'
                          : idx % 4 === 1
                            ? 'var(--tangerine)'
                            : idx % 4 === 2
                              ? 'var(--mint)'
                              : 'var(--raspberry)',
                    }}
                  />
                  {interest}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
