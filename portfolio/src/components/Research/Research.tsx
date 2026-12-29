import React from 'react';
import { motion } from 'framer-motion';
import { WaveVisualSvg } from '../Common/BrutalistMarks';
import './Research.css';

const RESEARCH_DOMAINS = [
  {
    code: 'PDE · 01',
    title: 'Physics-Informed Neural Networks',
    detail:
      'Embedding governing differential operators directly into neural loss landscapes for mesh-free scientific modeling.',
    accent: 'var(--cobalt)',
  },
  {
    code: 'NLSE · 02',
    title: 'Nonlinear Schrödinger Equations',
    detail:
      'Investigating soliton propagation, anticubic nonlinearity, and higher-order wave evolution in optical fiber systems.',
    accent: 'var(--tangerine)',
  },
  {
    code: 'SCIML · 03',
    title: 'Scientific Machine Learning',
    detail:
      'Quantitative analysis of activation functions, adaptive collocation, and hybrid numerical-neural solvers.',
    accent: 'var(--sunshine)',
  },
  {
    code: 'COMP · 04',
    title: 'Numerical Methods & Computational Math',
    detail:
      'Bridging classical finite-difference/spectral reference solvers with differentiable computational graphs.',
    accent: 'var(--mint)',
  },
];

export const Research: React.FC = () => {
  return (
    <section id="research" className="section research-section">
      <div className="container">
        <motion.div
          className="research-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <span className="section-label">02 · Research Laboratory</span>
            <h2 className="section-title">Scientific ML &amp; Nonlinear Dynamics</h2>
          </div>

          <div className="research-equation-box" aria-label="Nonlinear Schrödinger Equation">
            <span className="eq-label">GOVERNING OPERATOR · NLSE</span>
            <code className="eq-formula">i ∂ψ/∂z + ½ ∂²ψ/∂t² + γ|ψ|²ψ = 0</code>
          </div>
        </motion.div>

        <div className="research-wave-banner">
          <WaveVisualSvg />
        </div>

        <div className="research-grid">
          {RESEARCH_DOMAINS.map((domain, index) => (
            <motion.article
              key={domain.code}
              className="research-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="research-card-top">
                <span className="research-code">{domain.code}</span>
                <span className="research-orb" style={{ backgroundColor: domain.accent }} />
              </div>
              <h3 className="research-card-title">{domain.title}</h3>
              <p className="research-card-detail">{domain.detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
