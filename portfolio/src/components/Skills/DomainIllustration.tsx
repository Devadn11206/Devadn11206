import React from 'react';
import type { DomainId } from './skillsData';

export const DomainIllustration: React.FC<{ domainId: DomainId }> = ({ domainId }) => {
  switch (domainId) {
    case 'scientific':
      return (
        <svg viewBox="0 0 320 90" fill="none" className="atlas-domain-svg" aria-hidden="true">
          {[20, 45, 70].map((y) => (
            <line key={y} x1="8" y1={y} x2="312" y2={y} stroke="#292929" strokeOpacity="0.12" />
          ))}
          {[60, 120, 180, 240].map((x) => (
            <line key={x} x1={x} y1="8" x2={x} y2="82" stroke="#292929" strokeOpacity="0.12" />
          ))}
          <path d="M 12 64 Q 72 14, 132 48 T 252 32 T 308 54" stroke="#244BFF" strokeWidth="2.4" />
          <path d="M 12 46 Q 90 80, 168 38 T 308 42" stroke="#FF593D" strokeWidth="1.6" strokeDasharray="4 4" />
          <text x="14" y="20" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#244BFF">
            ∂²u/∂t² = c² ∇²u
          </text>
        </svg>
      );

    case 'aiml':
      return (
        <svg viewBox="0 0 320 90" fill="none" className="atlas-domain-svg" aria-hidden="true">
          {[24, 66].map((y1) =>
            [18, 45, 72].map((y2) => (
              <line key={`${y1}-${y2}`} x1="54" y1={y1} x2="160" y2={y2} stroke="#292929" strokeOpacity="0.24" />
            ))
          )}
          {[18, 45, 72].map((y1) =>
            [24, 66].map((y2) => (
              <line key={`b-${y1}-${y2}`} x1="160" y1={y1} x2="266" y2={y2} stroke="#B72A60" strokeOpacity="0.38" />
            ))
          )}
          {[24, 66].map((y) => (
            <circle key={`l-${y}`} cx="54" cy={y} r="6" fill="#E8F044" stroke="#292929" strokeWidth="1.5" />
          ))}
          {[18, 45, 72].map((y) => (
            <circle key={`m-${y}`} cx="160" cy={y} r="6.5" fill="#B72A60" stroke="#292929" strokeWidth="1.5" />
          ))}
          {[24, 66].map((y) => (
            <circle key={`r-${y}`} cx="266" cy={y} r="6" fill="#244BFF" stroke="#292929" strokeWidth="1.5" />
          ))}
        </svg>
      );

    case 'advanced':
      return (
        <svg viewBox="0 0 320 90" fill="none" className="atlas-domain-svg" aria-hidden="true">
          <line x1="48" y1="45" x2="124" y2="24" stroke="#292929" strokeWidth="1.5" />
          <line x1="48" y1="45" x2="124" y2="66" stroke="#292929" strokeWidth="1.5" />
          <line x1="124" y1="24" x2="206" y2="45" stroke="#FF593D" strokeWidth="2" />
          <line x1="124" y1="66" x2="206" y2="45" stroke="#FF593D" strokeWidth="2" />
          <line x1="206" y1="45" x2="276" y2="45" stroke="#292929" strokeWidth="1.8" />
          <circle cx="48" cy="45" r="7" fill="#E8F044" stroke="#292929" strokeWidth="1.5" />
          <circle cx="124" cy="24" r="7" fill="#A7E8CE" stroke="#292929" strokeWidth="1.5" />
          <circle cx="124" cy="66" r="7" fill="#F2B5C4" stroke="#292929" strokeWidth="1.5" />
          <circle cx="206" cy="45" r="9" fill="#FF593D" stroke="#292929" strokeWidth="1.6" />
          <rect x="266" y="34" width="22" height="22" fill="#244BFF" stroke="#292929" strokeWidth="1.5" />
        </svg>
      );

    case 'engineering':
      return (
        <svg viewBox="0 0 320 90" fill="none" className="atlas-domain-svg" aria-hidden="true">
          <rect x="22" y="24" width="66" height="42" fill="#F4F0E6" stroke="#292929" strokeWidth="1.6" />
          <rect x="127" y="20" width="66" height="50" fill="#A7E8CE" stroke="#292929" strokeWidth="1.8" />
          <rect x="232" y="24" width="66" height="42" fill="#244BFF" stroke="#292929" strokeWidth="1.6" />
          <line x1="88" y1="45" x2="127" y2="45" stroke="#292929" strokeWidth="1.8" />
          <line x1="193" y1="45" x2="232" y2="45" stroke="#292929" strokeWidth="1.8" />
          <text x="34" y="49" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#292929">UI</text>
          <text x="142" y="49" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#292929">API</text>
          <text x="242" y="49" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#FFFFFF">DOCKER</text>
        </svg>
      );

    case 'infra':
    default:
      return (
        <svg viewBox="0 0 640 72" fill="none" className="atlas-domain-svg" aria-hidden="true">
          {[
            { x: 24, label: 'DATA', bg: '#F4F0E6' },
            { x: 184, label: 'TRAINING', bg: '#A7E8CE' },
            { x: 344, label: 'EVALUATION', bg: '#FF593D', dark: true },
            { x: 504, label: 'DEPLOYMENT', bg: '#244BFF', dark: true },
          ].map((step, i) => (
            <g key={step.label}>
              {i > 0 && (
                <line
                  x1={step.x - 42}
                  y1="36"
                  x2={step.x}
                  y2="36"
                  stroke="#292929"
                  strokeWidth="2"
                />
              )}
              <rect
                x={step.x}
                y="14"
                width="116"
                height="44"
                fill={step.bg}
                stroke="#292929"
                strokeWidth="1.8"
              />
              <text
                x={step.x + 18}
                y="40"
                fontFamily="JetBrains Mono, monospace"
                fontSize="10.5"
                fontWeight="700"
                fill={step.dark ? '#FFFFFF' : '#292929'}
              >
                {step.label}
              </text>
            </g>
          ))}
        </svg>
      );
  }
};
