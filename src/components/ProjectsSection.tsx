import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, ChevronUp, ExternalLink, Github, RefreshCw, Search, Star } from 'lucide-react';
import {
  buildMergedProjects,
  CuratedProjectDossier,
  PROJECT_CATEGORIES,
  ProjectCategory,
} from '../data/curatedProjects';
import { GitHubRepoItem } from '../data/githubFallback';
import { ProjectModal } from './ProjectModal';

interface ProjectsSectionProps {
  repos: GitHubRepoItem[];
  syncSource: 'live' | 'cache' | 'fallback';
  syncedAt: string;
  isSyncing: boolean;
  onRefreshGitHub: () => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  repos,
  syncSource,
  syncedAt,
  isSyncing,
  onRefreshGitHub,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllRepos, setShowAllRepos] = useState(false);
  const [activeModalProject, setActiveModalProject] = useState<CuratedProjectDossier | null>(null);

  const mergedProjects = useMemo(() => buildMergedProjects(repos), [repos]);

  const repoMetaMap = useMemo(() => {
    const map = new Map<string, GitHubRepoItem>();
    repos.forEach((r) => map.set(r.name.toLowerCase(), r));
    return map;
  }, [repos]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return mergedProjects.filter((proj) => {
      const catMatch = selectedCategory === 'All' || proj.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        proj.title.toLowerCase().includes(q) ||
        proj.shortDescription.toLowerCase().includes(q) ||
        proj.technologies.some((t) => t.toLowerCase().includes(q)) ||
        proj.category.toLowerCase().includes(q)
      );
    });
  }, [mergedProjects, selectedCategory, searchQuery]);

  const visibleProjects = showAllRepos ? filteredProjects : filteredProjects.slice(0, 6);

  return (
    <section id="projects" className="border-b border-parchment-300/70 py-14 dark:border-charcoal-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & GitHub Sync Status */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-bronze-500 dark:text-bronze-300">
              02 // Engineering &amp; Software Portfolio
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-charcoal-900 sm:text-3xl dark:text-parchment-50">
              Projects &amp; Prototypes
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-muted dark:text-slate-soft">
              Automatically synchronized with{' '}
              <a
                href="https://github.com/ZaccyDreamer"
                target="_blank"
                rel="noreferrer"
                className="font-mono text-olive-700 underline decoration-olive-600/40 underline-offset-4 hover:text-bronze-500 dark:text-olive-400"
              >
                github.com/ZaccyDreamer
              </a>{' '}
              with curated engineering dossiers. Prototypes and MVPs are labelled transparently.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 rounded-lg border border-parchment-300 bg-parchment-50 px-3 py-1.5 font-mono text-[11px] text-slate-muted dark:border-charcoal-700 dark:bg-charcoal-900 dark:text-slate-soft">
              <span
                className={`h-2 w-2 rounded-full ${
                  syncSource === 'live'
                    ? 'bg-olive-500'
                    : syncSource === 'cache'
                      ? 'bg-bronze-400'
                      : 'bg-slate-muted'
                }`}
              />
              <span>
                {syncSource === 'live'
                  ? 'GitHub Live Sync'
                  : syncSource === 'cache'
                    ? 'Cached GitHub Data'
                    : 'Static Snapshot Fallback'}{' '}
                · {repos.length} repos
              </span>
              <span className="hidden sm:inline text-[10px] opacity-75">
                ({syncedAt.slice(0, 10)})
              </span>
            </div>
            <button
              type="button"
              onClick={onRefreshGitHub}
              disabled={isSyncing}
              className="inline-flex items-center gap-1.5 rounded-lg border border-parchment-300 bg-parchment-50 px-3 py-1.5 font-mono text-xs text-charcoal-800 transition-colors hover:border-bronze-400 disabled:opacity-50 dark:border-charcoal-700 dark:bg-charcoal-900 dark:text-parchment-200"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              Sync
            </button>
          </div>
        </div>

        {/* Search + Category Filter Bar */}
        <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setShowAllRepos(false);
                  }}
                  className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                    active
                      ? 'bg-olive-600 font-medium text-parchment-50 dark:bg-olive-500 dark:text-charcoal-950'
                      : 'border border-parchment-300 bg-parchment-50 text-charcoal-800 hover:border-bronze-400 dark:border-charcoal-700 dark:bg-charcoal-900 dark:text-parchment-200'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-muted" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects or stack..."
              aria-label="Search projects"
              className="w-full rounded-lg border border-parchment-300 bg-parchment-50 py-2 pl-9 pr-3 text-xs text-charcoal-900 placeholder:text-slate-muted focus:border-bronze-400 focus:outline-none dark:border-charcoal-700 dark:bg-charcoal-900 dark:text-parchment-100"
            />
          </div>
        </div>

        {/* Projects Grid */}
        {visibleProjects.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-parchment-300 p-10 text-center dark:border-charcoal-700">
            <p className="font-mono text-sm text-slate-muted dark:text-slate-soft">
              No projects match "{searchQuery}" in {selectedCategory}.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-3 rounded-lg bg-olive-600 px-3 py-1.5 font-mono text-xs text-parchment-50"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project, idx) => {
              const ghMeta = project.repoName ? repoMetaMap.get(project.repoName.toLowerCase()) : undefined;
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.25, delay: Math.min(idx * 0.04, 0.2) }}
                  className={`group flex flex-col justify-between rounded-xl border p-5 transition-all hover:-translate-y-0.5 ${
                    project.featured
                      ? 'border-olive-600/35 bg-parchment-50 shadow-sm dark:border-olive-400/30 dark:bg-charcoal-900'
                      : 'border-parchment-300 bg-parchment-50/80 dark:border-charcoal-800 dark:bg-charcoal-900/75'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="rounded bg-olive-600/12 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide text-olive-700 dark:bg-olive-400/15 dark:text-olive-400">
                        {project.category}
                      </span>
                      <span className="rounded border border-bronze-400/35 bg-bronze-400/10 px-2 py-0.5 font-mono text-[10px] text-bronze-600 dark:text-bronze-300">
                        {project.status}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-charcoal-900 transition-colors group-hover:text-olive-700 dark:text-parchment-50 dark:group-hover:text-bronze-300">
                      {project.title}
                    </h3>

                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-muted dark:text-slate-soft">
                      {project.shortDescription}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-parchment-300/80 bg-parchment-100 px-2 py-0.5 font-mono text-[10px] text-charcoal-800 dark:border-charcoal-700 dark:bg-charcoal-850 dark:text-parchment-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-parchment-200 pt-3.5 dark:border-charcoal-800">
                    <button
                      type="button"
                      onClick={() => setActiveModalProject(project)}
                      className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-olive-700 transition-colors hover:text-bronze-500 dark:text-olive-400 dark:hover:text-bronze-300"
                    >
                      Inspect Dossier
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    <div className="flex items-center gap-2">
                      {ghMeta && ghMeta.stargazers_count > 0 && (
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-muted dark:text-slate-soft">
                          <Star className="h-3 w-3 text-bronze-400" />
                          {ghMeta.stargazers_count}
                        </span>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          className="rounded-md border border-parchment-300 p-1.5 text-charcoal-800 transition-colors hover:border-bronze-400 dark:border-charcoal-700 dark:text-parchment-200"
                        >
                          <Github className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} live website`}
                          className="rounded-md border border-olive-600/40 bg-olive-600/10 p-1.5 text-olive-700 transition-colors hover:bg-olive-600 hover:text-parchment-50 dark:border-olive-400/30 dark:text-olive-400"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        {/* Compact Expand/Collapse Control */}
        {filteredProjects.length > 6 && (
          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllRepos((v) => !v)}
              className="inline-flex items-center gap-2 rounded-lg border border-parchment-300 bg-parchment-50 px-5 py-2.5 font-mono text-xs font-medium text-charcoal-900 transition-colors hover:border-bronze-400 dark:border-charcoal-700 dark:bg-charcoal-900 dark:text-parchment-100"
            >
              {showAllRepos ? (
                <>
                  Show Compact Featured View (6)
                  <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  Show All {filteredProjects.length} Projects &amp; Repositories
                  <ChevronDown className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      <ProjectModal project={activeModalProject} onClose={() => setActiveModalProject(null)} />
    </section>
  );
};
