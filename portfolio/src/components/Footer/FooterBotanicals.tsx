import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const FooterBotanicals: React.FC = () => {
  const reduced = useReducedMotion();

  return (
    <div className="footer-botanicals" aria-hidden="true">
      {/* Top-right botanical sprig */}
      <motion.svg
        className="footer-flora footer-flora--tr"
        viewBox="0 0 110 110"
        fill="none"
        animate={reduced ? {} : { rotate: [0, 3.5, 0], y: [0, -5, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M 18 96 Q 48 64 72 30" stroke="#292929" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M 42 70 Q 24 62 26 48 Q 42 52 42 70 Z" fill="#A7E8CE" stroke="#292929" strokeWidth="1.2" />
        <path d="M 56 50 Q 76 48 80 34 Q 62 32 56 50 Z" fill="#E8F044" stroke="#292929" strokeWidth="1.2" />
        <g transform="translate(74, 28)">
          <circle cx="0" cy="-9" r="5.5" fill="#F2B5C4" stroke="#292929" strokeWidth="1.2" />
          <circle cx="8.5" cy="-3" r="5.5" fill="#F2B5C4" stroke="#292929" strokeWidth="1.2" />
          <circle cx="5.5" cy="7" r="5.5" fill="#F2B5C4" stroke="#292929" strokeWidth="1.2" />
          <circle cx="-5.5" cy="7" r="5.5" fill="#F2B5C4" stroke="#292929" strokeWidth="1.2" />
          <circle cx="-8.5" cy="-3" r="5.5" fill="#F2B5C4" stroke="#292929" strokeWidth="1.2" />
          <circle cx="0" cy="0" r="4" fill="#FF593D" stroke="#292929" strokeWidth="1.2" />
        </g>
      </motion.svg>

      {/* Drifting single petal */}
      <motion.svg
        className="footer-flora footer-flora--petal"
        viewBox="0 0 28 28"
        fill="none"
        animate={reduced ? {} : { y: [0, -8, 0], rotate: [10, 26, 10] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M14 3 C20 9 20 19 14 25 C8 19 8 9 14 3 Z" fill="#FF593D" stroke="#292929" strokeWidth="1.2" />
      </motion.svg>
    </div>
  );
};
