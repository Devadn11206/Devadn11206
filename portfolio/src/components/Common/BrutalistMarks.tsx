import React from 'react';

export const CrosshairMark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    className={className}
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden="true"
  >
    <line x1="10" y1="0" x2="10" y2="20" stroke="#292929" strokeWidth="1.5" />
    <line x1="0" y1="10" x2="20" y2="10" stroke="#292929" strokeWidth="1.5" />
    <circle cx="10" cy="10" r="4" stroke="#292929" strokeWidth="1.2" />
  </svg>
);

export const WaveVisualSvg: React.FC = () => (
  <svg
    viewBox="0 0 420 120"
    fill="none"
    style={{ width: '100%', height: 'auto', display: 'block' }}
    aria-label="Nonlinear wave envelope visualization"
  >
    <rect x="1" y="1" width="418" height="118" stroke="#292929" strokeWidth="1.5" fill="#F4F0E6" />
    <line x1="0" y1="60" x2="420" y2="60" stroke="#292929" strokeOpacity="0.22" strokeDasharray="4 4" />
    <path
      d="M 10 60 Q 55 14, 105 60 T 200 60 T 295 60 T 390 60"
      stroke="#244BFF"
      strokeWidth="2.5"
      fill="none"
    />
    <path
      d="M 10 60 Q 75 98, 140 60 T 270 60 T 400 60"
      stroke="#FF593D"
      strokeWidth="2"
      strokeDasharray="5 3"
      fill="none"
    />
    <circle cx="105" cy="60" r="4" fill="#E8F044" stroke="#292929" strokeWidth="1.5" />
    <circle cx="295" cy="60" r="4" fill="#A7E8CE" stroke="#292929" strokeWidth="1.5" />
  </svg>
);
