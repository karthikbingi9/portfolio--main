import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Search, X } from 'lucide-react';
import { FEATURED_PROJECTS, type FeaturedProject } from '../data/portfolio';
import {
  filterProjects,
  formatShortDate,
  isSafeExternalUrl,
  PROJECT_CATEGORIES,
  type ProjectFilterCategory,
} from '../utils/portfolioFilters';
import { ArchitectureDiagram } from './ArchitectureDiagram';

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectFilterCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState<FeaturedProject | null>(null);

  const filteredProjects = useMemo(
    () => filterProjects(FEATURED_PROJECTS, selectedCategory, searchQuery),
    [selectedCategory, searchQuery],
  );

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveProject(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-20 sm:py-28 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wider text-zinc-500 dark:text-zinc-400">
            03. Featured Projects
          </p>
          <h2
            id="projects-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
          >
            Verified repositories across CI/CD, containers, cloud labs, and web apps.
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400">
            Selected directly from public GitHub repositories. Empty, scratch, and external
            example repositories are intentionally excluded.
          </p>
        </div>

        {/* Filter Bar & Live Search */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="liquid-glass inline-flex flex-wrap items-center gap-1 p-1 rounded-xl self-start"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <label htmlFor="project-search" className="sr-only">
              Search projects by technology, tool, or title
            </label>
            <Search
              className="w-4 h-4 text-zinc-400 dark:text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="project-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Docker, Jenkins, AWS, React..."
              className="liquid-glass w-full pl-10 pr-4 py-2.5 text-sm rounded-xl text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-200"
            />
          </div>
        </div>

        <p
          aria-live="polite"
          className="mt-4 text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums"
        >
          Showing {filteredProjects.length} of {FEATURED_PROJECTS.length} verified projects
        </p>

        {/* Project Cards Grid */}
        {filteredProjects.length === 0 ? (
          <div className="mt-6 liquid-glass rounded-3xl p-10 text-center">
            <p className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
              No matching projects found
            </p>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Try clearing your search query or switching back to all project categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-5 px-4 py-2 text-xs font-medium rounded-xl bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredProjects.map((project, index) => {
              const isLeadCard =
                selectedCategory === 'All' && !searchQuery.trim() && index < 2;
              return (
                <article
                  key={project.id}
                  className={`liquid-glass liquid-glass-interactive rounded-3xl p-6 sm:p-7 flex flex-col justify-between ${
                    isLeadCard ? 'md:col-span-1' : ''
                  }`}
                >
                  <div>
                    {/* Clean unboxed editorial metadata */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="font-medium text-zinc-700 dark:text-zinc-300">
                        {project.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.status}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        Updated {formatShortDate(project.updatedAt)}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                      {project.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {project.summary}
                    </p>

                    <div className="mt-4 pt-4 border-t border-zinc-950/8 dark:border-white/8">
                      <p className="text-xs font-mono text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {project.technologies.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      aria-label={`Inspect technical details for ${project.name}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Inspect Details
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    {isSafeExternalUrl(project.githubUrl) && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        GitHub Repo
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Accessible Project Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveProject(null);
          }}
        >
          <div className="liquid-glass-nav w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {activeProject.category} · {activeProject.status} · {activeProject.language}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
                >
                  {activeProject.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-zinc-950/12 dark:border-white/14 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-950/5 dark:hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300">
              {activeProject.summary}
            </p>

            {activeProject.diagramType && (
              <div className="mt-6">
                <ArchitectureDiagram type={activeProject.diagramType} />
              </div>
            )}

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h4 className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                  Problem Addressed
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {activeProject.problemAddressed}
                </p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                  Verified Contribution
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {activeProject.contribution}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-zinc-950/10 dark:border-white/10">
              <h4 className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                Key Features
              </h4>
              <ul className="mt-2.5 space-y-2 text-sm text-zinc-600 dark:text-zinc-400 list-disc pl-5">
                {activeProject.keyFeatures.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-zinc-950/10 dark:border-white/10">
              <h4 className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                Technical Implementation
              </h4>
              <ul className="mt-2.5 space-y-2 text-sm text-zinc-600 dark:text-zinc-400 list-disc pl-5">
                {activeProject.technicalImplementation.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-zinc-950/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                {activeProject.technologies.join(' · ')}
              </p>

              <div className="flex items-center gap-3">
                {isSafeExternalUrl(activeProject.liveUrl) && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-xl border border-zinc-950/15 dark:border-white/15 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-950/5 dark:hover:bg-white/10 transition-colors whitespace-nowrap"
                  >
                    Live Demo
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
                {isSafeExternalUrl(activeProject.githubUrl) && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white transition-colors whitespace-nowrap"
                  >
                    View on GitHub
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
