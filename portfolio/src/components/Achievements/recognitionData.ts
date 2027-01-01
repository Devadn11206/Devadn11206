import csfCover from '../Publications/assets/csf-cover.jpg';
import mplbCover from '../Publications/assets/mplb-cover.jpg';
import elsevierLogo from '../Publications/assets/elsevier-logo.svg';
import worldScientificLogo from '../Publications/assets/world-scientific-logo.jpg';

export interface RecognitionPublication {
  num: string;
  id: 'csf' | 'mplb';
  title: string;
  journal: string;
  publisher: string;
  year: string;
  status: 'Published' | 'Accepted';
  doi: string;
  coverSrc: string;
  publisherLogoSrc: string;
  accent: string;
}

export interface HackathonAward {
  num: string;
  id: string;
  event: string;
  organizer?: string;
  recognition: string;
  year: string;
  accent: string;
  monogram: string;
  span: 'wide' | 'narrow';
}

export interface CertificationEntry {
  num: string;
  id: string;
  title: string;
  provider: string;
  iconSlug?: string;
  iconColor?: string;
  monogram: string;
  accent: string;
}

export const RECOGNITION_PUBLICATIONS: RecognitionPublication[] = [
  {
    num: '01',
    id: 'csf',
    title:
      'Analysis of nonlinear Schrödinger equations with anticubic nonlinearity in optical fiber systems via physics informed neural network (PINN).',
    journal: 'Chaos, Solitons & Fractals',
    publisher: 'Elsevier',
    year: '2026',
    status: 'Published',
    doi: 'https://doi.org/10.1016/j.chaos.2026.119133',
    coverSrc: csfCover,
    publisherLogoSrc: elsevierLogo,
    accent: '#244BFF',
  },
  {
    num: '02',
    id: 'mplb',
    title:
      'Physics-Informed Neural Networks for Higher-Order Nonlinear Schrödinger Equations: Quantitative Analysis of Activation Functions and Wave Evolution.',
    journal: 'Modern Physics Letters B',
    publisher: 'World Scientific',
    year: '2026',
    status: 'Published',
    doi: 'https://doi.org/10.1142/S021798492650291X',
    coverSrc: mplbCover,
    publisherLogoSrc: worldScientificLogo,
    accent: '#FF593D',
  },
];

export const HACKATHON_AWARDS: HackathonAward[] = [
  {
    num: '01',
    id: 'csi-origin',
    event: "CSI Origin'26",
    recognition: 'Hackathon Finalist',
    year: '2026',
    accent: '#244BFF',
    monogram: 'CSI',
    span: 'wide',
  },
  {
    num: '02',
    id: 'india-ai',
    event: 'India AI Impact Buildathon 2026',
    organizer: 'GUVI × HCL',
    recognition: 'Finalist in the national AI Impact Buildathon',
    year: '2026',
    accent: '#FF593D',
    monogram: 'AI26',
    span: 'narrow',
  },
  {
    num: '03',
    id: 'devweek-ny',
    event: 'DeveloperWeek New York 2026',
    recognition: 'Hackathon Finalist',
    year: '2026',
    accent: '#E8F044',
    monogram: 'DWNY',
    span: 'narrow',
  },
  {
    num: '04',
    id: 'hackfest',
    event: "HackFest'26",
    recognition: 'Hackathon Finalist',
    year: '2026',
    accent: '#A7E8CE',
    monogram: 'HF26',
    span: 'wide',
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    num: '01',
    id: 'aws',
    title: 'AWS Cloud Practitioner',
    provider: 'Simplilearn',
    iconSlug: 'amazonwebservices',
    iconColor: '232F3E',
    monogram: 'AWS',
    accent: '#E8F044',
  },
  {
    num: '02',
    id: 'cisco-ai',
    title: 'Introduction to Modern AI',
    provider: 'Cisco',
    iconSlug: 'cisco',
    iconColor: '1BA0D7',
    monogram: 'CISCO',
    accent: '#244BFF',
  },
  {
    num: '03',
    id: 'nptel',
    title: 'Data Analytics with Python',
    provider: 'NPTEL',
    monogram: 'NPTEL',
    accent: '#FF593D',
  },
  {
    num: '04',
    id: 'infosys',
    title: 'Data Science',
    provider: 'Infosys Springboard',
    monogram: 'INFY',
    accent: '#A7E8CE',
  },
  {
    num: '05',
    id: 'ibm-web',
    title: 'Web Development',
    provider: 'IBM',
    monogram: 'IBM',
    accent: '#244BFF',
  },
];
