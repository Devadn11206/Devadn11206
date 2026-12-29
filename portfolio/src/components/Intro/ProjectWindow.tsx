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
            <svg width="24" height="18" viewBox="0 0 24 18" fill="none" aria-hidden="true">
              <path
                d="M1 3 H9 L11 5 H23 V17 H1 Z"
                fill={proj.accent}
                stroke="#292929"
                strokeWidth="1.4"
              />
            </svg>
          </div>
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
