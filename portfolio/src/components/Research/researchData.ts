export type ResearchTopicId =
  | 'hnls'
  | 'anticubic'
  | 'optics'
  | 'microtubule'
  | 'hbond'
  | 'fluid'
  | 'porous'
  | 'pinns'
  | 'numerical';

export interface ResearchDirection {
  num: string;
  id: ResearchTopicId;
  code: string;
  title: string;
  accent: string;
  operator: string;
  summary: string;
  details: string;
  visualCaption: string;
}

export const RESEARCH_DIRECTIONS: ResearchDirection[] = [
  {
    num: '01',
    id: 'hnls',
    code: 'HNLS · WAVE EVOLUTION',
    title: 'Higher-Order Nonlinear Schrödinger Equations',
    accent: '#244BFF',
    operator: 'i ψ_z + α ψ_tt + γ |ψ|²ψ + i β ψ_ttt = 0',
    summary:
      'Studying higher-order dispersion, self-steepening, and wave envelope evolution in nonlinear dispersive media.',
    details:
      'Focuses on quantitative behavior of activation functions and higher-order wave propagation using Physics-Informed Neural Networks.',
    visualCaption: 'Illustrative higher-order wave envelope & dispersion profile.',
  },
  {
    num: '02',
    id: 'anticubic',
    code: 'ANTICUBIC · NONLINEARITY',
    title: 'Anticubic Nonlinearity',
    accent: '#FF593D',
    operator: 'i ψ_z + a ψ_tt + (b₁|ψ|⁻⁴ + b₂|ψ|² + b₃|ψ|⁴)ψ = 0',
    summary:
      'Analyzing nonlinear Schrödinger models governed by anticubic intensity-dependent refractive responses.',
    details:
      'Investigates localized wave structures and stability regimes under anticubic nonlinear terms in optical fiber systems.',
    visualCaption: 'Illustrative anticubic nonlinear intensity profile.',
  },
  {
    num: '03',
    id: 'optics',
    code: 'OPTICS · WAVEGUIDES',
    title: 'Nonlinear Optical Systems',
    accent: '#E8F044',
    operator: '∇²E − (1/c²)∂²E/∂t² = μ₀ ∂²P_NL/∂t²',
    summary:
      'Exploring light–matter interactions, optical soliton dynamics, and pulse propagation in nonlinear waveguides.',
    details:
      'Examines how Kerr and higher-order nonlinearities shape optical pulse envelopes across propagation distances.',
    visualCaption: 'Illustrative optical waveguide pulse propagation.',
  },
  {
    num: '04',
    id: 'microtubule',
    code: 'BIOPHYSICS · LATTICE',
    title: 'Microtubule Dynamics',
    accent: '#A7E8CE',
    operator: '∂²u_n/∂t² = k(u_{n+1} − 2u_n + u_{n−1}) − V′(u_n)',
    summary:
      'Investigating cylindrical protofilament lattice models and nonlinear dynamical excitations in biological microtubules.',
    details:
      'Studies coupled oscillator and kink-like wave propagation along tubulin dimer chains.',
    visualCaption: 'Illustrative cylindrical protofilament lattice & excitation.',
  },
  {
    num: '05',
    id: 'hbond',
    code: 'MOLECULAR · H-BONDING',
    title: 'Hydrogen Bonding in Protein Systems',
    accent: '#F2B5C4',
    operator: 'D—H ··· A   |   E_HB(r, θ)',
    summary:
      'Modeling directional donor–acceptor hydrogen-bond networks and coupled vibrational dynamics in protein backbones.',
    details:
      'Explores how hydrogen-bond geometry stabilizes secondary structures and mediates energy transfer.',
    visualCaption: 'Illustrative donor–acceptor hydrogen bond geometry.',
  },
  {
    num: '06',
    id: 'fluid',
    code: 'CONTINUUM · FLOW FIELD',
    title: 'Fluid Dynamics',
    accent: '#244BFF',
    operator: 'ρ(∂u/∂t + u·∇u) = −∇p + μ∇²u',
    summary:
      'Investigating incompressible flow fields, streamline topology, and shear-driven velocity distributions.',
    details:
      'Interactive conceptual flow-field canvas with adjustable flow speed, direction, and pointer-induced disturbance.',
    visualCaption: 'Illustrative conceptual flow-field visualization (non-CFD).',
  },
  {
    num: '07',
    id: 'porous',
    code: 'TRANSPORT · POROUS MATRIX',
    title: 'Flow Through Porous Media',
    accent: '#FF593D',
    operator: 'q = −(k/μ) ∇p',
    summary:
      'Studying fluid transport through heterogeneous pore networks, tortuous channels, and solid matrix geometries.',
    details:
      'Interactive pore-scale canvas supporting structural vs. flow modes, zoom inspection, and pointer-responsive tracers.',
    visualCaption: 'Illustrative pore-scale transport visualization (non-CFD).',
  },
  {
    num: '08',
    id: 'pinns',
    code: 'SCIML · NEURAL PDE',
    title: 'Physics-Informed Neural Networks',
    accent: '#E8F044',
    operator: 'L = L_data + λ_PDE L_residual + λ_BC L_boundary',
    summary:
      'Embedding differential operators, initial conditions, and boundary constraints directly into neural training objectives.',
    details:
      'Mesh-free approximation of forward and inverse PDE problems via automatic differentiation.',
    visualCaption: 'Illustrative PINN architecture & PDE residual coupling.',
  },
  {
    num: '09',
    id: 'numerical',
    code: 'COMP MATH · DISCRETIZATION',
    title: 'Numerical Analysis & Computational Mathematics',
    accent: '#A7E8CE',
    operator: 'A u_h = f_h   |   ‖u − u_h‖ ≤ C h^p',
    summary:
      'Designing and benchmarking finite-difference, spectral, and adaptive numerical schemes for differential equations.',
    details:
      'Provides rigorous reference solutions and error bounds for evaluating scientific machine learning models.',
    visualCaption: 'Illustrative discretization stencil & convergence grid.',
  },
];
