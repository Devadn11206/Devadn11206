import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ArchivePublication } from './publicationData';
import { PublicationArtwork } from './PublicationArtwork';
import { PublisherIdentity } from './PublisherIdentity';
import { JournalIdentity } from './JournalIdentity';

interface PublicationCoverProps {
  pub: ArchivePublication;
  reversed?: boolean;
  onExplore: (pub: ArchivePublication) => void;
}

export const PublicationCover: React.FC<PublicationCoverProps> = ({
  pub,
  reversed = false,
  onExplore,
}) => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const reduced = useReducedMotion();

  const statusBg = pub.status === 'PUBLISHED' ? '#244BFF' : '#FF593D';
  const statusText = pub.status === 'PUBLISHED' ? '#FFFFFF' : '#292929';

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    });
  };

  return (
    <motion.article
      className={`pub-cover ${reversed ? 'pub-cover--reversed' : ''} pub-cover--${pub.id}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setMouse({ x: 0, y: 0 });
      }}
      onClick={() => onExplore(pub)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onExplore(pub);
        }
      }}
      aria-label={`Explore publication ${pub.num}: ${pub.title}`}
      initial={reduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="pub-cover-art-col">
        <PublicationArtwork id={pub.id} mouse={mouse} />
      </div>

      <div className="pub-cover-info-col">
        <div className="pub-cover-top">
          <span
            className="pub-cover-num"
            style={{
              color: hovered ? pub.secondaryAccent : 'var(--charcoal)',
            }}
          >
            {pub.num}
          </span>

          <div className="pub-cover-badges">
            <span
              className="pub-status-badge"
              style={{ backgroundColor: statusBg, color: statusText }}
            >
              {pub.status}
            </span>
            <span className="pub-year-badge">{pub.year}</span>
          </div>
        </div>

        <div className="pub-branding-bar">
          <PublisherIdentity publisher={pub.publisher} />
          <JournalIdentity journal={pub.journal} id={pub.id} />
        </div>

        <span className="pub-cover-area">{pub.researchArea}</span>
        <h3 className="pub-cover-title">{pub.title}</h3>

        <div className="pub-cover-footer">
          <span className="pub-doi-preview">{pub.doi.replace('https://', '')}</span>

          <span className="pub-explore-cta">
            <span>EXPLORE PAPER</span>
            <ArrowUpRight size={16} />
          </span>
        </div>
      </div>
    </motion.article>
  );
};
