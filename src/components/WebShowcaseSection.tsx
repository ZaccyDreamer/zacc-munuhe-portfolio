import React, { useMemo } from 'react';
import { ExternalLink, Github, Globe, Monitor } from 'lucide-react';
import { buildMergedProjects } from '../data/curatedProjects';
import { GitHubRepoItem } from '../data/githubFallback';

interface WebShowcaseSectionProps {
  repos: GitHubRepoItem[];
  onInspectProject?: (repoName: string) => void;
}

export const WebShowcaseSection: React.FC<WebShowcaseSectionProps> = ({ repos }) => {
  const webProjects = useMemo(() => {
    const merged = buildMergedProjects(repos);
    return merged.filter((item) => item.isWebShowcase || Boolean(item.liveUrl));
  }, [repos]);

  return (
    <section id="web-showcase" className="border-b border-parchment-300/70 py-14 dark:border-charcoal-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-bronze-500 dark:text-bronze-300">
              04 // Software &amp; Web Deployments
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-charcoal-900 sm:text-3xl dark:text-parchment-50">
              Web Applications &amp; Platforms
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-slate-muted dark:text-slate-soft">
            Websites and full-stack software platforms identified from public GitHub repositories,
            distinguishing live deployed sites from MVP development repositories.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {webProjects.map((app) => (
            <article
              key={app.id}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-parchment-300 bg-parchment-50 transition-all hover:border-bronze-400/70 dark:border-charcoal-800 dark:bg-charcoal-900"
            >
              <div>
                {/* Browser Frame Preview Header */}
                <div className="border-b border-parchment-200 bg-parchment-100/80 px-3.5 py-2 dark:border-charcoal-800 dark:bg-charcoal-850">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-bronze-400/70" />
                      <span className="h-2 w-2 rounded-full bg-olive-500/70" />
                      <span className="h-2 w-2 rounded-full bg-slate-muted/50" />
                    </div>
                    <span className="truncate font-mono text-[10px] text-slate-muted dark:text-slate-soft">
                      {app.liveUrl ? app.liveUrl.replace(/^https?:\/\//, '') : `github.com/ZaccyDreamer/${app.repoName}`}
                    </span>
                  </div>
                </div>

                {/* Preview Media or Clean Technical Header */}
                {app.image ? (
                  <div className="h-36 w-full overflow-hidden border-b border-parchment-200 bg-charcoal-950 dark:border-charcoal-800">
                    <img
                      src={app.image}
                      alt={`${app.title} preview`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex h-24 items-center justify-between border-b border-parchment-200 bg-gradient-to-br from-charcoal-900 to-charcoal-850 px-5 dark:border-charcoal-800">
                    <div className="flex items-center gap-2.5 text-parchment-100">
                      {app.liveUrl ? (
                        <Globe className="h-5 w-5 text-olive-400" />
                      ) : (
                        <Monitor className="h-5 w-5 text-bronze-300" />
                      )}
                      <span className="font-mono text-xs uppercase tracking-wider">
                        {app.liveUrl ? 'Live Production URL' : 'Full-Stack Repository'}
                      </span>
                    </div>
                    <span className="rounded bg-parchment-100/10 px-2 py-0.5 font-mono text-[10px] text-bronze-300">
                      {app.status}
                    </span>
                  </div>
                )}

                <div className="p-5">
                  <h3 className="font-display text-base font-semibold text-charcoal-900 dark:text-parchment-50">
                    {app.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-muted dark:text-slate-soft">
                    {app.shortDescription}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {app.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-parchment-300/80 bg-parchment-100 px-2 py-0.5 font-mono text-[10px] text-charcoal-800 dark:border-charcoal-700 dark:bg-charcoal-850 dark:text-parchment-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 border-t border-parchment-200 px-5 py-3.5 dark:border-charcoal-800">
                {app.liveUrl && (
                  <a
                    href={app.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-olive-600 px-3 py-2 font-mono text-[11px] font-medium text-parchment-50 transition-colors hover:bg-olive-700 dark:bg-olive-500 dark:hover:bg-olive-400 dark:hover:text-charcoal-950"
                  >
                    Visit Live Website
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {app.githubUrl && (
                  <a
                    href={app.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center justify-center gap-1.5 rounded-lg border border-parchment-300 bg-parchment-100 px-3 py-2 font-mono text-[11px] font-medium text-charcoal-900 transition-colors hover:border-bronze-400 dark:border-charcoal-700 dark:bg-charcoal-850 dark:text-parchment-100 ${
                      !app.liveUrl ? 'flex-1' : ''
                    }`}
                  >
                    <Github className="h-3.5 w-3.5" />
                    View Source Code
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
