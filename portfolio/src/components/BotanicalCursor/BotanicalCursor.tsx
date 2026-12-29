import React, { useEffect, useRef, useState } from 'react';
import { FloralTrailEngine } from './FloralTrailEngine';
import { detectCursorContext, type CursorContextMode } from './CursorInteractionManager';
import './BotanicalCursor.css';

interface BotanicalCursorProps {
  enabled: boolean;
}

export const BotanicalCursor: React.FC<BotanicalCursorProps> = ({ enabled }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = useState<CursorContextMode>('default');
  const [label, setLabel] = useState<string | undefined>(undefined);
  const [isSupported, setIsSupported] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setIsSupported(finePointer && !reducedMotion && enabled);
  }, [enabled]);

  useEffect(() => {
    if (!isSupported) {
      document.body.classList.remove('botanical-cursor-active');
      return;
    }

    const canvas = canvasRef.current;
    const cursorEl = cursorRef.current;
    if (!canvas || !cursorEl) return;

    document.body.classList.add('botanical-cursor-active');
    const engine = new FloralTrailEngine(canvas);
    engine.start();

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.5;
    let currentX = targetX;
    let currentY = targetY;
    let prevTargetX = targetX;
    let prevTargetY = targetY;
    let angle = 0;
    let lastHoverTarget: HTMLElement | null = null;
    let magneticEl: HTMLElement | null = null;
    let rafId: number | null = null;

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      const speed = Math.hypot(targetX - prevTargetX, targetY - prevTargetY);
      prevTargetX = targetX;
      prevTargetY = targetY;

      const ctx = detectCursorContext(e.target);
      engine.setSectionContext(ctx.sectionId, ctx.mode === 'restrained');
      engine.onPointerMove(targetX, targetY, speed);

      if (e.target instanceof HTMLElement && e.target !== lastHoverTarget) {
        lastHoverTarget = e.target;
        setMode(ctx.mode);
        setLabel(ctx.label);

        if (ctx.mode === 'button' && ctx.magneticTarget) {
          engine.triggerHoverBloom(targetX, targetY);
        }
      }

      // Subtle magnetic attraction on buttons
      if (magneticEl && magneticEl !== ctx.magneticTarget) {
        magneticEl.style.transform = '';
      }
      magneticEl = ctx.magneticTarget;
      if (magneticEl) {
        const rect = magneticEl.getBoundingClientRect();
        const mx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
        const my = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
        magneticEl.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      engine.onClick(e.clientX, e.clientY);
    };

    const animateCursor = () => {
      currentX += (targetX - currentX) * 0.42;
      currentY += (targetY - currentY) * 0.42;
      angle += 0.45;
      cursorEl.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      const emblem = cursorEl.firstElementChild as HTMLElement | null;
      if (emblem) {
        emblem.style.transform = `rotate(${angle}deg)`;
      }
      rafId = window.requestAnimationFrame(animateCursor);
    };

    rafId = window.requestAnimationFrame(animateCursor);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('resize', engine.resize);

    return () => {
      document.body.classList.remove('botanical-cursor-active');
      if (magneticEl) magneticEl.style.transform = '';
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      engine.stop();
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('resize', engine.resize);
    };
  }, [isSupported]);

  if (!isSupported) return null;

  return (
    <>
      <canvas ref={canvasRef} className="botanical-trail-canvas" aria-hidden="true" />
      <div
        ref={cursorRef}
        className={`botanical-cursor botanical-cursor--${mode}`}
        aria-hidden="true"
      >
        <svg className="botanical-cursor-svg" viewBox="-14 -14 28 28" fill="none">
          <path
            d="M0,-2 C2,-8 6,-8 4,-2 C9,-4 10,1 4,2 C7,7 2,9 0,4 C-2,9 -7,7 -4,2 C-10,1 -9,-4 -4,-2 C-6,-8 -2,-8 0,-2 Z"
            fill="#F2B5C4"
            fillOpacity="0.9"
            stroke="#202020"
            strokeWidth="0.9"
            strokeOpacity="0.65"
          />
          <circle cx="0" cy="0" r="2.2" fill="#F6C94B" stroke="#202020" strokeWidth="0.7" />
        </svg>

        {label && <span className="botanical-cursor-label">{label}</span>}
      </div>
    </>
  );
};
