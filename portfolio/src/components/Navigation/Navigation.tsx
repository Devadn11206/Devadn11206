import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Sparkles, FileText, Moon, Sun } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import './Navigation.css';

const NAV_ITEMS = [
  { label: 'ABOUT', href: '#about', id: 'about' },
  { label: 'RESEARCH', href: '#research', id: 'research' },
  { label: 'PAPERS', href: '#publications', id: 'publications' },
  { label: 'WORK', href: '#projects', id: 'projects' },
  { label: 'EXPERIENCE', href: '#experience', id: 'experience' },
  { label: 'SKILLS', href: '#skills', id: 'skills' },
  { label: 'HONORS', href: '#achievements', id: 'achievements' },
  { label: 'GERMANY', href: '#next-chapter', id: 'next-chapter' },
  { label: 'CONTACT', href: '#contact', id: 'contact' },
];

interface NavigationProps {
  onReplayIntro: () => void;
  cursorEnabled: boolean;
  onToggleCursor: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenCV: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  onReplayIntro,
  cursorEnabled,
  onToggleCursor,
  theme,
  onToggleTheme,
  onOpenCV,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = [
      'about',
      'research',
      'publications',
      'projects',
      'experience',
      'skills',
      'achievements',
      'next-chapter',
      'contact',
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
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
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.label}
                href={item.href}
                className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
              >
                <span>{item.label}</span>
                <span className="nav-link-line" />
              </a>
            );
          })}

          <button
            type="button"
            className="nav-replay-btn"
            onClick={onOpenCV}
            title="View & print Academic CV"
          >
            <FileText size={13} />
            <span>CV</span>
          </button>

          <button
            type="button"
            className="nav-replay-btn"
            onClick={onToggleTheme}
            title="Toggle Light / Dark reading mode"
            aria-pressed={theme === 'dark'}
          >
            {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
            <span>{theme === 'dark' ? 'LIGHT' : 'DARK'}</span>
          </button>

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
