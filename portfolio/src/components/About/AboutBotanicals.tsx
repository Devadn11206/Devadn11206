import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface AboutBotanicalsProps {
  mouse: { x: number; y: number };
}

export const AboutBotanicals: React.FC<AboutBotanicalsProps> = ({ mouse }) => {
  const reduced = useReducedMotion();

  return (
    <div className="about-botanicals" aria-hidden="true">
      {/* Top-right delicate 5-petal botanical sprig */}
      <motion.svg
        className="about-flora about-flora--tr"
        viewBox="0 0 120 120"
        fill="none"
        animate={reduced ? {} : { rotate: [0, 4, 0], y: [0, -6, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        style={reduced ? undefined : { x: mouse.x * 14, y: mouse.y * 10 }}
      >
        <path
          d="M 20 105 Q 52 72 78 34"
          stroke="#292929"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M 46 76 Q 28 66 30 52 Q 46 56 46 76 Z"
          fill="#A7E8CE"
          stroke="#292929"
          strokeWidth="1.2"
        />
        <path
          d="M 62 56 Q 82 54 86 40 Q 68 38 62 56 Z"
          fill="#6B9E78"
          stroke="#292929"
          strokeWidth="1.2"
        />
        <g transform="translate(80, 30)">
          <circle cx="0" cy="-10" r="6.5" fill="#F2B5C4" stroke="#292929" strokeWidth="1.2" />
          <circle cx="9.5" cy="-3" r="6.5" fill="#F2B5C4" stroke="#292929" strokeWidth="1.2" />
          <circle cx="6" cy="8" r="6.5" fill="#F2B5C4" stroke="#292929" strokeWidth="1.2" />
          <circle cx="-6" cy="8" r="6.5" fill="#F2B5C4" stroke="#292929" strokeWidth="1.2" />
          <circle cx="-9.5" cy="-3" r="6.5" fill="#F2B5C4" stroke="#292929" strokeWidth="1.2" />
          <circle cx="0" cy="0" r="4.5" fill="#E8F044" stroke="#292929" strokeWidth="1.2" />
        </g>
      </motion.svg>

      {/* Bottom-left wildflower & floating petal */}
      <motion.svg
        className="about-flora about-flora--bl"
        viewBox="0 0 100 100"
        fill="none"
        animate={reduced ? {} : { rotate: [0, -5, 0], y: [0, 5, 0] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
        style={reduced ? undefined : { x: mouse.x * -12, y: mouse.y * -8 }}
      >
        <path d="M 50 92 Q 48 64 52 38" stroke="#292929" strokeWidth="1.4" />
        <path
          d="M 50 68 Q 32 62 30 48 Q 46 50 50 68 Z"
          fill="#A7E8CE"
          stroke="#292929"
          strokeWidth="1.2"
        />
        <g transform="translate(52, 32)">
          <ellipse cx="0" cy="-10" rx="4.5" ry="9" fill="#FF593D" stroke="#292929" strokeWidth="1.2" />
          <ellipse cx="0" cy="10" rx="4.5" ry="9" fill="#FF593D" stroke="#292929" strokeWidth="1.2" />
          <ellipse cx="-10" cy="0" rx="9" ry="4.5" fill="#FF593D" stroke="#292929" strokeWidth="1.2" />
          <ellipse cx="10" cy="0" rx="9" ry="4.5" fill="#FF593D" stroke="#292929" strokeWidth="1.2" />
          <circle cx="0" cy="0" r="4" fill="#E8F044" stroke="#292929" strokeWidth="1.2" />
        </g>
      </motion.svg>

      {/* Floating detached petal */}
      <motion.svg
        className="about-flora about-flora--petal"
        viewBox="0 0 32 32"
        fill="none"
        animate={reduced ? {} : { y: [0, -10, 0], rotate: [12, 28, 12] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={reduced ? undefined : { x: mouse.x * 18, y: mouse.y * -14 }}
      >
        <path
          d="M16 4 C22 10 22 22 16 28 C10 22 10 10 16 4 Z"
          fill="#F2B5C4"
          stroke="#292929"
          strokeWidth="1.2"
        />
      </motion.svg>
    </div>
  );
};
