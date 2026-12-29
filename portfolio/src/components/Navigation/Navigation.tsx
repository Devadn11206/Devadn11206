import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import './Navigation.css';

const NAV_ITEMS = [
  { label: 'WORK', href: '#projects' },
  { label: 'RESEARCH', href: '#research' },
  { label: 'ABOUT', href: '#about' },
  { label: 'CONTACT', href: '#contact' },
];

interface NavigationProps {
  onReplayIntro: () => void;
  cursorEnabled: boolean;
  onToggleCursor: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  onReplayIntro,
  cursorEnabled,
  onToggleCursor,
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      className={`nav-header ${scrolled ? 'nav-header--scrolled' : ''}`}
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container nav-inner">
        <motion.a href="#hero" className="nav-wordmark" aria-label="Home" layoutId="hero-wordmark">
          <span className="nav-wordmark-dot" />
          <span>{PERSONAL_INFO.wordmark}</span>
        </motion.a>

        <nav className="nav-links" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.label} href={item.href} className="nav-link">
              <span>{item.label}</span>
              <span className="nav-link-line" />
            </a>
          ))}

          <button
            type="button"
            className="nav-replay-btn"
            onClick={onToggleCursor}
            title="Toggle botanical floral cursor"
            aria-pressed={cursorEnabled}
          >
            <Sparkles size={13} />
            <span>{cursorEnabled ? 'FLORA ON' : 'FLORA OFF'}</span>
          </button>

          <button
            type="button"
            className="nav-replay-btn"
            onClick={onReplayIntro}
            title="Replay cinematic introduction"
          >
            <RotateCcw size={13} />
            <span>INTRO</span>
          </button>
        </nav>
      </div>
    </motion.header>
  );
};
