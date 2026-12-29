import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface FlowParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

export const FluidDynamicsVisual: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const [speedScale, setSpeedScale] = useState<number>(1);
  const [direction, setDirection] = useState<1 | -1>(1);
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

    const particles: FlowParticle[] = Array.from({ length: 68 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 0,
      vy: 0,
      life: Math.random() * 120,
      maxLife: 110 + Math.random() * 60,
    }));

    let t = 0;
    let rafId = 0;

    const fieldVelocity = (x: number, y: number, time: number) => {
      const baseVx = (1.65 + 0.45 * Math.sin(y * 0.03 + time * 0.02)) * speedScale * direction;
      let baseVy = 0.55 * Math.cos(x * 0.022 + time * 0.025) * speedScale;

      if (pointerRef.current.active) {
        const dx = x - pointerRef.current.x;
        const dy = y - pointerRef.current.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 95 && dist > 1) {
          const force = (1 - dist / 95) * 2.2;
          baseVy += (dy / dist) * force;
        }
      }
      return { vx: baseVx, vy: baseVy };
    };

    const drawFrame = () => {
      ctx.fillStyle = '#F4F0E6';
      ctx.fillRect(0, 0, width, height);

      // Subtle velocity vector grid
      ctx.strokeStyle = 'rgba(41, 41, 41, 0.16)';
      ctx.lineWidth = 1;
      for (let gx = 28; gx < width; gx += 46) {
        for (let gy = 26; gy < height; gy += 44) {
          const { vx, vy } = fieldVelocity(gx, gy, t);
          const mag = Math.hypot(vx, vy) || 1;
          const nx = (vx / mag) * 12;
          const ny = (vy / mag) * 12;
          ctx.beginPath();
          ctx.moveTo(gx, gy);
          ctx.lineTo(gx + nx, gy + ny);
          ctx.stroke();
          ctx.fillStyle = '#292929';
          ctx.fillRect(gx + nx - 1, gy + ny - 1, 2, 2);
        }
      }

      // Streamlines
      for (let row = 0; row < 6; row++) {
        const y0 = 26 + row * 42;
        ctx.beginPath();
        ctx.strokeStyle = row % 2 === 0 ? '#244BFF' : '#FF593D';
        ctx.lineWidth = 1.6;
        for (let x = 0; x <= width; x += 16) {
          const wave = Math.sin(x * 0.018 - t * 0.03 * direction + row) * 10;
          let py = y0 + wave;
          if (pointerRef.current.active) {
            const dx = x - pointerRef.current.x;
            const dy = py - pointerRef.current.y;
            const d = Math.hypot(dx, dy);
            if (d < 85) {
              py += ((85 - d) / 85) * (dy >= 0 ? 18 : -18);
            }
          }
          if (x === 0) ctx.moveTo(x, py);
          else ctx.lineTo(x, py);
        }
        ctx.stroke();
      }

      // Moving tracer particles
      if (!reduced) {
        for (const p of particles) {
          const { vx, vy } = fieldVelocity(p.x, p.y, t);
          p.x += vx;
          p.y += vy;
          p.life += 1;

          if (p.x > width + 10) p.x = -10;
          if (p.x < -10) p.x = width + 10;
          if (p.y > height) p.y = 0;
          if (p.y < 0) p.y = height;
          if (p.life > p.maxLife) p.life = 0;

          ctx.fillStyle = '#292929';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2.1, 0, Math.PI * 2);
          ctx.fill();
        }
        t += 1;
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [speedScale, direction, reduced]);

  const handlePointerMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = 640 / rect.width;
    const scaleY = 270 / rect.height;
    pointerRef.current = {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
      active: true,
    };
  };

  return (
    <div className="lab-interactive-wrap">
      <div className="lab-controls-bar">
        <div className="lab-control-group">
          <span className="lab-control-label">FLOW SPEED</span>
          {[0.6, 1, 1.8].map((s) => (
            <button
              key={s}
              type="button"
              className={`lab-ctrl-btn ${speedScale === s ? 'lab-ctrl-btn--active' : ''}`}
              onClick={() => setSpeedScale(s)}
            >
              {s}×
            </button>
          ))}
        </div>

        <div className="lab-control-group">
          <span className="lab-control-label">DIRECTION</span>
          <button
            type="button"
            className="lab-ctrl-btn lab-ctrl-btn--active"
            onClick={() => setDirection((d) => (d === 1 ? -1 : 1))}
          >
            {direction === 1 ? 'FORWARD →' : '← REVERSE'}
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
