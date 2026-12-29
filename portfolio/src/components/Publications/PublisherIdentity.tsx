import React from 'react';
import elsevierLogo from './assets/elsevier-logo.svg';
import worldScientificLogo from './assets/world-scientific-logo.jpg';

interface PublisherIdentityProps {
  publisher: 'Elsevier' | 'World Scientific' | string;
  compact?: boolean;
}

export const PublisherIdentity: React.FC<PublisherIdentityProps> = ({
  publisher,
  compact = false,
}) => {
  const isElsevier = publisher === 'Elsevier';
  const logoSrc = isElsevier ? elsevierLogo : worldScientificLogo;

  return (
    <div className={`publisher-identity ${compact ? 'publisher-identity--compact' : ''}`}>
      <img
        src={logoSrc}
        alt={`${publisher} official logo`}
        className={`publisher-logo-img ${isElsevier ? 'publisher-logo--elsevier' : 'publisher-logo--ws'}`}
      />
      <span className="publisher-name-label">{publisher}</span>
    </div>
  );
};
