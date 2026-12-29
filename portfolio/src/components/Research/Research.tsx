import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { RESEARCH_DIRECTIONS, type ResearchTopicId } from './researchData';
import { ResearchNavigator } from './ResearchNavigator';
import { ScientificVisualisation } from './ScientificVisualisation';
import './Research.css';

export const Research: React.FC = () => {
  const [activeId, setActiveId] = useState<ResearchTopicId>('fluid');
  const reduced = useReducedMotion();

  const activeTopic =
    RESEARCH_DIRECTIONS.find((d) => d.id === activeId) || RESEARCH_DIRECTIONS[0];

  return (
    <section id="research" className="section research-section">
      <div className="container">
        <motion.div
          className="research-header"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <span className="section-label">02 · The Living Research Laboratory</span>
            <h2 className="section-title">
              Scientific Machine Learning &amp; Physical Systems
            </h2>
          </div>

          <div className="research-equation-box">
            <span className="eq-label">ACTIVE DIRECTION · {activeTopic.num} / 09</span>
            <code className="eq-formula">{activeTopic.operator}</code>
          </div>
        </motion.div>

        <div className="lab-exhibition-grid">
          <ResearchNavigator
            directions={RESEARCH_DIRECTIONS}
            activeId={activeId}
            onSelect={setActiveId}
          />

          <ScientificVisualisation topic={activeTopic} />
        </div>
      </div>
    </section>
  );
};
