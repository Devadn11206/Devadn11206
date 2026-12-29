import React, { useState } from 'react';
import type { TechItem } from './skillsData';

interface TechnologyIconProps {
  item: TechItem;
  size?: number;
}

export const TechnologyIcon: React.FC<TechnologyIconProps> = ({ item, size }) => {
  const [imgError, setImgError] = useState(false);
  const px = size ?? (item.tier === 'featured' ? 58 : 44);

  if (item.localSrc) {
    return (
      <img
        src={item.localSrc}
        alt={`${item.name} logo`}
        className="tech-brand-icon tech-brand-icon--local"
        style={{ height: px, width: 'auto', maxWidth: px * 2.2 }}
        loading="lazy"
      />
    );
  }

  if (item.iconSlug && !imgError) {
    return (
      <img
        src={`https://cdn.simpleicons.org/${item.iconSlug}/${item.iconColor || '292929'}`}
        alt={`${item.name} logo`}
        className="tech-brand-icon"
        width={px}
        height={px}
        loading="lazy"
        onError={() => setImgError(true)}
      />
    );
  }

  if (item.conceptSymbol === 'deepxde') {
    return (
      <span className="tech-typographic-mark" style={{ fontSize: Math.round(px * 0.46) }}>
        ∂XDE
      </span>
    );
  }

  // Distinct, colourful studio-grade SVG emblems for each conceptual discipline
  return (
    <svg
      className="tech-concept-icon"
      width={px}
      height={px}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      {item.conceptSymbol === 'llm' && (
        <>
          <rect x="5" y="7" width="30" height="8" fill="#E8F044" stroke="#292929" strokeWidth="1.8" />
          <rect x="5" y="18" width="22" height="7" fill="#A7E8CE" stroke="#292929" strokeWidth="1.8" />
          <rect x="5" y="28" width="28" height="6" fill="#244BFF" stroke="#292929" strokeWidth="1.8" />
          <circle cx="32" cy="21.5" r="3.5" fill="#FF593D" stroke="#292929" strokeWidth="1.4" />
        </>
      )}

      {item.conceptSymbol === 'rag' && (
        <>
          <rect x="5" y="6" width="13" height="16" fill="#F4F0E6" stroke="#292929" strokeWidth="1.8" />
          <line x1="8" y1="11" x2="15" y2="11" stroke="#292929" strokeWidth="1.5" />
          <line x1="8" y1="15" x2="15" y2="15" stroke="#292929" strokeWidth="1.5" />
          <path d="M 18 14 L 26 14 L 26 24" stroke="#FF593D" strokeWidth="2" />
          <circle cx="26" cy="27" r="7" fill="#244BFF" stroke="#292929" strokeWidth="1.8" />
          <circle cx="26" cy="27" r="2.5" fill="#E8F044" />
        </>
      )}

      {item.conceptSymbol === 'agent' && (
        <>
          <circle cx="20" cy="20" r="13" stroke="#292929" strokeWidth="1.6" strokeDasharray="4 3" />
          <circle cx="20" cy="7" r="4.5" fill="#E8F044" stroke="#292929" strokeWidth="1.6" />
          <circle cx="31" cy="27" r="4.5" fill="#FF593D" stroke="#292929" strokeWidth="1.6" />
          <circle cx="9" cy="27" r="4.5" fill="#244BFF" stroke="#292929" strokeWidth="1.6" />
          <circle cx="20" cy="20" r="3" fill="#A7E8CE" stroke="#292929" strokeWidth="1.4" />
        </>
      )}

      {item.conceptSymbol === 'rl' && (
        <>
          <rect x="5" y="13" width="12" height="14" fill="#E8F044" stroke="#292929" strokeWidth="1.8" />
          <rect x="23" y="13" width="12" height="14" fill="#244BFF" stroke="#292929" strokeWidth="1.8" />
          <path d="M 11 13 C 11 6, 29 6, 29 13" stroke="#FF593D" strokeWidth="2" fill="none" />
          <path d="M 29 27 C 29 34, 11 34, 11 27" stroke="#292929" strokeWidth="2" strokeDasharray="3 2" fill="none" />
        </>
      )}

      {item.conceptSymbol === 'fl' && (
        <>
          <circle cx="20" cy="20" r="6" fill="#244BFF" stroke="#292929" strokeWidth="1.8" />
          <circle cx="20" cy="20" r="11" stroke="#A7E8CE" strokeWidth="2" strokeDasharray="4 3" />
          {[0, 72, 144, 216, 288].map((deg) => {
            const r = (deg * Math.PI) / 180;
            const cx = 20 + Math.cos(r) * 14;
            const cy = 20 + Math.sin(r) * 14;
            return (
              <circle
                key={deg}
                cx={cx}
                cy={cy}
                r="3.2"
                fill={deg % 144 === 0 ? '#E8F044' : '#FF593D'}
                stroke="#292929"
                strokeWidth="1.3"
              />
            );
          })}
        </>
      )}

      {(item.conceptSymbol === 'pde' || item.conceptSymbol === 'pinn') && (
        <>
          <rect x="4" y="6" width="32" height="28" fill="#F4F0E6" stroke="#292929" strokeWidth="1.6" />
          <path d="M 7 20 Q 13 8, 20 20 T 33 20" stroke="#244BFF" strokeWidth="2.4" />
          <circle cx="20" cy="20" r="3" fill="#FF593D" stroke="#292929" strokeWidth="1.3" />
        </>
      )}

      {item.conceptSymbol === 'api' && (
        <>
          <rect x="4" y="14" width="10" height="12" fill="#A7E8CE" stroke="#292929" strokeWidth="1.6" />
          <rect x="26" y="14" width="10" height="12" fill="#244BFF" stroke="#292929" strokeWidth="1.6" />
          <line x1="14" y1="18" x2="26" y2="18" stroke="#292929" strokeWidth="2" />
          <line x1="14" y1="22" x2="26" y2="22" stroke="#FF593D" strokeWidth="2" />
        </>
      )}

      {item.conceptSymbol === 'mlops' && (
        <>
          <polygon points="20,5 34,13 34,27 20,35 6,27 6,13" fill="#E8F044" stroke="#292929" strokeWidth="1.8" />
          <circle cx="20" cy="20" r="5" fill="#244BFF" stroke="#292929" strokeWidth="1.5" />
        </>
      )}

      {item.conceptSymbol === 'cloud' && (
        <>
          <path
            d="M 11 28 H 29 C 32.5 28 35 25.3 35 22 C 35 19 32.8 16.5 29.8 16.1 C 28.8 11.5 24.8 8 20 8 C 14.8 8 10.6 12 10.2 17.1 C 7.2 17.6 5 20.1 5 23.2 C 5 25.9 7.6 28 11 28 Z"
            fill="#A7E8CE"
            stroke="#292929"
            strokeWidth="1.8"
          />
        </>
      )}

      {item.conceptSymbol === 'eval' && (
        <>
          <line x1="6" y1="32" x2="34" y2="32" stroke="#292929" strokeWidth="1.8" />
          <rect x="9" y="20" width="6" height="12" fill="#E8F044" stroke="#292929" strokeWidth="1.5" />
          <rect x="17" y="13" width="6" height="19" fill="#FF593D" stroke="#292929" strokeWidth="1.5" />
          <rect x="25" y="8" width="6" height="24" fill="#244BFF" stroke="#292929" strokeWidth="1.5" />
        </>
      )}

      {item.conceptSymbol === 'deploy' && (
        <>
          <rect x="7" y="7" width="26" height="26" fill="#244BFF" stroke="#292929" strokeWidth="1.8" />
          <polygon points="16,13 28,20 16,27" fill="#E8F044" stroke="#292929" strokeWidth="1.5" />
        </>
      )}
    </svg>
  );
};
