import React, { useState } from 'react';
import type { TechItem } from './skillsData';

export const TechnologyIcon: React.FC<{ item: TechItem }> = ({ item }) => {
  const [imgError, setImgError] = useState(false);

  if (item.iconSlug && !imgError) {
    return (
      <img
        src={`https://cdn.simpleicons.org/${item.iconSlug}/${item.iconColor || '292929'}`}
        alt=""
        className="tech-brand-icon"
        width={18}
        height={18}
        loading="lazy"
        onError={() => setImgError(true)}
      />
    );
  }

  // Custom-designed geometric SVG symbols for conceptual skills
  return (
    <svg
      className="tech-concept-icon"
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      {item.conceptSymbol === 'pde' || item.conceptSymbol === 'pinn' ? (
        <>
          <path d="M 2 10 Q 6 3, 10 10 T 18 10" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="10" cy="10" r="2" fill="currentColor" />
        </>
      ) : item.conceptSymbol === 'fl' || item.conceptSymbol === 'agent' ? (
        <>
          <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="4" cy="5" r="2" fill="currentColor" />
          <circle cx="16" cy="5" r="2" fill="currentColor" />
          <circle cx="10" cy="17" r="2" fill="currentColor" />
        </>
      ) : item.conceptSymbol === 'rag' || item.conceptSymbol === 'llm' ? (
        <>
          <rect x="3" y="4" width="6" height="5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="11" y="11" width="6" height="5" stroke="currentColor" strokeWidth="1.5" />
          <line x1="9" y1="6.5" x2="14" y2="11" stroke="currentColor" strokeWidth="1.5" />
        </>
      ) : (
        <>
          <rect x="3" y="3" width="14" height="14" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="10" cy="10" r="3" fill="currentColor" />
        </>
      )}
    </svg>
  );
};
