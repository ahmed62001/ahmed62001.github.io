import { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Sparkles } from 'lucide-react';
import { PROJECT_CATEGORIES } from '../data/portfolioData';

function getInitialCategory() {
  if (typeof window === 'undefined') return 'All';
  const param = new URLSearchParams(window.location.search).get('category');
  return param && PROJECT_CATEGORIES.includes(param) ? param : 'All';
}

export default function ProjectsSection({ projects, onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState(getInitialCategory);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (activeCategory === 'All') {
      url.searchParams.delete('category');
    } else {
      url.searchParams.set('category', activeCategory);
    }
    window.history.replaceState({}, '', url.toString());
  }, [activeCategory]);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      className="border-b py-16 sm:py-24"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p
              className="font-mono-tech text-xs font-semibold tracking-widest uppercase"
              style={{ color: 'var(--accent)' }}
            >
              01 · Selected Work
            </p>
            <h2
              className="font-display mt-2.5 text-3xl font-extrabold tracking-tight sm:text-4xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Featured Projects
            </h2>
            <p
              className="mt-2.5 max-w-2xl text-sm sm:text-base"
              style={{ color: 'var(--text-secondary)' }}
            >
              Real repositories and operational tools built across web accessibility diagnostics,
              quantitative backtesting, Android commerce, and automated accounting workflows.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className="cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm"
                  style={{
                    backgroundColor: isActive ? 'var(--accent)' : 'var(--bg-surface)',
                    borderColor: isActive ? 'var(--accent)' : 'var(--border-hairline)',
                    color: isActive ? 'var(--on-accent)' : 'var(--text-secondary)',
                  }}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const isHeroCard = activeCategory === 'All' && index === 0;

            return (
              <article
                key={project.id}
                className={`studio-card relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 ${
                  isHeroCard ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
                style={{
                  borderColor: project.featured
                    ? 'var(--border-strong)'
                    : 'var(--border-hairline)',
                }}
              >
                {project.featured && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px]"
                    style={{
                      background: 'linear-gradient(90deg, var(--accent) 0%, var(--warm) 100%)',
                    }}
                  />
                )}

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="font-mono-tech inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          borderColor: 'var(--border-hairline)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {project.category}
                      </span>

                      {project.featured && (
                        <span
                          className="font-mono-tech inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-semibold tracking-wider uppercase"
                          style={{
                            backgroundColor: 'var(--warm-soft)',
                            color: 'var(--warm)',
                          }}
                        >
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          <span>Flagship</span>
                        </span>
                      )}
                    </div>

                    <span
                      className="font-mono-tech tabular-nums text-xs"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {project.year}
                    </span>
                  </div>

                  <h3
                    translate="no"
                    className="font-display mt-4 text-xl font-bold tracking-tight sm:text-2xl"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {project.title}
                  </h3>

                  <p
                    className="mt-2.5 text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {project.tagline}
                  </p>

                  {isHeroCard && (
                    <p
                      className="mt-3 text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {project.solution}
                    </p>
                  )}

                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        translate="no"
                        className="font-mono-tech rounded-lg border px-2.5 py-1 text-[11px]"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          borderColor: 'var(--border-hairline)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{project.repoName ? 'Code' : 'GitHub'}</span>
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors hover:opacity-90"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      borderColor: 'transparent',
                      color: 'var(--accent)',
                    }}
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
