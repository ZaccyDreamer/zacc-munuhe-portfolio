import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { ProjectsSection } from '../components/ProjectsSection';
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

      <ContactSection />
    </main>
  );
};
