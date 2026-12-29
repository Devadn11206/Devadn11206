export interface Publication {
  id: string;
  title: string;
  journal: string;
  year: string;
  status: 'Published' | 'Accepted';
  doi: string;
  researchArea: string;
  accent: string;
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  capabilities: string[];
  repoUrl: string;
  accent: string;
  shape: 'circle' | 'arch' | 'grid' | 'orbit';
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  focus: string;
  accent: string;
}

export interface SkillGroup {
  category: string;
  accent: string;
  items: string[];
}

export const PERSONAL_INFO = {
  name: 'D. Devanandu',
  wordmark: 'DEVANANDU',
  role: 'AI/ML Engineer & Undergraduate Researcher',
  institution: 'Chennai Institute of Technology',
  degree: 'B.E. Computer Science and Engineering (AI & ML)',
  email: 'ddevanandu003@gmail.com',
  github: 'https://github.com/Devadn11206',
  linkedin: 'https://www.linkedin.com/in/ddevanandu003/',
  googleScholar: 'https://scholar.google.com/citations?user=j57ChuwAAAAJ&hl=en&authuser=2',
  orcid: 'https://orcid.org/0009-0004-2392-1870',
  headline: 'Exploring the intersection of intelligence, mathematics and computation.',
  subheadline:
    'I build intelligent systems, explore scientific machine learning, and investigate computational approaches to complex mathematical problems.',
};

export const PUBLICATIONS: Publication[] = [
  {
    id: 'pub-csf-2026',
    title:
      'Analysis of nonlinear Schrödinger equations with anticubic nonlinearity in optical fiber systems via physics informed neural network (PINN).',
    journal: 'Chaos, Solitons & Fractals — Elsevier',
    year: '2026',
    status: 'Published',
    doi: 'https://doi.org/10.1016/j.chaos.2026.119133',
    researchArea: 'Physics-Informed Neural Networks · Nonlinear Optical Systems',
    accent: '#3158D9',
  },
  {
    id: 'pub-mplb-2026',
    title:
      'Physics-Informed Neural Networks for Higher-Order Nonlinear Schrödinger Equations: Quantitative Analysis of Activation Functions and Wave Evolution.',
    journal: 'Modern Physics Letters B — World Scientific',
    year: '2026',
    status: 'Accepted',
    doi: 'https://doi.org/10.1142/S021798492650291X',
    researchArea: 'Scientific Machine Learning · Wave Evolution & Activation Dynamics',
    accent: '#B72A60',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'sciagent',
    name: 'SciAgent',
    tagline: 'Scientific Machine Learning Platform',
    description:
      'An integrated scientific machine learning platform combining Physics-Informed Neural Networks, differential equation solving, numerical reference solvers, and adaptive training workflows.',
    stack: ['Python', 'PyTorch', 'DeepXDE', 'SymPy', 'FastAPI', 'React', 'LangGraph'],
    capabilities: [
      'Physics-Informed Neural Networks',
      'Differential equation solving',
      'Numerical reference solvers',
      'Adaptive training & scientific AI workflows',
    ],
    repoUrl: 'https://github.com/Devadn11206',
    accent: '#3158D9',
    shape: 'orbit',
  },
  {
    id: 'fedmedvision',
    name: 'FedMedVision',
    tagline: 'Privacy-Preserving Federated Medical AI',
    description:
      'A federated learning framework for medical image classification engineered with privacy guarantees, Byzantine resilience, and clinical explainability.',
    stack: ['Python', 'PyTorch', 'Flower', 'FedBN', 'FedProto', 'Opacus DP'],
    capabilities: [
      'FedBN and FedProto personalization',
      'Differential privacy & poisoning defence',
      'Model explainability',
      'Secure audit mechanisms',
    ],
    repoUrl: 'https://github.com/Devadn11206',
    accent: '#83E6C1',
    shape: 'circle',
  },
  {
    id: 'ragx',
    name: 'RAGX',
    tagline: 'Multi-Tenant Hybrid Retrieval Engine',
    description:
      'An advanced multi-tenant Retrieval-Augmented Generation system built for high-precision enterprise knowledge retrieval and strict tenant isolation.',
    stack: ['Python', 'Hybrid Search', 'RRF', 'Cross-Encoder', 'MMR', 'LLMs'],
    capabilities: [
      'Vector and lexical hybrid retrieval',
      'Reciprocal Rank Fusion (RRF)',
      'Cross-encoder reranking & MMR',
      'Strict multi-tenant isolation',
    ],
    repoUrl: 'https://github.com/Devadn11206',
    accent: '#FF895A',
    shape: 'grid',
  },
  {
    id: 'warehouse-nav',
    name: 'Autonomous Warehouse Robot Navigation',
    tagline: 'Multi-Agent Pathfinding & Control',
    description:
      'A hybrid planning and reinforcement learning navigation system for multi-agent warehouse robotics in dynamic environments.',
    stack: ['Python', 'PyTorch', 'A*', 'Double DQN', 'Multi-Agent RL'],
    capabilities: [
      'A* & Double DQN hybrid navigation',
      'Multi-agent coordination',
      'Dynamic obstacle handling',
      'Space-time reservation planning',
    ],
    repoUrl: 'https://github.com/Devadn11206',
    accent: '#F6C94B',
    shape: 'arch',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-cns',
    organization: 'Centre for Nonlinear Systems — Chennai Institute of Technology',
    role: 'Undergraduate Researcher',
    period: '2025 – Present',
    focus:
      'Investigating Physics-Informed Neural Networks for nonlinear partial differential equations and nonlinear optical fiber systems.',
    accent: '#3158D9',
  },
  {
    id: 'exp-iiit',
    organization: 'IIIT Sri City',
    role: 'Research Intern',
    period: 'Apr 2026 – Present',
    focus:
      'Intelligent traffic management, physics-informed learning, and multi-agent reinforcement learning.',
    accent: '#B72A60',
  },
  {
    id: 'exp-quapt',
    organization: 'Quapt Technologies',
    role: 'AI/ML Intern',
    period: 'Oct 2026 – Present',
    focus:
      'OCR, LLM-based document extraction, and structured data validation.',
    accent: '#FF895A',
  },
  {
    id: 'exp-edunet',
    organization: 'Edunet Foundation — Shell Foundation',
    role: 'AI/ML Intern',
    period: '2025',
    focus:
      'Applied machine learning and sustainability-focused AI modeling.',
    accent: '#83E6C1',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Scientific Computing',
    accent: '#3158D9',
    items: ['Python', 'NumPy', 'SciPy', 'SymPy', 'Numerical Methods'],
  },
  {
    category: 'AI & Machine Learning',
    accent: '#B72A60',
    items: ['PyTorch', 'Deep Learning', 'Machine Learning', 'PINNs', 'DeepXDE'],
  },
  {
    category: 'Advanced AI',
    accent: '#FF895A',
    items: ['LLMs', 'RAG', 'Agentic AI', 'Reinforcement Learning', 'Federated Learning'],
  },
  {
    category: 'Engineering',
    accent: '#83E6C1',
    items: ['FastAPI', 'React', 'Git', 'Docker', 'APIs'],
  },
  {
    category: 'Infrastructure',
    accent: '#F6C94B',
    items: ['MLOps', 'Cloud Computing', 'Model Evaluation', 'Deployment'],
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Q1 & Peer-Reviewed Publications',
    detail: 'Published in Chaos, Solitons & Fractals (Elsevier, 2026) and accepted in Modern Physics Letters B (World Scientific, 2026).',
    accent: '#3158D9',
  },
  {
    title: "CSI Origin'26 Hackathon Finalist",
    detail: 'Recognized among top finalist teams for applied AI engineering.',
    accent: '#FF895A',
  },
  {
    title: 'India AI Impact Buildathon 2026',
    detail: 'Finalist in the national AI Impact Buildathon (GUVI × HCL).',
    accent: '#B72A60',
  },
  {
    title: 'Verified Certifications',
    detail: 'AWS Cloud Practitioner (Simplilearn) · Introduction to Modern AI (Cisco) · Data Analytics with Python (NPTEL) · Data Science (Infosys Springboard) · Web Development (IBM).',
    accent: '#83E6C1',
  },
];
