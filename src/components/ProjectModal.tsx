import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Layers, Wrench, X } from 'lucide-react';
import { CuratedProjectDossier } from '../data/curatedProjects';

interface ProjectModalProps {
  project: CuratedProjectDossier | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-950/80 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-parchment-300 bg-parchment-50 p-6 shadow-2xl dark:border-charcoal-700 dark:bg-charcoal-900"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-parchment-200 pb-4 dark:border-charcoal-800">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-olive-600/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-olive-700 dark:bg-olive-400/15 dark:text-olive-400">
                    {project.category}
                  </span>
                  <span className="rounded-md border border-bronze-400/40 bg-bronze-400/10 px-2.5 py-0.5 font-mono text-[11px] text-bronze-600 dark:text-bronze-300">
                    {project.status}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-xl font-bold text-charcoal-900 sm:text-2xl dark:text-parchment-50"
                >
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="rounded-lg border border-parchment-300 p-2 text-slate-muted transition-colors hover:border-bronze-400 hover:text-charcoal-900 dark:border-charcoal-700 dark:text-slate-soft dark:hover:text-parchment-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Optional Media */}
            {(project.video || project.image) && (
              <div className="mt-5 overflow-hidden rounded-xl border border-parchment-200 bg-charcoal-950 dark:border-charcoal-800">
                {project.video ? (
                  <video
                    src={project.video}
                    controls
                    playsInline
                    preload="metadata"
                    className="max-h-72 w-full object-contain"
                  />
                ) : (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="max-h-72 w-full object-cover"
                  />
                )}
              </div>
            )}

            {/* Detailed Engineering Breakdown */}
            <div className="mt-5 space-y-4 text-sm leading-relaxed">
              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-bronze-500 dark:text-bronze-300">
                  Project Overview
                </h4>
                <p className="mt-1 text-charcoal-800 dark:text-parchment-200">{project.overview}</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-parchment-200 bg-parchment-100/70 p-4 dark:border-charcoal-800 dark:bg-charcoal-850">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-olive-700 dark:text-olive-400">
                    Problem Being Addressed
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-charcoal-800 dark:text-parchment-200">
                    {project.problemAddressed}
                  </p>
                </div>

                <div className="rounded-xl border border-parchment-200 bg-parchment-100/70 p-4 dark:border-charcoal-800 dark:bg-charcoal-850">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-olive-700 dark:text-olive-400">
                    My Contribution
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-charcoal-800 dark:text-parchment-200">
                    {project.contribution}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-bronze-500 dark:text-bronze-300">
                  <Layers className="h-3.5 w-3.5" />
                  How the System Works
                </h4>
                <p className="mt-1 text-charcoal-800 dark:text-parchment-200">{project.howItWorks}</p>
              </div>

              <div>
                <h4 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-bronze-500 dark:text-bronze-300">
                  <Wrench className="h-3.5 w-3.5" />
                  Hardware &amp; Software Stack
                </h4>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.hardwareAndSoftware.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-parchment-300 bg-parchment-100 px-2.5 py-1 font-mono text-xs text-charcoal-800 dark:border-charcoal-700 dark:bg-charcoal-850 dark:text-parchment-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Links */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-parchment-200 pt-4 dark:border-charcoal-800">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded bg-charcoal-900/5 px-2 py-0.5 font-mono text-[11px] text-slate-muted dark:bg-parchment-100/5 dark:text-slate-soft"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-2.5">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-parchment-300 bg-parchment-100 px-3.5 py-2 text-xs font-medium text-charcoal-900 transition-colors hover:border-bronze-400 dark:border-charcoal-700 dark:bg-charcoal-850 dark:text-parchment-100"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub Repository
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-olive-600 px-3.5 py-2 text-xs font-medium text-parchment-50 transition-colors hover:bg-olive-700 dark:bg-olive-500 dark:hover:bg-olive-400 dark:hover:text-charcoal-950"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Visit Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
