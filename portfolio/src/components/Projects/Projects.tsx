import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS_EXHIBITION, type ProjectEntry } from './projectsData';
import { ProjectVisual } from './ProjectVisuals';
import { ProjectDetail } from './ProjectDetail';
import './Projects.css';

interface ProjectExhibitCardProps {
  project: ProjectEntry;
  onSelect: (project: ProjectEntry) => void;
}

const ProjectExhibit: React.FC<ProjectExhibitCardProps> = ({ project, onSelect }) => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const reduced = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    });
  };

  return (
    <motion.article
      id={`project-${project.id}`}
      className={`project-card proj-exhibit proj-exhibit--${project.layoutVariant}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouse({ x: 0, y: 0 })}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      aria-label={`Inspect project ${project.num}: ${project.name}`}
      initial={reduced ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="proj-exhibit-visual">
        <ProjectVisual id={project.id} mouse={mouse} />
      </div>

      <div className="proj-exhibit-body">
        <div className="proj-exhibit-top">
          <span
            className="proj-num-badge"
            style={{
              backgroundColor: project.accent,
              color: project.accent === '#244BFF' ? '#FFFFFF' : '#292929',
            }}
          >
            {project.num}
          </span>
          <span className="proj-category">{project.category}</span>
        </div>

        <h3 className="proj-name">{project.name}</h3>
        <p className="proj-tagline">{project.tagline}</p>
        <p className="proj-summary">{project.summary}</p>

        <div className="proj-stack">
          {project.stack.slice(0, 6).map((tech) => (
            <span key={tech} className="stack-pill">
              {tech}
            </span>
          ))}
        </div>

        <div className="proj-exhibit-footer">
          <span className="proj-status-note">{project.statusNote}</span>
          <span className="proj-explore-btn">
            <span>INSPECT SYSTEM</span>
            <ArrowUpRight size={15} />
          </span>
        </div>
      </div>
    </motion.article>
  );
};

export const Projects: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const reduced = useReducedMotion();

  const activeProject =
    selectedIndex !== null ? PROJECTS_EXHIBITION[selectedIndex] : null;

  const handleSelectProject = (proj: ProjectEntry) => {
    const idx = PROJECTS_EXHIBITION.findIndex((p) => p.id === proj.id);
    setSelectedIndex(idx >= 0 ? idx : 0);
  };

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        {/* Editorial Introduction */}
        <motion.div
          className="proj-intro"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="proj-intro-top">
            <span className="section-label">SELECTED WORK / 2025—2026</span>
            <span className="proj-count-pill">06 SELECTED PROJECTS</span>
          </div>

          <h2 className="proj-headline">Ideas into Systems.</h2>
          <p className="proj-intro-sub">
            A collection of research experiments, intelligent systems, and engineering projects
            exploring the intersection of mathematics, machine learning, and computation.
          </p>

          <nav className="proj-quick-nav" aria-label="Project Index">
            {PROJECTS_EXHIBITION.map((p) => (
              <a key={p.id} href={`#project-${p.id}`} className="proj-quick-pill">
                <span className="proj-quick-num">{p.num}</span>
                <span>{p.name}</span>
              </a>
            ))}
          </nav>
        </motion.div>

        {/* Varied 6-Project Exhibition */}
        <div className="proj-exhibition-list">
          {PROJECTS_EXHIBITION.map((project) => (
            <ProjectExhibit
              key={project.id}
              project={project}
              onSelect={handleSelectProject}
            />
          ))}
        </div>
      </div>

      <ProjectDetail
        project={activeProject}
        onClose={() => setSelectedIndex(null)}
        onPrev={() =>
          setSelectedIndex((prev) =>
            prev === null
              ? 0
              : (prev - 1 + PROJECTS_EXHIBITION.length) % PROJECTS_EXHIBITION.length
          )
        }
        onNext={() =>
          setSelectedIndex((prev) =>
            prev === null ? 0 : (prev + 1) % PROJECTS_EXHIBITION.length
          )
        }
      />
    </section>
  );
};
