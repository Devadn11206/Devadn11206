export type ProjectId =
  | 'sciagent'
  | 'fedmedvision'
  | 'awi'
  | 'ragx'
  | 'railpulse'
  | 'traffic-rl';

export interface ProjectEntry {
  num: string;
  id: ProjectId;
  category: string;
  name: string;
  tagline: string;
  summary: string;
  problem: string;
  approach: string;
  features: string[];
  architectureNote: string;
  stack: string[];
  statusNote: string;
  repoUrl?: string;
  accent: string;
  layoutVariant:
    | 'feature'
    | 'asymmetric'
    | 'spatial'
    | 'editorial'
    | 'digital-twin'
    | 'simulation';
}

export const PROJECTS_EXHIBITION: ProjectEntry[] = [
  {
    num: '01',
    id: 'sciagent',
    category: 'SCIENTIFIC MACHINE LEARNING',
    name: 'SciAgent',
    tagline: 'Scientific Machine Learning & PINN Discovery Platform',
    summary:
      'A scientific machine learning platform combining Physics-Informed Neural Networks, numerical reference solvers, and agentic workflows.',
    problem:
      'Bridging symbolic PDE formulation, mesh-free neural training, and classical numerical validation often requires fragmented scripts and manual tuning.',
    approach:
      'Integrates SymPy symbolic operator parsing, DeepXDE/PyTorch PINN training, adaptive collocation workflows, and LangGraph orchestration behind a FastAPI + React interface.',
    features: [
      'Physics-Informed Neural Networks for differential equations',
      'Numerical reference solver benchmarking',
      'Adaptive training & scientific AI workflows',
      'Agentic orchestration with LangGraph',
    ],
    architectureNote:
      'Symbolic equation parsing feeds differentiable residual loss construction alongside numerical reference validation.',
    stack: ['Python', 'PyTorch', 'DeepXDE', 'SymPy', 'LangGraph', 'FastAPI', 'React'],
    statusNote: 'Research & engineering platform.',
    repoUrl: 'https://github.com/Devadn11206',
    accent: '#244BFF',
    layoutVariant: 'feature',
  },
  {
    num: '02',
    id: 'fedmedvision',
    category: 'FEDERATED MEDICAL AI',
    name: 'FedMedVision',
    tagline: 'Privacy-Preserving Federated Medical AI',
    summary:
      'A simulated six-hospital federated learning platform for chest X-ray triage, featuring privacy-aware training and model robustness mechanisms.',
    problem:
      'Multi-institution medical imaging models face strict data-sharing barriers, non-IID domain shifts across hospitals, and potential poisoning risks.',
    approach:
      'Coordinates decentralized training across six simulated hospital nodes using FedBN and FedProto personalization, Differential Privacy, poisoning defence, and Grad-CAM++ explainability.',
    features: [
      'Simulated 6-hospital federated training & central aggregation',
      'FedBN & FedProto personalization for heterogeneous clients',
      'Differential privacy & poisoning defence mechanisms',
      'Grad-CAM++ visual explainability & audit trails',
    ],
    architectureNote:
      'Each simulated hospital trains locally on private partitions and exchanges only privacy-bounded updates with the central aggregator.',
    stack: ['Federated Learning', 'PyTorch', 'FedBN', 'FedProto', 'Differential Privacy', 'Grad-CAM++'],
    statusNote: 'Simulated multi-institution research environment; not for clinical deployment.',
    repoUrl: 'https://github.com/Devadn11206',
    accent: '#A7E8CE',
    layoutVariant: 'asymmetric',
  },
  {
    num: '03',
    id: 'awi',
    category: 'MULTI-AMR ROBOTICS',
    name: 'AWI',
    tagline: 'Hybrid A* & Deep RL for Multi-AMR Navigation',
    summary:
      'An LLM-free, deterministic Autonomous Mobile Robot (AMR) navigation and fleet coordination framework achieving sub-millisecond (< 0.7 ms/step) closed-loop control under partial observability and dynamic warehouse traffic.',
    problem:
      'Warehouse AMRs operating under 7×7 Fog-of-War perception, patrolling workers, and narrow aisles must avoid collisions and deadlocks without slow cloud/LLM latency.',
    approach:
      'Combines global Space-Time 3D Reservation A* macro-planning for 4+ concurrent AMRs with a reactive Double DQN (LayerNorm, Potential-Based Reward Shaping) that overrides routing when dynamic hazards enter a 3-cell radius.',
    features: [
      'Predictive Hybrid Arbitration (A* macro + Double DQN <0.7 ms/step)',
      '7×7 Fog-of-War LiDAR, patrolling workers & 5% stochastic wheel slip',
      'Space-Time 3D Reservation A* for 4+ concurrent AMRs',
      'Evaluated across 2,000 seed-locked episodes (97%–100% success) with ΔQ diagnostics',
    ],
    architectureNote:
      'Space-Time 3D Reservation A* synchronizes 4 AMRs across aisles while DDQN extrapolates worker trajectories within a 3-cell hazard radius.',
    stack: ['Python', 'PyTorch', 'Gymnasium', 'A*', 'Double DQN', 'Pygame', 'Streamlit', 'pytest'],
    statusNote: 'Benchmarked across 2,000 seed-locked episodes (97%–100% success).',
    repoUrl: 'https://github.com/Devadn11206',
    accent: '#E8F044',
    layoutVariant: 'spatial',
  },
  {
    num: '04',
    id: 'ragx',
    category: 'INFORMATION RETRIEVAL',
    name: 'RAGX',
    tagline: 'Multi-Tenant Retrieval-Augmented Generation System',
    summary:
      'A multi-tenant retrieval system combining vector, lexical, and graph retrieval with reciprocal rank fusion, cross-encoder reranking, and strict tenant isolation.',
    problem:
      'Single-strategy vector search often misses exact technical terms, relational context, or strict tenant access boundaries in enterprise knowledge bases.',
    approach:
      'Fuses dense vector, sparse lexical, and graph retrieval via Reciprocal Rank Fusion (RRF), followed by cross-encoder reranking and Maximum Marginal Relevance (MMR).',
    features: [
      'Hybrid vector, lexical, and graph retrieval',
      'Reciprocal Rank Fusion (RRF)',
      'Cross-encoder reranking & MMR diversity',
      'Strict multi-tenant data isolation',
    ],
    architectureNote:
      'Parallel retrieval pathways merge through RRF before cross-encoder scoring selects grounded context.',
    stack: ['Python', 'Vector Search', 'Lexical Search', 'Graph Retrieval', 'RRF', 'Cross-Encoder', 'MMR'],
    statusNote: 'Multi-tenant RAG engineering system.',
    repoUrl: 'https://github.com/Devadn11206',
    accent: '#FF593D',
    layoutVariant: 'editorial',
  },
  {
    num: '05',
    id: 'railpulse',
    category: 'SPATIO-TEMPORAL DIGITAL TWIN',
    name: 'RailPulse AI',
    tagline: 'Spatio-Temporal Railway Disruption Digital Twin',
    summary:
      'A research platform for modelling railway disruption propagation, multi-horizon delay forecasting, passenger connection vulnerability, uncertainty estimation, and dispatcher decision support.',
    problem:
      'Localized railway delays cascade nonlinearly across interconnected stations, threatening downstream passenger connections and timetable stability.',
    approach:
      'Models station graphs with PyTorch Geometric (GATv2 + GRU) and NetworkX to forecast multi-horizon delays with uncertainty bands and connection-risk indicators.',
    features: [
      'Spatio-temporal disruption propagation modelling (GATv2 + GRU)',
      'Multi-horizon delay forecasting & uncertainty estimation',
      'Passenger connection vulnerability indicators',
      'Dispatcher simulation decision-support interface',
    ],
    architectureNote:
      'Graph attention layers capture network topology while recurrent units track temporal delay propagation across horizons.',
    stack: ['PyTorch Geometric', 'GATv2', 'GRU', 'FastAPI', 'React', 'Docker', 'NetworkX'],
    statusNote: 'Simulation decision support only — not live railway signalling commands.',
    repoUrl: 'https://github.com/Devadn11206/RailPulse-AI.git',
    accent: '#244BFF',
    layoutVariant: 'digital-twin',
  },
  {
    num: '06',
    id: 'traffic-rl',
    category: 'ONGOING RESEARCH · SMART MOBILITY',
    name: 'Physics-Guided RL Traffic Optimization',
    tagline: 'Adaptive Traffic Signal Optimization (SUMO + PINN)',
    summary:
      'An ongoing research project combining reinforcement learning, physics-informed neural networks, and SUMO-based traffic simulation.',
    problem:
      'Conventional fixed-time traffic signals struggle with fluctuating urban demand, while pure RL agents can benefit from physical traffic-flow structure.',
    approach:
      'Benchmarks RL signal-control baselines (DQN, DDQN, PPO, IDQN, PressLight, CoLight) in SUMO/TraCI while investigating a physics-guided prediction layer.',
    features: [
      'SUMO + TraCI microscopic traffic intersection simulation',
      'Completed RL baseline benchmarks (DQN, DDQN, PPO, IDQN, PressLight, CoLight)',
      'Experiment tracking with MLflow, Optuna, TensorBoard, and DVC',
      'Ongoing PINN-integrated traffic prediction layer',
    ],
    architectureNote:
      'RL agents observe intersection queues and control signal phases; PINN-integrated experiments are currently in progress.',
    stack: ['SUMO', 'TraCI', 'PyTorch', 'DQN', 'DDQN', 'PPO', 'IDQN', 'PressLight', 'CoLight', 'MLflow', 'Optuna', 'TensorBoard', 'DVC'],
    statusNote:
      'Ongoing research: RL baseline benchmarks are completed; PINN-integrated experiments remain incomplete and no performance improvement is claimed.',
    repoUrl: 'https://github.com/Devadn11206/Smart-City-AI-Traffic-Management-System-',
    accent: '#A7E8CE',
    layoutVariant: 'simulation',
  },
];
