import React from 'react';

interface OrganisationLogoProps {
  organization: string;
  logoSrc?: string;
  monogram: string;
  accent: string;
}

export const OrganisationLogo: React.FC<OrganisationLogoProps> = ({
  organization,
  logoSrc,
  monogram,
  accent,
}) => {
  return (
    <div className="exp-logo-frame">
      {logoSrc ? (
        <img
          src={logoSrc}
          alt={`${organization} official logo`}
          className="exp-logo-img"
        />
      ) : (
        <div
          className="exp-logo-monogram"
          style={{
            backgroundColor: accent,
            color: accent === '#244BFF' ? '#FFFFFF' : '#292929',
          }}
          aria-label={`${organization} monogram`}
        >
          {monogram}
        </div>
      )}
    </div>
  );
};
