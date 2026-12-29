import React from 'react';

export interface ResearchInterestItem {
  id: string;
  label: string;
  code: string;
  accent: string;
  summary: string;
  visualType: 'pinn' | 'wave' | 'mesh' | 'network' | 'agent' | 'rl';
}

export const ABOUT_INTERESTS: ResearchInterestItem[] = [
  {
    id: 'pinns',
    label: 'PINNs',
    code: '01 · PDE RESIDUAL',
    accent: '#244BFF',
    summary:
      'Embedding differential operators and boundary conditions directly into neural network loss functions for mesh-free scientific modeling.',
    visualType: 'pinn',
  },
  {
    id: 'sciml',
    label: 'Scientific Machine Learning',
    code: '02 · HYBRID SOLVERS',
    accent: '#FF593D',
    summary:
      'Combining differentiable programming with physical conservation laws to accelerate and stabilize scientific simulations.',
    visualType: 'wave',
  },
  {
    id: 'npde',
    label: 'Nonlinear PDEs',
    code: '03 · DYNAMICAL SYSTEMS',
    accent: '#E8F044',
    summary:
      'Studying solitary waves, dispersion, and nonlinear evolution equations across complex spatiotemporal domains.',
    visualType: 'wave',
  },
  {
    id: 'numerical',
    label: 'Numerical Analysis',
    code: '04 · DISCRETIZATION',
    accent: '#244BFF',
    summary:
      'Comparing neural approximations against high-accuracy finite-difference and spectral reference schemes.',
    visualType: 'mesh',
  },
  {
    id: 'nlse',
    label: 'Nonlinear Schrödinger Equations',
    code: '05 · OPTICAL FIBERS',
    accent: '#FF593D',
    summary:
      'Analyzing anticubic and higher-order NLSE wave propagation and activation dynamics in optical systems.',
    visualType: 'wave',
  },
  {
    id: 'compmath',
    label: 'Computational Mathematics',
    code: '06 · SYMBOLIC + NUMERIC',
    accent: '#292929',
    summary:
      'Translating analytical equations and symbolic derivations into verifiable, reproducible computational pipelines.',
    visualType: 'mesh',
  },
  {
    id: 'rl',
    label: 'Reinforcement Learning',
    code: '07 · POLICY CONTROL',
    accent: '#244BFF',
    summary:
      'Designing multi-agent decision policies for dynamic environments such as intelligent traffic networks and robotics.',
    visualType: 'rl',
  },
  {
    id: 'fl',
    label: 'Federated Learning',
    code: '08 · PRIVACY-PRESERVING',
    accent: '#FF593D',
    summary:
      'Decentralized model training across institutions using personalized normalization (FedBN), prototypes, and differential privacy.',
    visualType: 'network',
  },
  {
    id: 'agentic',
    label: 'Agentic AI',
    code: '09 · STATEFUL WORKFLOWS',
    accent: '#E8F044',
    summary:
      'Orchestrating tool-using, self-correcting multi-agent systems for structured scientific and enterprise workflows.',
    visualType: 'agent',
  },
];

export const AboutInterestVisual: React.FC<{ type: ResearchInterestItem['visualType'] }> = ({
  type,
}) => {
  switch (type) {
    case 'wave':
      return (
        <svg viewBox="0 0 220 72" fill="none" className="interest-svg" aria-hidden="true">
          <line x1="8" y1="36" x2="212" y2="36" stroke="#292929" strokeOpacity="0.25" strokeDasharray="3 3" />
          <path d="M 10 36 Q 38 6, 65 36 T 120 36 T 175 36 T 210 36" stroke="#244BFF" strokeWidth="2.2" />
          <path d="M 10 36 Q 48 62, 85 36 T 160 36 T 210 36" stroke="#FF593D" strokeWidth="1.6" strokeDasharray="4 3" />
          <circle cx="65" cy="36" r="3.5" fill="#E8F044" stroke="#292929" strokeWidth="1.2" />
        </svg>
      );
    case 'mesh':
      return (
        <svg viewBox="0 0 220 72" fill="none" className="interest-svg" aria-hidden="true">
          {[18, 36, 54].map((y) => (
            <line key={y} x1="16" y1={y} x2="204" y2={y} stroke="#292929" strokeOpacity="0.25" />
          ))}
          {[32, 70, 108, 146, 184].map((x) => (
            <line key={x} x1={x} y1="10" x2={x} y2="62" stroke="#292929" strokeOpacity="0.25" />
          ))}
          <circle cx="70" cy="36" r="4" fill="#244BFF" stroke="#292929" strokeWidth="1.2" />
          <circle cx="108" cy="18" r="4" fill="#E8F044" stroke="#292929" strokeWidth="1.2" />
          <circle cx="146" cy="54" r="4" fill="#FF593D" stroke="#292929" strokeWidth="1.2" />
        </svg>
      );
    case 'network':
      return (
        <svg viewBox="0 0 220 72" fill="none" className="interest-svg" aria-hidden="true">
          <circle cx="110" cy="36" r="24" stroke="#292929" strokeDasharray="4 3" strokeWidth="1.2" />
          <line x1="56" y1="20" x2="110" y2="36" stroke="#292929" strokeWidth="1.3" />
          <line x1="56" y1="52" x2="110" y2="36" stroke="#292929" strokeWidth="1.3" />
          <line x1="164" y1="20" x2="110" y2="36" stroke="#292929" strokeWidth="1.3" />
          <line x1="164" y1="52" x2="110" y2="36" stroke="#292929" strokeWidth="1.3" />
          <circle cx="110" cy="36" r="7" fill="#244BFF" stroke="#292929" strokeWidth="1.4" />
          <circle cx="56" cy="20" r="5" fill="#E8F044" stroke="#292929" strokeWidth="1.2" />
          <circle cx="56" cy="52" r="5" fill="#F2B5C4" stroke="#292929" strokeWidth="1.2" />
          <circle cx="164" cy="20" r="5" fill="#FF593D" stroke="#292929" strokeWidth="1.2" />
          <circle cx="164" cy="52" r="5" fill="#E8F044" stroke="#292929" strokeWidth="1.2" />
        </svg>
      );
    case 'agent':
    case 'rl':
      return (
        <svg viewBox="0 0 220 72" fill="none" className="interest-svg" aria-hidden="true">
          <rect x="22" y="22" width="38" height="28" fill="#F4F0E6" stroke="#292929" strokeWidth="1.5" />
          <rect x="91" y="14" width="38" height="44" fill="#E8F044" stroke="#292929" strokeWidth="1.5" />
          <rect x="160" y="22" width="38" height="28" fill="#244BFF" stroke="#292929" strokeWidth="1.5" />
          <line x1="60" y1="36" x2="91" y2="36" stroke="#292929" strokeWidth="1.6" />
          <line x1="129" y1="36" x2="160" y2="36" stroke="#292929" strokeWidth="1.6" />
        </svg>
      );
    case 'pinn':
    default:
      return (
        <svg viewBox="0 0 220 72" fill="none" className="interest-svg" aria-hidden="true">
          <line x1="42" y1="18" x2="110" y2="36" stroke="#292929" strokeWidth="1.3" />
          <line x1="42" y1="54" x2="110" y2="36" stroke="#292929" strokeWidth="1.3" />
          <line x1="110" y1="36" x2="178" y2="36" stroke="#244BFF" strokeWidth="2" />
          <circle cx="42" cy="18" r="6" fill="#E8F044" stroke="#292929" strokeWidth="1.4" />
          <circle cx="42" cy="54" r="6" fill="#FF593D" stroke="#292929" strokeWidth="1.4" />
          <circle cx="110" cy="36" r="8" fill="#244BFF" stroke="#292929" strokeWidth="1.4" />
          <rect x="170" y="26" width="20" height="20" fill="#F4F0E6" stroke="#292929" strokeWidth="1.4" />
        </svg>
      );
  }
};
