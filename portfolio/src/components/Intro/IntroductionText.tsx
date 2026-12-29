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
      <motion.p
        className="intro-greeting"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 3.1, ease: [0.22, 1, 0.36, 1] }}
      >
        Hello, I&apos;m Devanandu.
      </motion.p>

      <motion.h2
        className="intro-statement"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 3.35, ease: [0.22, 1, 0.36, 1] }}
      >
        Exploring the intersection of intelligence, mathematics and computation.
      </motion.h2>

      <motion.div
        className="intro-roles"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 3.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {ROLES.map((role) => (
          <span key={role} className="intro-role-pill">
            {role}
          </span>
        ))}
      </motion.div>

      <motion.p
        className="intro-supporting"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 4.15, ease: [0.22, 1, 0.36, 1] }}
      >
        Researching. Building. Exploring.
      </motion.p>
    </div>
  );
};
