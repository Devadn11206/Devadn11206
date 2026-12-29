import React from 'react';

export interface ResearchInterestItem {
  id: string;
  label: string;
  code: string;
  accent: string;
  summary: string;
  visualType: 'pinn' | 'wave' | 'ml' | 'dl' | 'cv' | 'nlp' | 'llm' | 'rl';
}

export const ABOUT_INTERESTS: ResearchInterestItem[] = [
  {
    id: 'pinns',
    label: 'PINNs',
    code: '01 · PDE RESIDUAL',
    accent: '#244BFF',
    summary:
      'Embedding differential operators and boundary conditions directly into neural loss functions for mesh-free scientific modeling.',
    visualType: 'pinn',
  },
  {
    id: 'sciml',
    label: 'Scientific Machine Learning',
    code: '02 · HYBRID SOLVERS',
    accent: '#FF593D',
    summary:
      'Combining differentiable programming with physical conservation laws to model nonlinear PDEs and dynamical systems.',
    visualType: 'wave',
  },
  {
    id: 'ml',
    label: 'Machine Learning',
    code: '03 · STATISTICAL LEARNING',
    accent: '#E8F044',
    summary:
      'Designing interpretable, data-driven predictive models, feature representations, and validated evaluation pipelines.',
    visualType: 'ml',
  },
  {
    id: 'dl',
    label: 'Deep Learning',
    code: '04 · NEURAL ARCHITECTURES',
    accent: '#244BFF',
    summary:
      'Building multi-layer neural networks, graph neural architectures (GATv2), and representation learning systems in PyTorch.',
    visualType: 'dl',
  },
  {
    id: 'cv',
    label: 'Computer Vision',
    code: '05 · VISUAL PERCEPTION',
    accent: '#FF593D',
    summary:
      'Applying convolutional and federated vision models for medical imaging triage, OCR extraction, and explainable Grad-CAM++ diagnostics.',
    visualType: 'cv',
  },
  {
    id: 'nlp',
    label: 'NLP',
    code: '06 · LANGUAGE UNDERSTANDING',
    accent: '#292929',
    summary:
      'Developing lexical, semantic, and structured information extraction pipelines for complex technical and enterprise documents.',
    visualType: 'nlp',
  },
  {
    id: 'llm',
    label: 'LLMs',
    code: '07 · REASONING & RAG',
    accent: '#E8F044',
    summary:
      'Engineering multi-tenant Retrieval-Augmented Generation, cross-encoder reranking, and schema-validated LLM workflows.',
    visualType: 'llm',
  },
  {
    id: 'rl',
    label: 'Reinforcement Learning',
    code: '08 · POLICY CONTROL',
    accent: '#244BFF',
    summary:
      'Training single- and multi-agent RL policies (DQN, DDQN, PPO, CoLight) for autonomous robotics and adaptive traffic control.',
    visualType: 'rl',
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
    case 'ml':
      return (
        <svg viewBox="0 0 220 72" fill="none" className="interest-svg" aria-hidden="true">
          <line x1="20" y1="58" x2="200" y2="14" stroke="#244BFF" strokeWidth="2" />
          {[
            [36, 52],
            [68, 42],
            [100, 40],
            [132, 26],
            [168, 22],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="4.5" fill={i % 2 === 0 ? '#E8F044' : '#FF593D'} stroke="#292929" strokeWidth="1.2" />
          ))}
        </svg>
      );
    case 'dl':
      return (
        <svg viewBox="0 0 220 72" fill="none" className="interest-svg" aria-hidden="true">
          {[22, 50].map((y1) =>
            [16, 36, 56].map((y2) => (
              <line key={`${y1}-${y2}`} x1="50" y1={y1} x2="110" y2={y2} stroke="#292929" strokeOpacity="0.3" />
            ))
          )}
          {[16, 36, 56].map((y1) =>
            [22, 50].map((y2) => (
              <line key={`b-${y1}-${y2}`} x1="110" y1={y1} x2="170" y2={y2} stroke="#292929" strokeOpacity="0.3" />
            ))
          )}
          {[22, 50].map((y) => (
            <circle key={`l-${y}`} cx="50" cy={y} r="5.5" fill="#E8F044" stroke="#292929" strokeWidth="1.3" />
          ))}
          {[16, 36, 56].map((y) => (
            <circle key={`m-${y}`} cx="110" cy={y} r="5.5" fill="#244BFF" stroke="#292929" strokeWidth="1.3" />
          ))}
          {[22, 50].map((y) => (
            <circle key={`r-${y}`} cx="170" cy={y} r="5.5" fill="#FF593D" stroke="#292929" strokeWidth="1.3" />
          ))}
        </svg>
      );
    case 'cv':
      return (
        <svg viewBox="0 0 220 72" fill="none" className="interest-svg" aria-hidden="true">
          <rect x="44" y="12" width="48" height="48" fill="#E8F044" stroke="#292929" strokeWidth="1.4" />
          <rect x="54" y="22" width="22" height="22" fill="#FF593D" stroke="#292929" strokeWidth="1.2" />
          <line x1="92" y1="36" x2="130" y2="36" stroke="#292929" strokeWidth="1.6" />
          <rect x="130" y="18" width="42" height="36" fill="#244BFF" stroke="#292929" strokeWidth="1.4" />
        </svg>
      );
    case 'nlp':
    case 'llm':
      return (
        <svg viewBox="0 0 220 72" fill="none" className="interest-svg" aria-hidden="true">
          <rect x="18" y="22" width="42" height="28" fill="#F4F0E6" stroke="#292929" strokeWidth="1.4" />
          <rect x="89" y="14" width="42" height="44" fill="#E8F044" stroke="#292929" strokeWidth="1.4" />
          <rect x="160" y="22" width="42" height="28" fill="#244BFF" stroke="#292929" strokeWidth="1.4" />
          <line x1="60" y1="36" x2="89" y2="36" stroke="#292929" strokeWidth="1.5" />
          <line x1="131" y1="36" x2="160" y2="36" stroke="#292929" strokeWidth="1.5" />
        </svg>
      );
    case 'rl':
      return (
        <svg viewBox="0 0 220 72" fill="none" className="interest-svg" aria-hidden="true">
          <rect x="28" y="18" width="54" height="36" fill="#E8F044" stroke="#292929" strokeWidth="1.5" />
          <rect x="138" y="18" width="54" height="36" fill="#244BFF" stroke="#292929" strokeWidth="1.5" />
          <path d="M 82 28 L 138 28" stroke="#292929" strokeWidth="1.6" />
          <path d="M 138 44 L 82 44" stroke="#FF593D" strokeWidth="1.6" strokeDasharray="4 3" />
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
