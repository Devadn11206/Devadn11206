import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export type OsWindowId = 'profile' | 'research' | 'projects' | 'archive';

export interface DesktopShortcutItem {
  num: string;
  label: string;
  tooltip: string;
  windowId?: OsWindowId;
  href?: string;
  accent: string;
}

export const DESKTOP_SHORTCUTS: DesktopShortcutItem[] = [
  { num: '01', label: 'ABOUT ME', tooltip: 'Open Personal Identity', windowId: 'profile', accent: '#E8F044' },
  { num: '02', label: 'RESEARCH LAB', tooltip: 'Open Research Notebook', windowId: 'research', accent: '#244BFF' },
  { num: '03', label: 'PROJECT WORKSPACE', tooltip: 'Explore 06 Systems', windowId: 'projects', accent: '#A7E8CE' },
  { num: '04', label: 'PUBLICATIONS', tooltip: 'Open Research Archive', windowId: 'archive', accent: '#FF593D' },
  { num: '05', label: 'ACHIEVEMENTS', tooltip: 'View Honors & Awards', windowId: 'archive', accent: '#F2B5C4' },
  { num: '06', label: 'CONTACT', tooltip: 'Jump to Contact', href: '#contact', accent: '#E8F044' },
];

const ShortcutSvg: React.FC<{ num: string; accent: string }> = ({ num, accent }) => (
  <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="32" height="32" fill={accent} stroke="#292929" strokeWidth="1.8" />
    {num === '01' && <circle cx="18" cy="18" r="7" fill="#F4F0E6" stroke="#292929" strokeWidth="1.6" />}
    {num === '02' && <path d="M 7 18 Q 12 8, 18 18 T 29 18" stroke="#FFFFFF" strokeWidth="2.2" />}
    {num === '03' && (
      <>
        <rect x="8" y="10" width="9" height="7" fill="#F4F0E6" stroke="#292929" strokeWidth="1.4" />
        <rect x="19" y="19" width="9" height="7" fill="#244BFF" stroke="#292929" strokeWidth="1.4" />
      </>
    )}
    {num === '04' && (
      <>
        <line x1="10" y1="13" x2="26" y2="13" stroke="#FFFFFF" strokeWidth="2" />
        <line x1="10" y1="19" x2="26" y2="19" stroke="#FFFFFF" strokeWidth="2" />
        <line x1="10" y1="25" x2="20" y2="25" stroke="#E8F044" strokeWidth="2" />
      </>
    )}
    {num === '05' && (
      <path
        d="M18 7 L20.5 14.5 L28 17 L20.5 19.5 L18 27 L15.5 19.5 L8 17 L15.5 14.5 Z"
        fill="#E8F044"
        stroke="#292929"
        strokeWidth="1.4"
      />
    )}
    {num === '06' && (
      <>
        <rect x="8" y="11" width="20" height="14" fill="#F4F0E6" stroke="#292929" strokeWidth="1.5" />
        <path d="M 8 11 L 18 19 L 28 11" stroke="#292929" strokeWidth="1.5" />
      </>
    )}
  </svg>
);

interface DesktopShortcutsProps {
  onOpenWindow: (id: OsWindowId) => void;
  onNavigateSection: (href: string) => void;
}

export const DesktopShortcuts: React.FC<DesktopShortcutsProps> = ({
  onOpenWindow,
  onNavigateSection,
}) => {
  const reduced = useReducedMotion();

  return (
    <nav className="os-shortcuts-rail" aria-label="Desktop Shortcuts">
      {DESKTOP_SHORTCUTS.map((sc, idx) => (
        <motion.button
          key={sc.num}
          type="button"
          className="os-shortcut-btn"
          title={sc.tooltip}
          onClick={() => {
            if (sc.windowId) onOpenWindow(sc.windowId);
            else if (sc.href) onNavigateSection(sc.href);
          }}
          initial={reduced ? false : { opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
          whileHover={reduced ? undefined : { x: 4 }}
        >
          <ShortcutSvg num={sc.num} accent={sc.accent} />
          <div className="os-shortcut-text">
            <span className="os-shortcut-num">{sc.num}</span>
            <span className="os-shortcut-label">{sc.label}</span>
          </div>
        </motion.button>
      ))}
    </nav>
  );
};
