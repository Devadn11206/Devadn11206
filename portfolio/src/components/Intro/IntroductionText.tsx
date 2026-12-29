import React from 'react';
import { motion } from 'framer-motion';

const ROLES = [
  'AI/ML ENGINEER',
  'SCIENTIFIC ML RESEARCHER',
  'COMPUTATIONAL MATHEMATICS',
];

export const IntroductionText: React.FC = () => {
  return (
    <div className="intro-story-block">
      {/* Scene 7: Personal Greeting (5.7s) */}
      <motion.div
        className="intro-greeting-wrap"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 5.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="intro-greeting">Hello, I&apos;m Devanandu.</p>
        <motion.span
          className="intro-greeting-underline"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, delay: 5.95, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.div>

      {/* Scene 8: Thesis Statement (6.7s) */}
      <motion.h2
        className="intro-statement"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 6.7, ease: [0.22, 1, 0.36, 1] }}
      >
        Exploring the intersection of intelligence, mathematics and computation.
      </motion.h2>

      {/* Scene 9: Identity Pillars & Supporting Triplet (7.7s) */}
      <motion.div
        className="intro-roles"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 7.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {ROLES.map((role, idx) => (
          <motion.span
            key={role}
            className="intro-role-pill"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 7.75 + idx * 0.12 }}
          >
            {role}
          </motion.span>
        ))}
      </motion.div>

      <motion.p
        className="intro-supporting"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.65, delay: 8.25, ease: [0.22, 1, 0.36, 1] }}
      >
        Researching. Building. Exploring.
      </motion.p>
    </div>
  );
};
