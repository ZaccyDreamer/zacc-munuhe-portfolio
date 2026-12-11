import React, { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LoadingScreen } from './components/LoadingScreen';
import { HomePage } from './pages/HomePage';
import { JourneyPage } from './pages/JourneyPage';
import { GalleryPage } from './pages/GalleryPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { useTheme } from './hooks/useTheme';
import { GITHUB_FALLBACK_REPOS, GitHubRepoItem } from './data/githubFallback';
import { fetchZaccGitHubRepos } from './services/github';

const AppShell: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [booting, setBooting] = useState(true);
  const [repos, setRepos] = useState<GitHubRepoItem[]>(GITHUB_FALLBACK_REPOS);
  const [syncSource, setSyncSource] = useState<'live' | 'cache' | 'fallback'>('fallback');
  const [syncedAt, setSyncedAt] = useState<string>('2026-12-07T00:00:00Z');
  const [isSyncing, setIsSyncing] = useState(false);

  const syncGitHub = useCallback(async (force = false) => {
    setIsSyncing(true);
    const result = await fetchZaccGitHubRepos(force);
    setRepos(result.repos);
    setSyncSource(result.source);
    setSyncedAt(result.syncedAt);
    setIsSyncing(false);
  }, []);

  useEffect(() => {
    const bootTimer = window.setTimeout(() => setBooting(false), 550);
    syncGitHub(false);
    return () => window.clearTimeout(bootTimer);
  }, [syncGitHub]);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [location]);

  return (
    <div className="relative isolate min-h-screen bg-white text-charcoal-900 transition-colors duration-200 dark:bg-charcoal-950 dark:text-parchment-100">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden">
        <img
          src="/media/zm-logo-watermark.png"
          alt=""
          className="w-[min(72vw,760px)] opacity-[0.045] dark:opacity-[0.035]"
        />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <AnimatePresence>{booting && <LoadingScreen />}</AnimatePresence>

        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <Routes location={location}>
                <Route
                  path="/"
                  element={
                    <HomePage
                      repos={repos}
                      syncSource={syncSource}
                      syncedAt={syncedAt}
                      isSyncing={isSyncing}
                      onRefreshGitHub={() => syncGitHub(true)}
                    />
                  }
                />
                <Route path="/journey" element={<JourneyPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </div>

        <Footer />
      </div>
    </div>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
