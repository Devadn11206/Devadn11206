import React from 'react';
import { motion } from 'framer-motion';
import csfCover from './assets/csf-cover.jpg';
import mplbCover from './assets/mplb-cover.jpg';

interface PublicationArtworkProps {
  id: 'csf-2026' | 'mplb-2026';
  mouse: { x: number; y: number };
}

export const PublicationArtwork: React.FC<PublicationArtworkProps> = ({ id, mouse }) => {
  const isCsf = id === 'csf-2026';
  const coverSrc = isCsf ? csfCover : mplbCover;
  const coverAlt = isCsf
    ? 'Chaos, Solitons & Fractals — Elsevier Journal Cover'
    : 'Modern Physics Letters B — World Scientific Journal Cover';

  return (
    <div className={`pub-artwork-wrap pub-artwork-wrap--${id}`}>
      <motion.div
        className="pub-journal-cover-frame"
        style={{ x: mouse.x * 8, y: mouse.y * 6 }}
      >
        <img src={coverSrc} alt={coverAlt} className="pub-journal-cover-img" />
      </motion.div>

      <div className="pub-artwork-caption-bar">
        <span>{isCsf ? 'ELSEVIER · VOL. 213' : 'WORLD SCIENTIFIC · MPLB'}</span>
        <span>{isCsf ? 'SOLITON & OPTICAL WAVE' : 'ACTIVATION & WAVE EVOLUTION'}</span>
      </div>
    </div>
  );
};
