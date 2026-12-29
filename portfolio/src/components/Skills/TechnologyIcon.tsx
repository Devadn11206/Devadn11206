import React, { useState } from 'react';
import type { TechItem } from './skillsData';

interface TechnologyIconProps {
  item: TechItem;
  size?: number;
}

export const TechnologyIcon: React.FC<TechnologyIconProps> = ({ item, size }) => {
  const [imgError, setImgError] = useState(false);
  const px = size ?? (item.tier === 'featured' ? 58 : 38);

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
      <span className="tech-typographic-mark" style={{ fontSize: Math.round(px * 0.44) }}>
        ∂XDE
      </span>
    );
  }

  return (
    <svg
      className="tech-concept-icon"
      width={px}
      height={px}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      {item.conceptSymbol === 'pde' || item.conceptSymbol === 'pinn' ? (
        <>
          <path d="M 2 12 Q 7 3, 12 12 T 22 12" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="12" cy="12" r="2.5" fill="currentColor" />
        </>
      ) : item.conceptSymbol === 'fl' || item.conceptSymbol === 'agent' ? (
        <>
          <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="5" cy="6" r="2.4" fill="currentColor" />
          <circle cx="19" cy="6" r="2.4" fill="currentColor" />
          <circle cx="12" cy="20" r="2.4" fill="currentColor" />
          <line x1="6.8" y1="7.5" x2="10" y2="10" stroke="currentColor" strokeWidth="1.4" />
          <line x1="17.2" y1="7.5" x2="14" y2="10" stroke="currentColor" strokeWidth="1.4" />
          <line x1="12" y1="15.5" x2="12" y2="17.6" stroke="currentColor" strokeWidth="1.4" />
        </>
      ) : item.conceptSymbol === 'rag' || item.conceptSymbol === 'llm' ? (
        <>
          <rect x="3" y="4" width="7" height="6" stroke="currentColor" strokeWidth="1.8" />
          <rect x="14" y="14" width="7" height="6" stroke="currentColor" strokeWidth="1.8" />
          <path d="M 10 7 L 17.5 7 L 17.5 14" stroke="currentColor" strokeWidth="1.8" />
        </>
      ) : item.conceptSymbol === 'mlops' || item.conceptSymbol === 'deploy' ? (
        <>
          <polygon points="12,3 21,8 21,16 12,21 3,16 3,8" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="3" fill="currentColor" />
        </>
      ) : (
        <>
          <rect x="4" y="4" width="16" height="16" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="3.5" fill="currentColor" />
        </>
      )}
    </svg>
  );
};
