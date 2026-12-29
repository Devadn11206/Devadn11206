import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import portraitImg from '../../assets/portrait.jpg';

const IDENTITY_TAGS = [
  'AI/ML ENGINEER',
  'SCIENTIFIC ML RESEARCHER',
  'COMPUTATIONAL MATHEMATICS',
];

export const ProfileWindow: React.FC = () => {
  const reduced = useReducedMotion();

  return (
    <div className="os-profile-layout">
      <div className="os-profile-portrait-col">
        <div className="os-portrait-backing" aria-hidden="true" />
        <motion.div
          className="os-portrait-frame"
          layoutId="hero-portrait"
          initial={
            reduced
              ? false
              : { clipPath: 'inset(100% 0% 0% 0% round 140px 140px 12px 12px)' }
          }
          animate={{ clipPath: 'inset(0% 0% 0% 0% round 140px 140px 12px 12px)' }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src={portraitImg} alt="D. Devanandu" className="os-portrait-img" />
        </motion.div>
      </div>

      <div className="os-profile-info-col">
        <span className="os-profile-kicker">D. DEVANANDU · IDENTITY CARD</span>
        <h2 className="os-profile-greeting">HELLO, I&apos;M DEVANANDU.</h2>
        <p className="os-profile-quote">
          &ldquo;Exploring the intersection of intelligence, mathematics and computation.&rdquo;
        </p>

        <div className="os-profile-tags">
          {IDENTITY_TAGS.map((tag) => (
            <span key={tag} className="os-profile-tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
