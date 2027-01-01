import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PUBLICATION_STATS } from './publicationData';
import { PublisherIdentity } from './PublisherIdentity';

interface AnimatedCounterProps {
  target: number;
  label: string;
  delay: number;
  inView: boolean;
}

const PublicationCounter: React.FC<AnimatedCounterProps> = ({
  target,
  label,
  delay,
  inView,
}) => {
  const [count, setCount] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    if (reduced || target <= 0) {
      setCount(Math.max(0, target));
      return;
    }
    const timeout = window.setTimeout(() => {
      let current = 0;
      const step = window.setInterval(() => {
        current += 1;
        setCount(current);
        if (current >= target) {
          window.clearInterval(step);
        }
      }, 140);
      return () => window.clearInterval(step);
    }, delay * 1000);

    return () => window.clearTimeout(timeout);
  }, [inView, target, delay, reduced]);

  return (
    <div className="pub-stat-item">
      <span className="pub-stat-num">{String(count).padStart(2, '0')}</span>
      <span className="pub-stat-label">{label}</span>
    </div>
  );
};

export const PublicationIntro: React.FC = () => {
  const [entered, setEntered] = useState(false);
  const reduced = useReducedMotion();

  return (
    <motion.div
      className="pub-intro"
      onViewportEnter={() => setEntered(true)}
      viewport={{ once: true, amount: 0.25 }}
    >
      {/* Outlined background number 03 */}
      <motion.span
        className="pub-bg-num"
        aria-hidden="true"
        initial={reduced ? false : { opacity: 0, scale: 0.92 }}
        animate={entered ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        03
      </motion.span>

      {/* Phase 1: Archive Arrival */}
      <div className="pub-arrival-row">
        <motion.span
          className="section-label"
          initial={reduced ? false : { opacity: 0, letterSpacing: '0.28em' }}
          animate={entered ? { opacity: 1, letterSpacing: '0.14em' } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          03 / PUBLICATIONS
        </motion.span>
        <span className="pub-archive-tag">THE RESEARCH ARCHIVE</span>
      </div>

      <motion.div
        className="pub-arrival-line"
        initial={reduced ? false : { scaleX: 0 }}
        animate={entered ? { scaleX: 1 } : {}}
        transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Phase 2: Kinetic Typography */}
      <h2 className="pub-kinetic-headline" aria-label="Ideas. Equations. Discoveries.">
        <span className="pub-word-mask">
          <motion.span
            className="pub-kinetic-word"
            initial={reduced ? false : { y: '108%' }}
            animate={entered ? { y: '0%' } : {}}
            transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            IDEAS.
          </motion.span>
        </span>
        <span className="pub-word-mask">
          <motion.span
            className="pub-kinetic-word"
            initial={reduced ? false : { y: '108%' }}
            animate={entered ? { y: '0%' } : {}}
            transition={{ duration: 0.7, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            EQUATIONS.
          </motion.span>
        </span>
        <span className="pub-word-mask">
          <motion.span
            className="pub-kinetic-word pub-kinetic-word--accent"
            initial={reduced ? false : { y: '108%', scale: 0.94 }}
            animate={entered ? { y: '0%', scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
          >
            DISCOVERIES.
          </motion.span>
        </span>
      </h2>

      {/* Phase 3: Introductory Statement */}
      <motion.div
        className="pub-statements"
        initial={reduced ? false : { opacity: 0, y: 16 }}
        animate={entered ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 1.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="pub-lead-statement">
          Research is where mathematical curiosity meets computational exploration.
        </p>
        <p className="pub-support-statement">
          A selection of my research contributions exploring nonlinear dynamics, scientific machine
          learning and physics-informed computational methods.
        </p>
      </motion.div>

      {/* Phase 4: Publisher Identities Emerge */}
      <motion.div
        className="pub-publishers-strip"
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={entered ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 1.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <PublisherIdentity publisher="Elsevier" compact />
        <span className="pub-publisher-sep" aria-hidden="true">×</span>
        <PublisherIdentity publisher="World Scientific" compact />
      </motion.div>

      {/* Phase 5: Verified Publication Statistics */}
      <motion.div
        className="pub-stats-bar"
        initial={reduced ? false : { opacity: 0, y: 14 }}
        animate={entered ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.65, delay: 1.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <PublicationCounter
          target={PUBLICATION_STATS.published}
          label="Published."
          delay={1.95}
          inView={entered}
        />
        {PUBLICATION_STATS.accepted > 0 && (
          <PublicationCounter
            target={PUBLICATION_STATS.accepted}
            label="Accepted."
            delay={2.15}
            inView={entered}
          />
        )}
        <PublicationCounter
          target={PUBLICATION_STATS.total}
          label="Total papers."
          delay={2.35}
          inView={entered}
        />
      </motion.div>
    </motion.div>
  );
};
