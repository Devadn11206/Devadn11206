import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { FileText, Moon, Sun, ArrowUp, Search } from 'lucide-react';
import './SideEditorialRails.css';

interface SideEditorialRailsProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenCV: () => void;
  onOpenPalette: () => void;
}

const CHAPTERS = [
  { num: '01', label: 'HERO', id: 'hero' },
  { num: '02', label: 'ABOUT', id: 'about' },
  { num: '03', label: 'LAB', id: 'research' },
  { num: '04', label: 'PAPERS', id: 'publications' },
  { num: '05', label: 'WORK', id: 'projects' },
  { num: '06', label: 'EXP', id: 'experience' },
  { num: '07', label: 'SKILLS', id: 'skills' },
  { num: '08', label: 'HONORS', id: 'achievements' },
  { num: '09', label: 'GERMANY', id: 'next-chapter' },
  { num: '10', label: 'CONTACT', id: 'contact' },
];

export const SideEditorialRails: React.FC<SideEditorialRailsProps> = ({
  theme,
  onToggleTheme,
  onOpenCV,
  onOpenPalette,
}) => {
  const reduced = useReducedMotion();
  const [scrollPct, setScrollPct] = useState(0);
  const [scrollDeg, setScrollDeg] = useState(0);
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const y = window.scrollY;
      setScrollPct(Math.min(100, Math.max(0, (y / max) * 100)));
      if (!reduced) {
        setScrollDeg((y * 0.14) % 360);
      }

      // Compute active chapter reliably even for lazy-loaded Suspense sections
      const triggerY = window.innerHeight * 0.38;
      let current = CHAPTERS[0].id;
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerY) {
            current = ch.id;
          }
        }
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reduced]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="side-rails-layer" aria-hidden="false">
      {/* 1. Left-Edge Editorial Chapter Ruler */}
      <nav className="left-chapter-ruler" aria-label="Chapter index">
        <div className="ruler-track">
          <div className="ruler-progress" style={{ height: `${scrollPct}%` }} />
        </div>
        <div className="ruler-ticks">
          {CHAPTERS.map((ch) => {
            const isActive = activeId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                className={`ruler-tick ${isActive ? 'is-active' : ''}`}
                onClick={() => scrollToSection(ch.id)}
                title={`${ch.num} · ${ch.label}`}
                aria-label={`Jump to ${ch.label}`}
              >
                <span className="ruler-dot" />
                <span className="ruler-num">{ch.num}</span>
                <span className="ruler-label">{ch.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* 2. Notebook Marginalia (Outer Gutters) */}
      <div className="side-marginalia side-marginalia--left" aria-hidden="true">
        <span>iψₜ + ½ψₓₓ + |ψ|²ψ = 0</span>
      </div>
      <div className="side-marginalia side-marginalia--right" aria-hidden="true">
        <span>GERMANY · 51.16°N</span>
      </div>

      {/* 3. Right-Edge Quick Rail */}
      <aside className="right-quick-rail" aria-label="Quick actions">
        <button
          type="button"
          className="quick-rail-btn"
          onClick={onOpenPalette}
          title="Command Palette (Ctrl + K)"
          aria-label="Open Command Palette"
        >
          <Search size={14} />
          <span>⌘K</span>
        </button>
        <button
          type="button"
          className="quick-rail-btn"
          onClick={onOpenCV}
          title="Open Academic CV"
          aria-label="Open Academic CV"
        >
          <FileText size={15} />
          <span>CV</span>
        </button>
        <button
          type="button"
          className="quick-rail-btn"
          onClick={onToggleTheme}
          title="Toggle Dark / Light Mode"
          aria-label="Toggle Dark or Light Mode"
        >
          {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
        </button>
        <button
          type="button"
          className="quick-rail-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })}
          title="Back to top"
          aria-label="Back to top"
        >
          <ArrowUp size={15} />
        </button>
      </aside>

      {/* 4. Scroll-Reactive Circular Editorial Stamp */}
      <div
        className="right-editorial-stamp"
        aria-hidden="true"
        style={{ transform: `rotate(${scrollDeg}deg)` }}
      >
        <svg viewBox="0 0 110 110" width="76" height="76">
          <defs>
            <path
              id="stampCirclePath"
              d="M 55, 55 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
            />
          </defs>
          <circle cx="55" cy="55" r="50" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 3" />
          <text className="stamp-ring-text">
            <textPath href="#stampCirclePath">
              IDEAS INTO INTELLIGENCE · 2026 ·
            </textPath>
          </text>
          <circle cx="55" cy="55" r="11" fill="var(--sunshine)" stroke="#18191E" strokeWidth="1.5" />
          <circle cx="55" cy="55" r="4" fill="var(--cobalt)" />
        </svg>
      </div>
    </div>
  );
};
