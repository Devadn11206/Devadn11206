import React, { useState } from 'react';
import { ARCHIVE_PUBLICATIONS, type ArchivePublication } from './publicationData';
import { PublicationIntro } from './PublicationIntro';
import { PublicationCover } from './PublicationCover';
import { PublicationDetailPanel } from './PublicationDetailPanel';
import './Publications.css';

export const Publications: React.FC = () => {
  const [selectedPub, setSelectedPub] = useState<ArchivePublication | null>(null);

  return (
    <section id="publications" className="section pub-archive-section">
      <div className="container">
        <PublicationIntro />

        <div className="pub-archive-exhibits">
          {ARCHIVE_PUBLICATIONS.map((pub, index) => (
            <PublicationCover
              key={pub.id}
              pub={pub}
              reversed={index % 2 === 1}
              onExplore={setSelectedPub}
            />
          ))}
        </div>
      </div>

      <PublicationDetailPanel
        publication={selectedPub}
        onClose={() => setSelectedPub(null)}
      />
    </section>
  );
};
