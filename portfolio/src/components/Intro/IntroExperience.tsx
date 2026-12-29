import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { OpeningWordmark } from './OpeningWordmark';
import { KineticNameReveal } from './KineticNameReveal';
import { PortraitReveal } from './PortraitReveal';
import { FloatingGeometry } from './FloatingGeometry';
import { IntroductionText } from './IntroductionText';
import './IntroExperience.css';

interface IntroExperienceProps {
  onComplete: () => void;
}

export const IntroExperience: React.FC<IntroExperienceProps> = ({ onComplete }) => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timer = window.setTimeout(() => {
      onComplete();
    }, 6200);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <motion.div
      className="intro-overlay"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <FloatingGeometry mouse={mouse} />

      <div className="container intro-stage">
        <div className="intro-top-bar">
          <OpeningWordmark />
          <motion.button
            type="button"
            className="intro-skip-btn"
            onClick={onComplete}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <span>Skip intro</span>
            <ArrowRight size={14} />
          </motion.button>
        </div>

        <div className="intro-main-grid">
          <div className="intro-left-col">
            <KineticNameReveal />
            <IntroductionText />
          </div>

          <div className="intro-right-col">
            <PortraitReveal />
          </div>
        </div>
      </div>
    </motion.div>
  );
};
