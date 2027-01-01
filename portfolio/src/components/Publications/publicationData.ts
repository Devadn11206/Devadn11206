export interface ArchivePublication {
  num: string;
  id: 'csf-2026' | 'mplb-2026';
  title: string;
  journal: string;
  publisher: string;
  year: string;
  status: 'PUBLISHED' | 'ACCEPTED';
  doi: string;
  researchArea: string;
  accent: string;
  secondaryAccent: string;
}

export const ARCHIVE_PUBLICATIONS: ArchivePublication[] = [
  {
    num: '01',
    id: 'csf-2026',
    title:
      'Analysis of nonlinear Schrödinger equations with anticubic nonlinearity in optical fiber systems via physics informed neural network (PINN).',
    journal: 'Chaos, Solitons & Fractals',
    publisher: 'Elsevier',
    year: '2026',
    status: 'PUBLISHED',
    doi: 'https://doi.org/10.1016/j.chaos.2026.119133',
    researchArea: 'Physics-Informed Neural Networks · Nonlinear Optical Systems',
    accent: '#244BFF',
    secondaryAccent: '#FF593D',
  },
  {
    num: '02',
    id: 'mplb-2026',
    title:
      'Physics-Informed Neural Networks for Higher-Order Nonlinear Schrödinger Equations: Quantitative Analysis of Activation Functions and Wave Evolution.',
    journal: 'Modern Physics Letters B',
    publisher: 'World Scientific',
    year: '2026',
    status: 'PUBLISHED',
    doi: 'https://doi.org/10.1142/S021798492650291X',
    researchArea: 'Scientific Machine Learning · Wave Evolution & Activation Dynamics',
    accent: '#E8F044',
    secondaryAccent: '#FF593D',
  },
];

export const PUBLICATION_STATS = {
  published: ARCHIVE_PUBLICATIONS.filter((p) => p.status === 'PUBLISHED').length,
  accepted: ARCHIVE_PUBLICATIONS.filter((p) => p.status === 'ACCEPTED').length,
  total: ARCHIVE_PUBLICATIONS.length,
};
