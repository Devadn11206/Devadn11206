import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { ProjectEntry } from './projectsData';
import { ProjectVisual } from './ProjectVisuals';

interface ProjectDetailProps {
  project: ProjectEntry | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({
  project,
  onClose,
  onPrev,
  onNext,
}) => {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="proj-modal-backdrop"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="proj-detail-title"
        >
          <motion.div
            className="proj-modal-sheet"
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="proj-modal-topbar">
              <div className="proj-modal-nav-group">
                <button type="button" className="proj-modal-step-btn" onClick={onPrev} aria-label="Previous project">
                  <ArrowLeft size={15} />
                </button>
                <span className="proj-modal-ref">
                  PROJECT {project.num} · {project.category}
                </span>
                <button type="button" className="proj-modal-step-btn" onClick={onNext} aria-label="Next project">
                  <ArrowRight size={15} />
                </button>
              </div>

              <button type="button" className="proj-modal-close" onClick={onClose}>
                <X size={16} />
                <span>CLOSE</span>
              </button>
            </div>

            <h3 id="proj-detail-title" className="proj-modal-title">
              {project.name}
            </h3>
            <p className="proj-modal-summary">{project.summary}</p>

            <div className="proj-modal-visual">
              <ProjectVisual id={project.id} mouse={{ x: 0, y: 0 }} />
              <p className="proj-modal-arch-note">{project.architectureNote}</p>
            </div>

            <div className="proj-modal-columns">
              <div className="proj-modal-block">
                <h4>PROBLEM</h4>
                <p>{project.problem}</p>
              </div>
              <div className="proj-modal-block">
                <h4>TECHNICAL APPROACH</h4>
                <p>{project.approach}</p>
              </div>
            </div>

            <div className="proj-modal-block">
              <h4>KEY FEATURES</h4>
              <ul className="proj-modal-features">
                {project.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>

            <div className="proj-modal-stack">
              {project.stack.map((tech) => (
                <span key={tech} className="stack-pill">
                  {tech}
                </span>
              ))}
            </div>

            <div className="proj-modal-footer">
              <span className="proj-modal-status">{project.statusNote}</span>
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="proj-modal-repo-btn"
                >
                  <span>VIEW REPOSITORY</span>
                  <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
