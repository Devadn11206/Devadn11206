import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { ResearchDirection } from './researchData';
import { FluidDynamicsVisual } from './FluidDynamicsVisual';
import { PorousMediaVisual } from './PorousMediaVisual';
import { WaveDynamicsVisual } from './WaveDynamicsVisual';
import { MolecularInteractionVisual } from './MolecularInteractionVisual';
import { ComputationalVisual } from './ComputationalVisual';

interface ScientificVisualisationProps {
  topic: ResearchDirection;
}

export const ScientificVisualisation: React.FC<ScientificVisualisationProps> = ({ topic }) => {
  const reduced = useReducedMotion();

  const renderGraphic = () => {
    switch (topic.id) {
      case 'fluid':
        return <FluidDynamicsVisual />;
      case 'porous':
        return <PorousMediaVisual />;
      case 'hnls':
      case 'anticubic':
      case 'optics':
        return <WaveDynamicsVisual mode={topic.id} />;
      case 'microtubule':
      case 'hbond':
        return <MolecularInteractionVisual mode={topic.id} />;
      case 'pinns':
      case 'numerical':
      default:
        return <ComputationalVisual mode={topic.id === 'numerical' ? 'numerical' : 'pinns'} />;
    }
  };

  return (
    <div className="lab-stage">
      <div className="lab-stage-header">
        <div className="lab-stage-title-row">
          <span
            className="lab-stage-num"
            style={{ backgroundColor: topic.accent, color: topic.accent === '#244BFF' ? '#FFFFFF' : '#292929' }}
          >
            {topic.num}
          </span>
          <div>
            <span className="lab-stage-code">{topic.code}</span>
            <h3 className="lab-stage-title">{topic.title}</h3>
          </div>
        </div>

        <code className="lab-stage-operator">{topic.operator}</code>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={topic.id}
          className="lab-canvas-frame"
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {renderGraphic()}
        </motion.div>
      </AnimatePresence>

      <div className="lab-stage-footer">
        <p className="lab-stage-summary">{topic.details}</p>
        <span className="lab-stage-disclaimer">{topic.visualCaption}</span>
      </div>
    </div>
  );
};
