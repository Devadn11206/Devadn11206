import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { SceneAwakening } from './SceneAwakening';
import { DesktopShortcuts, type OsWindowId } from './DesktopShortcuts';
import { DesktopWindow } from './DesktopWindow';
import { ProfileWindow } from './ProfileWindow';
import { ResearchWindow } from './ResearchWindow';
import { ProjectWindow } from './ProjectWindow';
import { ArchiveWindow } from './ArchiveWindow';
import './IntroExperience.css';

interface IntroExperienceProps {
  onComplete: () => void;
}

interface WindowState {
  open: boolean;
  minimized: boolean;
  zIndex: number;
}

const SCENE_LABELS = [
  '01 · SYSTEM AWAKENING',
  '02 · DESKTOP ASSEMBLY',
  '03 · PERSONAL IDENTITY',
  '04 · THE RESEARCH LAB',
  '05 · PROJECT WORKSPACE',
  '06 · ARCHIVE & HONORS',
  '07 · ENTER MY WORLD',
];

function playSoftChime(enabled: boolean) {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, ctx.currentTime);
    gain.gain.setValueAtTime(0.03, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.19);
  } catch {
    // Ignore audio errors
  }
}

export const IntroExperience: React.FC<IntroExperienceProps> = ({ onComplete }) => {
  const reduced = useReducedMotion();
  const [scene, setScene] = useState<number>(1);
  const [mode, setMode] = useState<'auto' | 'explore'>('auto');
  const [soundOn, setSoundOn] = useState<boolean>(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [, setTopZ] = useState<number>(10);
  const [windows, setWindows] = useState<Record<OsWindowId, WindowState>>({
    profile: { open: false, minimized: false, zIndex: 4 },
    research: { open: false, minimized: false, zIndex: 3 },
    projects: { open: false, minimized: false, zIndex: 2 },
    archive: { open: false, minimized: false, zIndex: 1 },
  });

  const bringToFront = useCallback(
    (id: OsWindowId) => {
      playSoftChime(soundOn);
      setTopZ((z) => {
        const next = z + 1;
        setWindows((prev) => ({
          ...prev,
          [id]: { open: true, minimized: false, zIndex: next },
        }));
        return next;
      });
    },
    [soundOn]
  );

  // Auto-intro 7-scene choreography
  useEffect(() => {
    if (mode !== 'auto') return;

    const schedule: Array<{ ms: number; run: () => void }> = [
      { ms: 1400, run: () => setScene(2) },
      {
        ms: 2600,
        run: () => {
          setScene(3);
          setWindows((w) => ({ ...w, profile: { open: true, minimized: false, zIndex: 11 } }));
        },
      },
      {
        ms: 4100,
        run: () => {
          setScene(4);
          setWindows((w) => ({ ...w, research: { open: true, minimized: false, zIndex: 12 } }));
        },
      },
      {
        ms: 5600,
        run: () => {
          setScene(5);
          setWindows((w) => ({ ...w, projects: { open: true, minimized: false, zIndex: 13 } }));
        },
      },
      {
        ms: 7100,
        run: () => {
          setScene(6);
          setWindows((w) => ({ ...w, archive: { open: true, minimized: false, zIndex: 14 } }));
        },
      },
      {
        ms: 8600,
        run: () => {
          setScene(7);
          setWindows((w) => ({
            ...w,
            profile: { ...w.profile, zIndex: 20 },
            projects: { ...w.projects, minimized: false, zIndex: 15 },
          }));
        },
      },
      { ms: 10600, run: () => onComplete() },
    ];

    const timers = schedule.map((s) => window.setTimeout(s.run, reduced ? s.ms * 0.35 : s.ms));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [mode, reduced, onComplete]);

  const handleExploreMode = () => {
    setMode((prev) => (prev === 'auto' ? 'explore' : 'auto'));
    if (scene < 2) setScene(2);
    setWindows((w) => ({
      profile: { ...w.profile, open: true },
      research: { ...w.research, open: true },
      projects: { ...w.projects, open: true },
      archive: { ...w.archive, open: true },
    }));
  };

  const handleNavigateSection = (href: string) => {
    onComplete();
    window.setTimeout(() => {
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  };

  const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    setMouse({
      x: (e.clientX / window.innerWidth - 0.5) * 2,
      y: (e.clientY / window.innerHeight - 0.5) * 2,
    });
  };

  return (
    <motion.div
      className={`os-desktop-overlay ${scene === 7 ? 'os-desktop--entering' : ''}`}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <AnimatePresence mode="wait">
        {scene === 1 && <SceneAwakening key="awakening" />}
      </AnimatePresence>

      {scene >= 2 && (
        <div className="os-workspace">
          {/* Pointer-reactive Background Botanical & Orbital Layer */}
          <div className="os-bg-decor garden-hide-mobile" aria-hidden="true">
            <motion.div
              className="os-bg-orbit"
              style={reduced ? undefined : { x: mouse.x * -14, y: mouse.y * -14 }}
            />
            <motion.svg
              className="os-bg-flower"
              width="58"
              height="58"
              viewBox="-29 -29 58 58"
              fill="none"
              style={reduced ? undefined : { x: mouse.x * 18, y: mouse.y * 14 }}
            >
              {[0, 72, 144, 216, 288].map((deg) => (
                <circle
                  key={deg}
                  cx={Math.cos((deg * Math.PI) / 180) * 11}
                  cy={Math.sin((deg * Math.PI) / 180) * 11}
                  r="6.5"
                  fill="#F2B5C4"
                  stroke="#292929"
                  strokeWidth="1.2"
                />
              ))}
              <circle cx="0" cy="0" r="4" fill="#E8F044" stroke="#292929" strokeWidth="1.2" />
            </motion.svg>
          </div>

          {/* Top OS Bar */}
          <header className="os-topbar">
            <div className="os-topbar-left">
              <motion.span className="os-brand-pill" layoutId="hero-wordmark">
                <span className="os-brand-dot" />
                D. DEVANANDU / CREATIVE WORKSPACE
              </motion.span>
              <span className="os-clock garden-hide-mobile">{nowStr} · 2026</span>
              <span className="os-status-mini garden-hide-mobile">
                EXPERIMENTING / BUILDING / LEARNING
              </span>
            </div>

            <div className="os-topbar-actions">
              <button
                type="button"
                className={`os-top-btn ${mode === 'explore' ? 'os-top-btn--active' : ''}`}
                onClick={handleExploreMode}
                title="Pause auto intro and explore desktop windows"
              >
                {mode === 'auto' ? <Pause size={12} /> : <Play size={12} />}
                <span>{mode === 'auto' ? 'EXPLORE DESKTOP' : 'RESUME AUTO'}</span>
              </button>

              <button
                type="button"
                className="os-top-btn"
                onClick={() => setSoundOn((s) => !s)}
                aria-label={soundOn ? 'Mute UI sound' : 'Enable UI sound'}
                title={soundOn ? 'Sound On' : 'Sound Muted'}
              >
                {soundOn ? <Volume2 size={13} /> : <VolumeX size={13} />}
              </button>

              <button type="button" className="os-top-btn" onClick={onComplete}>
                <span>SKIP INTRO</span>
              </button>

              <button type="button" className="os-enter-btn" onClick={onComplete}>
                <span>ENTER PORTFOLIO</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </header>

          {/* Desktop Canvas */}
          <div className="os-canvas">
            <div className="os-left-rail">
              <DesktopShortcuts
                onOpenWindow={(id) => {
                  setMode('explore');
                  bringToFront(id);
                }}
                onNavigateSection={handleNavigateSection}
              />

              {/* Currently Exploring Mini Widget */}
              <div className="os-exploring-widget garden-hide-mobile">
                <span className="os-exploring-title">CURRENTLY EXPLORING</span>
                <ul className="os-exploring-list">
                  <li>Scientific Machine Learning</li>
                  <li>Physics-Informed Neural Networks</li>
                  <li>Reinforcement Learning</li>
                  <li>Computational Mathematics</li>
                </ul>
              </div>
            </div>

            <div className="os-windows-stage">
              <AnimatePresence>
                {windows.profile.open && (
                  <DesktopWindow
                    key="profile"
                    id="profile"
                    title="01 · IDENTITY — D. DEVANANDU"
                    accent="#E8F044"
                    zIndex={windows.profile.zIndex}
                    minimized={windows.profile.minimized}
                    className="os-window--profile"
                    onFocus={() => bringToFront('profile')}
                    onMinimize={() =>
                      setWindows((w) => ({ ...w, profile: { ...w.profile, minimized: true } }))
                    }
                    onClose={() =>
                      setWindows((w) => ({ ...w, profile: { ...w.profile, open: false } }))
                    }
                  >
                    <ProfileWindow />
                  </DesktopWindow>
                )}

                {windows.research.open && (
                  <DesktopWindow
                    key="research"
                    id="research"
                    title="02 · RESEARCH LAB — SCIML"
                    accent="#244BFF"
                    zIndex={windows.research.zIndex}
                    minimized={windows.research.minimized}
                    className="os-window--research"
                    onFocus={() => bringToFront('research')}
                    onMinimize={() =>
                      setWindows((w) => ({ ...w, research: { ...w.research, minimized: true } }))
                    }
                    onClose={() =>
                      setWindows((w) => ({ ...w, research: { ...w.research, open: false } }))
                    }
                  >
                    <ResearchWindow />
                  </DesktopWindow>
                )}

                {windows.projects.open && (
                  <DesktopWindow
                    key="projects"
                    id="projects"
                    title="03 · PROJECT WORKSPACE (06)"
                    accent="#A7E8CE"
                    zIndex={windows.projects.zIndex}
                    minimized={windows.projects.minimized}
                    className="os-window--projects"
                    onFocus={() => bringToFront('projects')}
                    onMinimize={() =>
                      setWindows((w) => ({ ...w, projects: { ...w.projects, minimized: true } }))
                    }
                    onClose={() =>
                      setWindows((w) => ({ ...w, projects: { ...w.projects, open: false } }))
                    }
                  >
                    <ProjectWindow />
                  </DesktopWindow>
                )}

                {windows.archive.open && (
                  <DesktopWindow
                    key="archive"
                    id="archive"
                    title="04 · PUBLICATIONS & HONORS"
                    accent="#FF593D"
                    zIndex={windows.archive.zIndex}
                    minimized={windows.archive.minimized}
                    className="os-window--archive"
                    onFocus={() => bringToFront('archive')}
                    onMinimize={() =>
                      setWindows((w) => ({ ...w, archive: { ...w.archive, minimized: true } }))
                    }
                    onClose={() =>
                      setWindows((w) => ({ ...w, archive: { ...w.archive, open: false } }))
                    }
                  >
                    <ArchiveWindow />
                  </DesktopWindow>
                )}
              </AnimatePresence>

              {/* Scene 07 Final Transition Banner */}
              {scene === 7 && (
                <motion.div
                  className="os-scene-7-banner"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span>THE IDEAS ARE JUST THE BEGINNING.</span>
                </motion.div>
              )}
            </div>
            </div>
          </div>

          {/* Bottom Dock / Scene HUD */}
          <footer className="os-dock">
            <span className="os-dock-scene">{SCENE_LABELS[scene - 1]}</span>
            <div className="os-dock-windows">
              {(['profile', 'research', 'projects', 'archive'] as OsWindowId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`os-dock-pill ${
                    windows[id].open && !windows[id].minimized ? 'os-dock-pill--active' : ''
                  }`}
                  onClick={() => {
                    setMode('explore');
                    bringToFront(id);
                  }}
                >
                  {id.toUpperCase()}
                </button>
              ))}
            </div>
            <span className="os-dock-count">0{scene} / 07</span>
          </footer>
        </div>
      )}
    </motion.div>
  );
};
