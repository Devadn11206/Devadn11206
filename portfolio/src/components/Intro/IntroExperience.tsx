import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { OpeningWordmark } from './OpeningWordmark';
import { CoordinateGrid } from './CoordinateGrid';
import { KineticNameReveal } from './KineticNameReveal';
import { PortraitReveal } from './PortraitReveal';
import { FloatingGeometry } from './FloatingGeometry';
import { IntroductionText } from './IntroductionText';
import './IntroExperience.css';

interface IntroExperienceProps {
  onComplete: () => void;
}

const SCENE_TITLES = [
  '01 · WORDMARK',
  '02 · COORDINATE FIELD',
  '03 · KINETIC IDENTITY',
  '04 · GEOMETRIC BLOOM',
  '05 · PORTRAIT REVEAL',
  '06 · GOVERNING OPERATOR',
  '07 · SALUTATION',
  '08 · THESIS',
  '09 · DISCIPLINES',
  '10 · ENTERING STUDIO',
];

export const IntroExperience: React.FC<IntroExperienceProps> = ({ onComplete }) => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [sceneIndex, setSceneIndex] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const thresholds = [0, 800, 1700, 2600, 3600, 4700, 5700, 6700, 7700, 9000];
    const interval = window.setInterval(() => {
      const elapsed = performance.now() - start;
      let current = 0;
      for (let i = thresholds.length - 1; i >= 0; i--) {
        if (elapsed >= thresholds[i]) {
          current = i;
          break;
        }
      }
      setSceneIndex(current);
    }, 150);

    const endTimer = window.setTimeout(() => {
      onComplete();
    }, 9600);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(endTimer);
    };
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

  const progressPct = ((sceneIndex + 1) / 10) * 100;

  return (
    <motion.div
      className="intro-overlay"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <CoordinateGrid />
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
            transition={{ delay: 0.5, duration: 0.5 }}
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

        <div className="intro-hud-footer">
          <span className="intro-scene-label">{SCENE_TITLES[sceneIndex]}</span>
          <div className="intro-progress-track" aria-hidden="true">
            <motion.div
              className="intro-progress-fill"
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <span className="intro-scene-count">
            {String(sceneIndex + 1).padStart(2, '0')} / 10
          </span>
        </div>
      </div>
    </motion.div>
  );
};
