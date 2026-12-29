import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface ComputationalVisualProps {
  mode: 'pinns' | 'numerical';
}

export const ComputationalVisual: React.FC<ComputationalVisualProps> = ({ mode }) => {
  const reduced = useReducedMotion();

  if (mode === 'pinns') {
    const layers = [
      { x: 95, ys: [85, 175], color: '#E8F044' },
      { x: 225, ys: [60, 130, 200], color: '#A7E8CE' },
      { x: 355, ys: [85, 175], color: '#244BFF' },
    ];
    return (
      <svg viewBox="0 0 640 260" fill="none" className="lab-svg">
        <rect x="0" y="0" width="640" height="260" fill="#F4F0E6" />
        {/* Connections */}
        {layers[0].ys.map((y1) =>
          layers[1].ys.map((y2) => (
            <line
              key={`0-${y1}-${y2}`}
              x1={layers[0].x}
              y1={y1}
              x2={layers[1].x}
              y2={y2}
              stroke="#292929"
              strokeOpacity="0.35"
              strokeWidth="1.4"
            />
          ))
        )}
        {layers[1].ys.map((y1) =>
          layers[2].ys.map((y2) => (
            <line
              key={`1-${y1}-${y2}`}
              x1={layers[1].x}
              y1={y1}
              x2={layers[2].x}
              y2={y2}
              stroke="#292929"
              strokeOpacity="0.35"
              strokeWidth="1.4"
            />
          ))
        )}

        {/* Residual coupling arrow */}
        <motion.path
          d="M 370 130 L 455 130"
          stroke="#FF593D"
          strokeWidth="2.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: reduced ? 0 : 0.8 }}
        />

        {layers.map((layer, li) =>
          layer.ys.map((y) => (
            <circle
              key={`${li}-${y}`}
              cx={layer.x}
              cy={y}
              r="14"
              fill={layer.color}
              stroke="#292929"
              strokeWidth="2"
            />
          ))
        )}

        <rect x="460" y="76" width="144" height="108" fill="#244BFF" stroke="#292929" strokeWidth="2" />
        <text x="478" y="114" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#FFFFFF">
          AUTO-DIFF
        </text>
        <text x="478" y="136" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#E8F044">
          L_PDE + L_BC
        </text>
        <text x="478" y="158" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#FFFFFF">
          RESIDUAL LOSS
        </text>
      </svg>
    );
  }

  // Numerical Analysis discretization stencil
  return (
    <svg viewBox="0 0 640 260" fill="none" className="lab-svg">
      <rect x="0" y="0" width="640" height="260" fill="#F4F0E6" />
      {[60, 105, 150, 195].map((y) => (
        <line key={y} x1="80" y1={y} x2="560" y2={y} stroke="#292929" strokeOpacity="0.25" />
      ))}
      {[110, 200, 290, 380, 470, 540].map((x) => (
        <line key={x} x1={x} y1="45" x2={x} y2="215" stroke="#292929" strokeOpacity="0.25" />
      ))}

      {/* 5-point stencil highlight */}
      <line x1="200" y1="150" x2="380" y2="150" stroke="#244BFF" strokeWidth="2.5" />
      <line x1="290" y1="105" x2="290" y2="195" stroke="#244BFF" strokeWidth="2.5" />

      <circle cx="290" cy="150" r="9" fill="#FF593D" stroke="#292929" strokeWidth="2" />
      <circle cx="200" cy="150" r="7" fill="#E8F044" stroke="#292929" strokeWidth="1.8" />
      <circle cx="380" cy="150" r="7" fill="#E8F044" stroke="#292929" strokeWidth="1.8" />
      <circle cx="290" cy="105" r="7" fill="#A7E8CE" stroke="#292929" strokeWidth="1.8" />
      <circle cx="290" cy="195" r="7" fill="#A7E8CE" stroke="#292929" strokeWidth="1.8" />

      <text x="80" y="32" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#292929">
        FINITE-DIFFERENCE STENCIL · Δx, Δt CONVERGENCE GRID
      </text>
    </svg>
  );
};
