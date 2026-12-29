import React from 'react';
import { motion } from 'framer-motion';

interface FloatingGeometryProps {
  mouse: { x: number; y: number };
}

export const FloatingGeometry: React.FC<FloatingGeometryProps> = ({ mouse }) => {
  return (
    <div className="intro-geometry-layer" aria-hidden="true">
      {/* Shared orbital ring that transitions into Hero */}
      <motion.div
        className="intro-orbital-ring"
        layoutId="hero-orbit"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1, rotate: 360 }}
        transition={{
          opacity: { duration: 0.9, delay: 2.2 },
          scale: { duration: 0.9, delay: 2.2 },
          rotate: { duration: 42, repeat: Infinity, ease: 'linear' },
        }}
        style={{ x: mouse.x * -14, y: mouse.y * -14 }}
      />

      <motion.div
        className="intro-float-circle intro-float-circle--sunshine"
        initial={{ opacity: 0, scale: 0 }}
        animate={{
          opacity: 1,
          scale: 1,
          y: [0, -14, 0],
        }}
        transition={{
          opacity: { duration: 0.6, delay: 2.3 },
          scale: { duration: 0.6, delay: 2.3 },
          y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
        }}
        style={{ x: mouse.x * 20, y: mouse.y * 18 }}
      />

      <motion.div
        className="intro-float-circle intro-float-circle--cobalt"
        initial={{ opacity: 0, scale: 0 }}
        animate={{
          opacity: 0.85,
          scale: 1,
          y: [0, 12, 0],
        }}
        transition={{
          opacity: { duration: 0.6, delay: 2.45 },
          scale: { duration: 0.6, delay: 2.45 },
          y: { duration: 6.8, repeat: Infinity, ease: 'easeInOut' },
        }}
        style={{ x: mouse.x * -22, y: mouse.y * 14 }}
      />

      <motion.div
        className="intro-float-circle intro-float-circle--raspberry"
        initial={{ opacity: 0, scale: 0 }}
        animate={{
          opacity: 0.9,
          scale: 1,
          x: [0, 10, 0],
        }}
        transition={{
          opacity: { duration: 0.6, delay: 2.6 },
          scale: { duration: 0.6, delay: 2.6 },
          x: { duration: 7.2, repeat: Infinity, ease: 'easeInOut' },
        }}
        style={{ x: mouse.x * 26, y: mouse.y * -18 }}
      />
    </div>
  );
};
