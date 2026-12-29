import mlLogo from './assets/ml-logo.png';
import dlLogo from './assets/dl-logo.png';
import pinnLogo from './assets/pinn-logo.png';

export type DomainId =
  | 'scientific'
  | 'aiml'
  | 'advanced'
  | 'engineering'
  | 'infra';

export interface TechItem {
  id: string;
  name: string;
  tier: 'featured' | 'secondary';
  localSrc?: string;
  iconSlug?: string;
  iconColor?: string;
  conceptSymbol?: 'pde' | 'ml' | 'dl' | 'pinn' | 'deepxde' | 'llm' | 'rag' | 'agent' | 'rl' | 'fl' | 'api' | 'mlops' | 'cloud' | 'eval' | 'deploy';
  context: string;
}

export interface TechDomain {
  num: string;
  id: DomainId;
  title: string;
  accent: string;
  textOnAccent: string;
  description: string;
  motif: string;
  items: TechItem[];
}

export const TECH_DOMAINS: TechDomain[] = [
  {
    num: '01',
    id: 'scientific',
    title: 'SCIENTIFIC COMPUTING',
    accent: '#244BFF',
    textOnAccent: '#FFFFFF',
    description:
      'Mathematical foundations, symbolic operator manipulation, and numerical reference solvers for differential equations.',
    motif: 'MATHEMATICAL CURVES · NUMERICAL GRIDS',
    items: [
      {
        id: 'python',
        name: 'Python',
        tier: 'featured',
        iconSlug: 'python',
        iconColor: '3776AB',
        context: 'Core language across scientific computing, PINN training, RL simulations, and FastAPI backends.',
      },
      {
        id: 'numpy',
        name: 'NumPy',
        tier: 'featured',
        iconSlug: 'numpy',
        iconColor: '013243',
        context: 'Vectorized array operations, numerical grids, and tensor preprocessing.',
      },
      {
        id: 'scipy',
        name: 'SciPy',
        tier: 'secondary',
        iconSlug: 'scipy',
        iconColor: '8CAAE6',
        context: 'Numerical integration, optimization, and reference PDE/ODE validation.',
      },
      {
        id: 'sympy',
        name: 'SymPy',
        tier: 'secondary',
        iconSlug: 'sympy',
        iconColor: '3B5526',
        context: 'Symbolic differentiation and PDE operator parsing inside SciAgent.',
      },
      {
        id: 'numerical-methods',
        name: 'Numerical Methods',
        tier: 'secondary',
        conceptSymbol: 'pde',
        context: 'Finite-difference and discretization schemes for benchmarking neural PDE solvers.',
      },
    ],
  },
  {
    num: '02',
    id: 'aiml',
    title: 'AI & MACHINE LEARNING',
    accent: '#B72A60',
    textOnAccent: '#FFFFFF',
    description:
      'Neural architectures, physics-informed loss landscapes, and deep representation learning.',
    motif: 'NEURAL CONNECTIONS · MODEL ARCHITECTURES',
    items: [
      {
        id: 'ml',
        name: 'Machine Learning',
        tier: 'featured',
        localSrc: mlLogo,
        conceptSymbol: 'ml',
        context: 'Supervised and statistical modeling pipelines applied to sustainability and scientific datasets.',
      },
      {
        id: 'dl',
        name: 'Deep Learning',
        tier: 'featured',
        localSrc: dlLogo,
        conceptSymbol: 'dl',
        context: 'Multi-layer neural networks, graph attention (GATv2), and sequence models (GRU).',
      },
      {
        id: 'pytorch',
        name: 'PyTorch',
        tier: 'featured',
        iconSlug: 'pytorch',
        iconColor: 'EE4C2C',
        context: 'Primary deep learning framework for PINNs, Double DQN, FedMedVision, and RailPulse AI.',
      },
      {
        id: 'pinns',
        name: 'PINNs',
        tier: 'featured',
        localSrc: pinnLogo,
        conceptSymbol: 'pinn',
        context: 'Physics-Informed Neural Networks for nonlinear Schrödinger equations and traffic dynamics.',
      },
      {
        id: 'deepxde',
        name: 'DeepXDE',
        tier: 'secondary',
        conceptSymbol: 'deepxde',
        context: 'Scientific ML library integrated into SciAgent for PDE residual and boundary modeling.',
      },
    ],
  },
  {
    num: '03',
    id: 'advanced',
    title: 'ADVANCED AI',
    accent: '#FF593D',
    textOnAccent: '#292929',
    description:
      'Multi-agent reasoning, hybrid retrieval, reinforcement learning, and privacy-preserving federation.',
    motif: 'KNOWLEDGE GRAPHS · AGENT WORKFLOWS',
    items: [
      {
        id: 'llms',
        name: 'LLMs',
        tier: 'secondary',
        conceptSymbol: 'llm',
        context: 'Structured document extraction, Pydantic schema validation, and grounded generation.',
      },
      {
        id: 'rag',
        name: 'RAG',
        tier: 'secondary',
        conceptSymbol: 'rag',
        context: 'Multi-tenant hybrid vector, lexical, and graph retrieval with RRF and cross-encoder reranking (RAGX).',
      },
      {
        id: 'agentic-ai',
        name: 'Agentic AI',
        tier: 'secondary',
        conceptSymbol: 'agent',
        context: 'Stateful LangGraph multi-agent discovery workflows in SciAgent.',
      },
      {
        id: 'rl',
        name: 'Reinforcement Learning',
        tier: 'secondary',
        conceptSymbol: 'rl',
        context: 'DQN, DDQN, PPO, IDQN, PressLight, and CoLight for warehouse AMRs and SUMO traffic control.',
      },
      {
        id: 'fl',
        name: 'Federated Learning',
        tier: 'secondary',
        conceptSymbol: 'fl',
        context: 'Decentralized training with FedBN, FedProto, and Differential Privacy in FedMedVision.',
      },
    ],
  },
  {
    num: '04',
    id: 'engineering',
    title: 'ENGINEERING',
    accent: '#A7E8CE',
    textOnAccent: '#292929',
    description:
      'Full-stack interfaces, asynchronous service APIs, containerization, and reproducible version control.',
    motif: 'SYSTEM MODULES · API PATHWAYS',
    items: [
      {
        id: 'fastapi',
        name: 'FastAPI',
        tier: 'featured',
        iconSlug: 'fastapi',
        iconColor: '009688',
        context: 'High-performance Python API backends powering SciAgent and RailPulse AI.',
      },
      {
        id: 'react',
        name: 'React',
        tier: 'featured',
        iconSlug: 'react',
        iconColor: '244BFF',
        context: 'Interactive scientific and digital-twin frontend interfaces.',
      },
      {
        id: 'git',
        name: 'Git',
        tier: 'secondary',
        iconSlug: 'git',
        iconColor: 'F05032',
        context: 'Source control and collaborative engineering across all repositories.',
      },
      {
        id: 'docker',
        name: 'Docker',
        tier: 'featured',
        iconSlug: 'docker',
        iconColor: '2496ED',
        context: 'Containerized deployment environments for ML services and RailPulse AI.',
      },
      {
        id: 'apis',
        name: 'APIs',
        tier: 'secondary',
        conceptSymbol: 'api',
        context: 'RESTful service contracts connecting ML inference engines with web clients.',
      },
    ],
  },
  {
    num: '05',
    id: 'infra',
    title: 'INFRASTRUCTURE & MLOPS',
    accent: '#E8F044',
    textOnAccent: '#292929',
    description:
      'Experiment tracking, hyperparameter optimization, model evaluation, and deployment workflows.',
    motif: 'PIPELINE LIFECYCLE · EVALUATION CURVES',
    items: [
      {
        id: 'mlops',
        name: 'MLOps',
        tier: 'secondary',
        conceptSymbol: 'mlops',
        context: 'Experiment tracking and reproducibility with MLflow, Optuna, TensorBoard, and DVC.',
      },
      {
        id: 'cloud',
        name: 'Cloud Computing',
        tier: 'secondary',
        conceptSymbol: 'cloud',
        context: 'Cloud fundamentals and scalable compute workflows (AWS Cloud Practitioner certified).',
      },
      {
        id: 'eval',
        name: 'Model Evaluation',
        tier: 'secondary',
        conceptSymbol: 'eval',
        context: 'Seed-locked benchmarking, ablation studies, and quantitative residual diagnostics.',
      },
      {
        id: 'deployment',
        name: 'Deployment',
        tier: 'secondary',
        conceptSymbol: 'deploy',
        context: 'Packaging models and web applications into reproducible production-ready services.',
      },
    ],
  },
];
