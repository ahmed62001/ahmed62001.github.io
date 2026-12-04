import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            key="project-modal-panel"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-2xl border p-6 shadow-2xl sm:p-8"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2px]"
              style={{
                background: 'linear-gradient(90deg, var(--accent) 0%, var(--warm) 100%)',
              }}
            />

            <div
              className="flex items-start justify-between gap-4 border-b pb-4"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div className="min-w-0">
                <p
                  className="font-mono-tech tabular-nums text-xs font-semibold tracking-wider uppercase"
                  style={{ color: 'var(--accent)' }}
                >
                  {project.category} · {project.year}
                </p>
                <h3
                  id="project-modal-title"
                  translate="no"
                  className="font-display mt-1 text-2xl font-extrabold tracking-tight"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="btn-ghost inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl"
                style={{ color: 'var(--text-primary)' }}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              <div>
                <h4
                  className="font-display text-sm font-bold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Problem
                </h4>
                <p
                  className="mt-1.5 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {project.problem}
                </p>
              </div>

              <div>
                <h4
                  className="font-display text-sm font-bold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Engineering Solution
                </h4>
                <p
                  className="mt-1.5 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {project.solution}
                </p>
              </div>

              <div>
                <h4
                  className="font-display text-sm font-bold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Key Highlights
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: 'var(--accent)' }}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4
                  className="font-display text-sm font-bold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Tech Stack
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      translate="no"
                      className="font-mono-tech rounded-lg border px-2.5 py-1 text-xs"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div
              className="mt-7 flex flex-wrap items-center gap-3 border-t pt-5"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
                >
                  <span>Open Live Demo</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${
                  project.liveUrl ? 'btn-secondary' : 'btn-primary'
                } inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold`}
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View on GitHub</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
