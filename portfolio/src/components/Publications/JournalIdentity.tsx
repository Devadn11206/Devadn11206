import React from 'react';

interface JournalIdentityProps {
  journal: string;
  id: 'csf-2026' | 'mplb-2026';
}

export const JournalIdentity: React.FC<JournalIdentityProps> = ({ journal, id }) => {
  return (
    <div className={`journal-identity journal-identity--${id}`}>
      <span className="journal-kicker">PEER-REVIEWED JOURNAL</span>
      <span className="journal-masthead">{journal}</span>
    </div>
  );
};
