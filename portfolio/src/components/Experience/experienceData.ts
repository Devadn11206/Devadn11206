import citLogo from './assets/cit-logo.png';
import iiitsLogo from './assets/iiits-logo.png';
import quaptLogo from './assets/quapt-logo.png';
import edunetLogo from './assets/edunet-logo.png';

export interface ExperienceEntry {
  num: string;
  id: string;
  organization: string;
  role: string;
  period: string;
  description: string;
  topics: string[];
  accent: string;
  logoSrc?: string;
  monogram: string;
  trackLabel: string;
}

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    num: '01',
    id: 'exp-cns',
    organization: 'Centre for Nonlinear Systems — Chennai Institute of Technology',
    role: 'Undergraduate Researcher',
    period: '2026 – Present',
    description:
      'Investigating Physics-Informed Neural Networks for nonlinear partial differential equations and nonlinear optical fibre systems.',
    topics: ['PINNs', 'Scientific ML', 'Nonlinear PDEs', 'Numerical Analysis'],
    accent: '#244BFF',
    logoSrc: citLogo,
    monogram: 'CNS',
    trackLabel: 'ACADEMIC RESEARCH',
  },
  {
    num: '02',
    id: 'exp-iiit',
    organization: 'IIIT Sri City',
    role: 'Research Intern',
    period: 'April 2026 – Present',
    description:
      'Working on intelligent traffic management, physics-informed learning, and multi-agent reinforcement learning.',
    topics: ['SUMO', 'Reinforcement Learning', 'PINNs', 'Traffic Simulation'],
    accent: '#FF593D',
    logoSrc: iiitsLogo,
    monogram: 'IIIT',
    trackLabel: 'RESEARCH INTERNSHIP',
  },
  {
    num: '03',
    id: 'exp-quapt',
    organization: 'Quapt Technologies',
    role: 'AI/ML Intern',
    period: 'October 2026 – Present',
    description:
      'Working on OCR-based document extraction, LLM-powered information extraction, and structured data validation.',
    topics: ['OCR', 'LLMs', 'Pydantic', 'Information Extraction'],
    accent: '#E8F044',
    logoSrc: quaptLogo,
    monogram: 'QT',
    trackLabel: 'INDUSTRY INTERNSHIP',
  },
  {
    num: '04',
    id: 'exp-edunet',
    organization: 'Edunet Foundation — Shell Foundation',
    role: 'AI/ML Intern',
    period: '2025',
    description: 'Applied machine learning and sustainability-focused AI modelling.',
    topics: ['Machine Learning', 'Applied AI', 'Sustainability'],
    accent: '#A7E8CE',
    logoSrc: edunetLogo,
    monogram: 'EF',
    trackLabel: 'APPLIED AI INTERNSHIP',
  },
];
