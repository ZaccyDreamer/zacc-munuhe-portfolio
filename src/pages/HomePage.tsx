import React, { useState } from 'react';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { EngineeringGallery } from '../components/EngineeringGallery';
import { WebShowcaseSection } from '../components/WebShowcaseSection';
import { MediaGallerySection } from '../components/MediaGallerySection';
import { LeadershipSection } from '../components/LeadershipSection';
import { ContactSection } from '../components/ContactSection';
import { GitHubRepoItem } from '../data/githubFallback';

interface HomePageProps {
  repos: GitHubRepoItem[];
  syncSource: 'live' | 'cache' | 'fallback';
  syncedAt: string;
  isSyncing: boolean;
  onRefreshGitHub: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  repos,
  syncSource,
  syncedAt,
  isSyncing,
  onRefreshGitHub,
}) => {
  const [activeDisciplineTab, setActiveDisciplineTab] = useState<'engineering' | 'web' | 'media'>('engineering');

  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ProjectsSection
        repos={repos}
        syncSource={syncSource}
        syncedAt={syncedAt}
        isSyncing={isSyncing}
        onRefreshGitHub={onRefreshGitHub}
      />

      {/* Compact Workbench Switcher Bar so visitors can jump cleanly without endless scrolling */}
      <div className="border-b border-parchment-300/70 bg-parchment-200/40 dark:border-charcoal-800 dark:bg-charcoal-900/40">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <span className="font-mono text-[11px] uppercase tracking-wider text-slate-muted dark:text-slate-soft">
            LAB &amp; DEPLOYMENT WORKBENCH //
          </span>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'engineering', label: '3D CAD & Hardware', anchor: 'engineering' },
                { id: 'web', label: 'Software & Web Apps', anchor: 'web-showcase' },
                { id: 'media', label: 'Lab Media Gallery', anchor: 'media-gallery' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveDisciplineTab(tab.id);
                  document.getElementById(tab.anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className={`rounded-md px-3 py-1 font-mono text-xs transition-colors ${
                  activeDisciplineTab === tab.id
                    ? 'bg-olive-600 text-parchment-50 dark:bg-olive-500 dark:text-charcoal-950'
                    : 'border border-parchment-300 bg-parchment-50 text-charcoal-800 hover:border-bronze-400 dark:border-charcoal-700 dark:bg-charcoal-850 dark:text-parchment-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <EngineeringGallery />
      <WebShowcaseSection repos={repos} />
      <MediaGallerySection />
      <LeadershipSection />
      <ContactSection />
    </main>
  );
};
