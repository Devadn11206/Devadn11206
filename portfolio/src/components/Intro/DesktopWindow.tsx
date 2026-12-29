import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Maximize2, Minimize2, Minus, X } from 'lucide-react';

interface DesktopWindowProps {
  id: string;
  title: string;
  accent: string;
  zIndex: number;
  minimized: boolean;
  className?: string;
  onFocus: () => void;
  onMinimize: () => void;
  onClose: () => void;
  children: React.ReactNode;
}

export const DesktopWindow: React.FC<DesktopWindowProps> = ({
  title,
  accent,
  zIndex,
  minimized,
  className = '',
  onFocus,
  onMinimize,
  onClose,
  children,
}) => {
  const [expanded, setExpanded] = useState(false);
  const reduced = useReducedMotion();
  const isDarkAccent = accent === '#244BFF' || accent === '#292929';

  return (
    <motion.section
      className={`os-window ${expanded ? 'os-window--expanded' : ''} ${className}`}
      style={{ zIndex: expanded ? zIndex + 30 : zIndex }}
      drag={!reduced && !expanded}
      dragMomentum={false}
      onPointerDown={onFocus}
      initial={reduced ? false : { opacity: 0, scale: 0.92, y: 18 }}
      animate={{
        opacity: minimized ? 0 : 1,
        scale: minimized ? 0.88 : 1,
        y: 0,
        pointerEvents: minimized ? 'none' : 'auto',
      }}
      exit={reduced ? undefined : { opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      aria-label={title}
    >
      <div
        className="os-window-bar"
        style={{
          backgroundColor: accent,
          color: isDarkAccent ? '#FFFFFF' : '#292929',
        }}
      >
        <div className="os-window-title-group">
          <span className="os-window-dot" />
          <span className="os-window-title">{title}</span>
        </div>

        <div className="os-window-controls" onPointerDown={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="os-win-btn"
            onClick={onMinimize}
            aria-label={`Minimize ${title}`}
          >
            <Minus size={12} />
          </button>
          <button
            type="button"
            className="os-win-btn"
            onClick={() => setExpanded((e) => !e)}
            aria-label={expanded ? `Restore ${title}` : `Expand ${title}`}
          >
            {expanded ? <Minimize2 size={11} /> : <Maximize2 size={11} />}
          </button>
          <button
            type="button"
            className="os-win-btn"
            onClick={onClose}
            aria-label={`Close ${title}`}
          >
            <X size={12} />
          </button>
        </div>
      </div>

      <div className="os-window-content">{children}</div>
    </motion.section>
  );
};
