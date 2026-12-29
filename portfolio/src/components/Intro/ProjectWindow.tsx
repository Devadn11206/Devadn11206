import React from 'react';

const PROJECT_FOLDERS = [
  {
    num: '01',
    name: 'SciAgent',
    desc: 'Scientific ML & PINN discovery platform',
    tags: ['PyTorch', 'DeepXDE', 'LangGraph'],
    accent: '#244BFF',
  },
  {
    num: '02',
    name: 'FedMedVision',
    desc: '6-hospital federated chest X-ray triage',
    tags: ['FedBN', 'FedProto', 'DP'],
    accent: '#A7E8CE',
  },
  {
    num: '03',
    name: 'AWI Warehouse Robot Navigation',
    desc: 'Hybrid A* & Double DQN multi-AMR control',
    tags: ['A*', 'Double DQN', 'Gymnasium'],
    accent: '#E8F044',
  },
  {
    num: '04',
    name: 'RAGX',
    desc: 'Multi-tenant hybrid + graph RAG system',
    tags: ['RRF', 'Cross-Encoder', 'MMR'],
    accent: '#FF593D',
  },
  {
    num: '05',
    name: 'RailPulse AI',
    desc: 'Railway disruption digital twin (GATv2 + GRU)',
    tags: ['PyG', 'NetworkX', 'FastAPI'],
    accent: '#244BFF',
  },
  {
    num: '06',
    name: 'Physics-Guided RL Traffic Signal Optimization',
    desc: 'SUMO + RL baselines & ongoing PINN research',
    tags: ['SUMO', 'CoLight', 'PPO'],
    accent: '#F2B5C4',
  },
];

const ProjectMiniSvg: React.FC<{ num: string; accent: string }> = ({ num, accent }) => (
  <svg viewBox="0 0 120 42" fill="none" className="os-folder-thumb" aria-hidden="true">
    <rect width="120" height="42" fill="#F4F0E6" stroke="#292929" strokeWidth="1.2" />
    {num === '01' && (
      <path d="M 8 21 Q 32 4, 56 21 T 112 21" stroke={accent} strokeWidth="2.2" />
    )}
    {num === '02' && (
      <>
        <circle cx="60" cy="21" r="7" fill="#244BFF" stroke="#292929" strokeWidth="1.2" />
        {[0, 60, 120, 180, 240, 300].map((d) => (
          <circle
            key={d}
            cx={60 + Math.cos((d * Math.PI) / 180) * 15}
            cy={21 + Math.sin((d * Math.PI) / 180) * 13}
            r="3"
            fill={accent}
            stroke="#292929"
            strokeWidth="1"
          />
        ))}
      </>
    )}
    {num === '03' && (
      <>
        <path d="M 14 12 L 58 12 L 58 28 L 104 28" stroke="#244BFF" strokeWidth="2" strokeDasharray="4 3" />
        <circle cx="58" cy="28" r="4.5" fill={accent} stroke="#292929" strokeWidth="1.2" />
      </>
    )}
    {num === '04' && (
      <>
        <rect x="14" y="12" width="22" height="18" fill="#E8F044" stroke="#292929" strokeWidth="1.2" />
        <line x1="36" y1="21" x2="56" y2="21" stroke="#292929" strokeWidth="1.5" />
        <rect x="56" y="12" width="24" height="18" fill={accent} stroke="#292929" strokeWidth="1.2" />
        <line x1="80" y1="21" x2="96" y2="21" stroke="#292929" strokeWidth="1.5" />
      </>
    )}
    {num === '05' && (
      <>
        <path d="M 14 30 L 46 16 L 78 24 L 106 12" stroke="#244BFF" strokeWidth="2.2" />
        <circle cx="46" cy="16" r="3.5" fill="#FF593D" stroke="#292929" strokeWidth="1" />
        <circle cx="78" cy="24" r="3.5" fill="#E8F044" stroke="#292929" strokeWidth="1" />
      </>
    )}
    {num === '06' && (
      <>
        <rect x="50" y="4" width="20" height="34" fill="#EAE5DA" stroke="#292929" strokeWidth="1.2" />
        <rect x="12" y="13" width="96" height="16" fill="#EAE5DA" stroke="#292929" strokeWidth="1.2" />
        <circle cx="42" cy="9" r="3" fill="#A7E8CE" stroke="#292929" strokeWidth="1" />
        <circle cx="78" cy="33" r="3" fill="#FF593D" stroke="#292929" strokeWidth="1" />
      </>
    )}
  </svg>
);

export const ProjectWindow: React.FC = () => {
  return (
    <div className="os-projects-grid">
      {PROJECT_FOLDERS.map((proj) => (
        <div key={proj.num} className="os-folder-card">
          <div className="os-folder-top">
            <span
              className="os-folder-tab"
              style={{
                backgroundColor: proj.accent,
                color: proj.accent === '#244BFF' ? '#FFFFFF' : '#292929',
              }}
            >
              {proj.num}
            </span>
          </div>
          <ProjectMiniSvg num={proj.num} accent={proj.accent} />
          <h3 className="os-folder-name">{proj.name}</h3>
          <p className="os-folder-desc">{proj.desc}</p>
          <div className="os-folder-tags">
            {proj.tags.map((t) => (
              <span key={t} className="os-mini-chip">
                {t}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
