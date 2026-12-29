import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Grain {
  x: number;
  y: number;
  r: number;
  color: string;
}

interface Tracer {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

const GRAINS: Grain[] = [
  { x: 95, y: 65, r: 28, color: '#EAE5DA' },
  { x: 185, y: 52, r: 22, color: '#A7E8CE' },
  { x: 270, y: 85, r: 32, color: '#EAE5DA' },
  { x: 375, y: 58, r: 26, color: '#E8F044' },
  { x: 475, y: 78, r: 30, color: '#EAE5DA' },
  { x: 565, y: 56, r: 24, color: '#A7E8CE' },
  { x: 75, y: 165, r: 24, color: '#A7E8CE' },
  { x: 165, y: 155, r: 30, color: '#EAE5DA' },
  { x: 265, y: 190, r: 25, color: '#E8F044' },
  { x: 355, y: 155, r: 34, color: '#EAE5DA' },
  { x: 455, y: 185, r: 26, color: '#A7E8CE' },
  { x: 555, y: 165, r: 30, color: '#EAE5DA' },
  { x: 120, y: 235, r: 22, color: '#EAE5DA' },
  { x: 225, y: 240, r: 18, color: '#EAE5DA' },
  { x: 410, y: 242, r: 20, color: '#EAE5DA' },
  { x: 515, y: 240, r: 22, color: '#EAE5DA' },
];

export const PorousMediaVisual: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const [mode, setMode] = useState<'flow' | 'structure'>('flow');
  const [zoomed, setZoomed] = useState<boolean>(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 640;
    const height = 270;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const tracers: Tracer[] = Array.from({ length: 48 }, () => ({
      x: Math.random() * width,
      y: 25 + Math.random() * (height - 50),
      vx: 1.2 + Math.random() * 0.8,
      vy: (Math.random() - 0.5) * 0.5,
    }));

    let rafId = 0;

    const draw = () => {
      ctx.save();
      ctx.fillStyle = '#F4F0E6';
      ctx.fillRect(0, 0, width, height);

      if (zoomed) {
        ctx.translate(width / 2, height / 2);
        ctx.scale(1.45, 1.45);
        ctx.translate(-width / 2, -height / 2);
      }

      // Interconnected pore pathways
      const paths = [
        'M 0 112 Q 80 110 135 110 T 270 132 T 410 112 T 640 120',
        'M 0 198 Q 110 205 215 198 T 395 212 T 640 195',
        'M 0 38 Q 130 28 220 96 T 420 110 T 640 90',
      ];

      ctx.strokeStyle = mode === 'flow' ? 'rgba(36, 75, 255, 0.35)' : 'rgba(41, 41, 41, 0.22)';
      ctx.lineWidth = mode === 'flow' ? 6 : 2;
      ctx.setLineDash(mode === 'structure' ? [4, 4] : []);
      for (const d of paths) {
        ctx.stroke(new Path2D(d));
      }
      ctx.setLineDash([]);

      // Solid matrix grains
      for (const g of GRAINS) {
        ctx.fillStyle = mode === 'structure' ? g.color : '#EAE5DA';
        ctx.strokeStyle = '#292929';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Tracer particles navigating around solid grains
      if (mode === 'flow' && !reduced) {
        for (const tr of tracers) {
          tr.x += tr.vx;
          tr.y += tr.vy;

          if (pointerRef.current.active) {
            const dx = tr.x - pointerRef.current.x;
            const dy = tr.y - pointerRef.current.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 70 && dist > 1) {
              tr.y += (dy / dist) * 1.4;
            }
          }

          for (const g of GRAINS) {
            const dx = tr.x - g.x;
            const dy = tr.y - g.y;
            const dist = Math.hypot(dx, dy);
            const minDist = g.r + 4;
            if (dist < minDist && dist > 0.1) {
              tr.x = g.x + (dx / dist) * minDist;
              tr.y = g.y + (dy / dist) * minDist;
            }
          }

          if (tr.x > width + 8) {
            tr.x = -8;
            tr.y = 25 + Math.random() * (height - 50);
          }
          if (tr.y < 10) tr.y = 14;
          if (tr.y > height - 10) tr.y = height - 14;

          ctx.fillStyle = '#FF593D';
          ctx.beginPath();
          ctx.arc(tr.x, tr.y, 2.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
      if (!reduced && mode === 'flow') {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [mode, zoomed, reduced]);

  const handlePointerMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: ((e.clientX - rect.left) / rect.width) * 640,
      y: ((e.clientY - rect.top) / rect.height) * 270,
      active: true,
    };
  };

  return (
    <div className="lab-interactive-wrap">
      <div className="lab-controls-bar">
        <div className="lab-control-group">
          <span className="lab-control-label">MODE</span>
          <button
            type="button"
            className={`lab-ctrl-btn ${mode === 'flow' ? 'lab-ctrl-btn--active' : ''}`}
            onClick={() => setMode('flow')}
          >
            FLOW PATHWAYS
          </button>
          <button
            type="button"
            className={`lab-ctrl-btn ${mode === 'structure' ? 'lab-ctrl-btn--active' : ''}`}
            onClick={() => setMode('structure')}
          >
            PORE STRUCTURE
          </button>
        </div>

        <div className="lab-control-group">
          <span className="lab-control-label">INSPECT</span>
          <button
            type="button"
            className={`lab-ctrl-btn ${zoomed ? 'lab-ctrl-btn--active' : ''}`}
            onClick={() => setZoomed((z) => !z)}
          >
            {zoomed ? '1.45× ZOOM' : '1.0× OVERVIEW'}
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        className="lab-canvas"
        onMouseMove={handlePointerMove}
        onMouseLeave={() => {
          pointerRef.current.active = false;
        }}
      />
    </div>
  );
};
