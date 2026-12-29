import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import './GeometricCanvas.css';

export const GeometricCanvas: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouse({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [shouldReduceMotion]);

  return (
    <div className="geo-canvas" aria-hidden="true">
      {/* Subtle orbital ring 1 */}
      <motion.div
        className="geo-ring geo-ring--outer"
        animate={shouldReduceMotion ? {} : { rotate: 360 }}
        transition={{ duration: 46, repeat: Infinity, ease: 'linear' }}
        style={{
          x: mouse.x * -10,
          y: mouse.y * -10,
        }}
      />

      {/* Subtle orbital ring 2 */}
      <motion.div
        className="geo-ring geo-ring--inner"
        animate={shouldReduceMotion ? {} : { rotate: -360 }}
        transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
        style={{
          x: mouse.x * 12,
          y: mouse.y * 12,
        }}
      />

      {/* Large Electric Cobalt Circle */}
      <motion.div
        className="geo-shape geo-cobalt"
        animate={
          shouldReduceMotion
            ? {}
            : {
                y: [0, -18, 0],
                x: [0, 10, 0],
                scale: [1, 1.03, 1],
              }
        }
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          translateX: mouse.x * 22,
          translateY: mouse.y * 22,
        }}
      />

      {/* Tangerine Semi-circle / Sphere */}
      <motion.div
        className="geo-shape geo-tangerine"
        animate={
          shouldReduceMotion
            ? {}
            : {
                y: [0, 20, 0],
                x: [0, -14, 0],
                rotate: [0, 18, 0],
              }
        }
        transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          translateX: mouse.x * -28,
          translateY: mouse.y * -20,
        }}
      />

      {/* Mint Organic Circle */}
      <motion.div
        className="geo-shape geo-mint"
        animate={
          shouldReduceMotion
            ? {}
            : {
                y: [0, -14, 0],
                x: [0, -12, 0],
                scale: [1, 0.96, 1],
              }
        }
        transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          translateX: mouse.x * 16,
          translateY: mouse.y * -16,
        }}
      />

      {/* Sunshine Yellow Accent */}
      <motion.div
        className="geo-shape geo-sunshine"
        animate={
          shouldReduceMotion
            ? {}
            : {
                y: [0, 12, 0],
                rotate: [0, -24, 0],
              }
        }
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          translateX: mouse.x * -18,
          translateY: mouse.y * 18,
        }}
      />

      {/* Raspberry Accent Dot */}
      <motion.div
        className="geo-shape geo-raspberry"
        animate={
          shouldReduceMotion
            ? {}
            : {
                y: [0, -10, 0],
                x: [0, 8, 0],
              }
        }
        transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          translateX: mouse.x * 30,
          translateY: mouse.y * 24,
        }}
      />

      {/* Charcoal Mathematical Crosshair */}
      <motion.svg
        className="geo-crosshair"
        viewBox="0 0 60 60"
        fill="none"
        animate={shouldReduceMotion ? {} : { rotate: [0, 90, 180, 270, 360] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
      >
        <line x1="30" y1="0" x2="30" y2="60" stroke="#202020" strokeWidth="1.2" strokeOpacity="0.35" />
        <line x1="0" y1="30" x2="60" y2="30" stroke="#202020" strokeWidth="1.2" strokeOpacity="0.35" />
        <circle cx="30" cy="30" r="14" stroke="#202020" strokeWidth="1.2" strokeOpacity="0.25" />
      </motion.svg>
    </div>
  );
};
