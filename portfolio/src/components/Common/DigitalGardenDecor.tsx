import React from 'react';

export const DecorativeStar: React.FC<{
  size?: number;
  color?: string;
  className?: string;
}> = ({ size = 18, color = '#E8F044', className = '' }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z"
      fill={color}
      stroke="#292929"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

export const BotanicalBud: React.FC<{
  size?: number;
  color?: string;
}> = ({ size = 18, color = '#F2B5C4' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="7" r="3.5" fill={color} stroke="#292929" strokeWidth="1.2" />
    <circle cx="16.8" cy="10.5" r="3.5" fill={color} stroke="#292929" strokeWidth="1.2" />
    <circle cx="15" cy="16" r="3.5" fill={color} stroke="#292929" strokeWidth="1.2" />
    <circle cx="9" cy="16" r="3.5" fill={color} stroke="#292929" strokeWidth="1.2" />
    <circle cx="7.2" cy="10.5" r="3.5" fill={color} stroke="#292929" strokeWidth="1.2" />
    <circle cx="12" cy="12" r="2.6" fill="#E8F044" stroke="#292929" strokeWidth="1.2" />
  </svg>
);

export const SectionDivider: React.FC<{
  variant?: 'star' | 'bud';
  color?: string;
}> = ({ variant = 'star', color = '#E8F044' }) => (
  <div className="garden-divider garden-hide-mobile" aria-hidden="true">
    <span className="garden-divider-badge">
      {variant === 'star' ? (
        <DecorativeStar size={16} color={color} />
      ) : (
        <BotanicalBud size={18} color={color} />
      )}
    </span>
  </div>
);
