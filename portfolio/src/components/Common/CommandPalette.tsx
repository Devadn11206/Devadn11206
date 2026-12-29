import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, ArrowRight, CornerDownLeft, Check } from 'lucide-react';
import { PERSONAL_INFO, PUBLICATIONS } from '../../data/portfolioData';
import { PROJECTS_EXHIBITION } from '../Projects/projectsData';
import './CommandPalette.css';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenCV: () => void;
  onToggleTheme: () => void;
  theme: 'light' | 'dark';
  onToggleCursor: () => void;
  cursorEnabled: boolean;
  onReplayIntro: () => void;
}

interface CommandItem {
  id: string;
  group: 'CHAPTERS' | 'PROJECTS' | 'ACTIONS' | 'LINKS';
  label: string;
  hint: string;
  action: () => void;
}

const CHAPTER_COMMANDS = [
  { id: 'hero', label: '01 · Hero', hint: 'Top' },
  { id: 'about', label: '02 · About Me', hint: 'Story & Interests' },
  { id: 'research', label: '03 · Research Lab', hint: 'PINNs & Solitons' },
  { id: 'publications', label: '04 · Publications', hint: '2026 Journals' },
  { id: 'projects', label: '05 · Selected Work', hint: '6 AI Systems' },
  { id: 'experience', label: '06 · Experience', hint: 'Research & Industry' },
  { id: 'skills', label: '07 · Technical Ecosystem', hint: 'Stack' },
  { id: 'achievements', label: '08 · Honors & Certifications', hint: 'Awards' },
  { id: 'next-chapter', label: '09 · Next Stop: Germany', hint: "Master's Horizon" },
  { id: 'contact', label: '10 · Contact', hint: 'Get in touch' },
];

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onOpenCV,
  onToggleTheme,
  theme,
  onToggleCursor,
  cursorEnabled,
  onReplayIntro,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const items = useMemo<CommandItem[]>(() => {
    const chapters: CommandItem[] = CHAPTER_COMMANDS.map((c) => ({
      id: `chap-${c.id}`,
      group: 'CHAPTERS',
      label: c.label,
      hint: c.hint,
      action: () => {
        onClose();
        document.getElementById(c.id)?.scrollIntoView({ behavior: 'smooth' });
      },
    }));

    const projects: CommandItem[] = PROJECTS_EXHIBITION.map((p) => ({
      id: `proj-${p.id}`,
      group: 'PROJECTS',
      label: `${p.num} · ${p.name}`,
      hint: p.category,
      action: () => {
        onClose();
        const el = document.getElementById(`project-${p.id}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(() => el.click(), 380);
        } else {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        }
      },
    }));

    const actions: CommandItem[] = [
      {
        id: 'act-cv',
        group: 'ACTIONS',
        label: 'Open Academic & Engineering CV',
        hint: 'View / Download PDF',
        action: () => {
          onClose();
          onOpenCV();
        },
      },
      {
        id: 'act-theme',
        group: 'ACTIONS',
        label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        hint: 'Theme',
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'act-cursor',
        group: 'ACTIONS',
        label: cursorEnabled ? 'Disable Botanical Floral Cursor' : 'Enable Botanical Floral Cursor',
        hint: 'Cursor',
        action: () => {
          onToggleCursor();
          onClose();
        },
      },
      {
        id: 'act-intro',
        group: 'ACTIONS',
        label: 'Replay Devanandu OS Intro',
        hint: '7-Scene Intro',
        action: () => {
          onClose();
          onReplayIntro();
        },
      },
      {
        id: 'act-email',
        group: 'ACTIONS',
        label: copied ? 'Copied ddevanandu003@gmail.com!' : `Copy Email (${PERSONAL_INFO.email})`,
        hint: 'Clipboard',
        action: () => {
          void navigator.clipboard?.writeText(PERSONAL_INFO.email);
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
            onClose();
          }, 650);
        },
      },
    ];

    const links: CommandItem[] = [
      {
        id: 'lnk-github',
        group: 'LINKS',
        label: 'Open GitHub Profile',
        hint: 'github.com/Devadn11206',
        action: () => {
          window.open(PERSONAL_INFO.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'lnk-linkedin',
        group: 'LINKS',
        label: 'Open LinkedIn Profile',
        hint: 'in/ddevanandu003',
        action: () => {
          window.open(PERSONAL_INFO.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'lnk-scholar',
        group: 'LINKS',
        label: 'Open Google Scholar',
        hint: 'Publications',
        action: () => {
          window.open(PERSONAL_INFO.googleScholar, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      ...PUBLICATIONS.map((pub, idx) => ({
        id: `lnk-pub-${idx}`,
        group: 'LINKS' as const,
        label: `DOI: ${pub.journal}`,
        hint: pub.status,
        action: () => {
          window.open(pub.doi, '_blank', 'noopener,noreferrer');
          onClose();
        },
      })),
    ];

    return [...actions, ...chapters, ...projects, ...links];
  }, [copied, cursorEnabled, onClose, onOpenCV, onReplayIntro, onToggleCursor, onToggleTheme, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].action();
    }
  };

  return (
    <div
      className="cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      onClick={onClose}
      onKeyDown={handleKeyDown}
    >
      <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-search-bar">
          <Search size={16} className="cmd-search-icon" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to chapter, project, CV, dark mode..."
            className="cmd-input"
            aria-label="Search commands"
          />
          <button type="button" className="cmd-esc-badge" onClick={onClose}>
            ESC
          </button>
        </div>

        <div className="cmd-list" role="listbox">
          {filtered.length === 0 ? (
            <div className="cmd-empty">No matching sections or commands.</div>
          ) : (
            filtered.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  className={`cmd-row ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.action}
                >
                  <span className="cmd-group-pill">{item.group}</span>
                  <span className="cmd-row-label">{item.label}</span>
                  <span className="cmd-row-hint">
                    {item.id === 'act-email' && copied ? <Check size={13} /> : item.hint}
                  </span>
                  <ArrowRight size={14} className="cmd-row-arrow" />
                </button>
              );
            })
          )}
        </div>

        <div className="cmd-footer">
          <span>↑↓ Navigate</span>
          <span>
            <CornerDownLeft size={12} /> Open
          </span>
          <span>Ctrl + K / ⌘ + K</span>
        </div>
      </div>
    </div>
  );
};
