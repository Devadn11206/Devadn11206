import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { ProjectId } from './projectsData';
import { SciAgentInteractiveVisual } from './SciAgentInteractiveVisual';
import { FedMedInteractiveVisual } from './FedMedInteractiveVisual';
import { AwiInteractiveVisual } from './AwiInteractiveVisual';
import { RagxInteractiveVisual } from './RagxInteractiveVisual';
import { RailPulseInteractiveVisual } from './RailPulseInteractiveVisual';
import { TrafficInteractiveVisual } from './TrafficInteractiveVisual';

interface ProjectVisualProps {
  id: ProjectId;
  mouse: { x: number; y: number };
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ id, mouse }) => {
  const reduced = useReducedMotion();

  switch (id) {
    case 'sciagent':
      return <SciAgentInteractiveVisual mouse={mouse} />;

    case 'fedmedvision':
      return <FedMedInteractiveVisual mouse={mouse} />;

    case 'awi':
      return <AwiInteractiveVisual mouse={mouse} />;

    case 'ragx':
      return <RagxInteractiveVisual mouse={mouse} />;

    case 'railpulse':
      return <RailPulseInteractiveVisual mouse={mouse} />;

    case 'traffic-rl':
    default:
      return <TrafficInteractiveVisual mouse={mouse} />;
  }
};
