import { GITHUB_FALLBACK_REPOS, GitHubRepoItem } from '../data/githubFallback';

const CACHE_KEY = 'zm_github_repos_v1';
const CACHE_TTL_MS = 1000 * 60 * 30; // 30 minutes
const GITHUB_USER = 'ZaccyDreamer';

export interface GitHubSyncResult {
  repos: GitHubRepoItem[];
  source: 'live' | 'cache' | 'fallback';
  syncedAt: string;
}

interface CachedPayload {
  repos: GitHubRepoItem[];
  syncedAt: string;
  timestamp: number;
}

export async function fetchZaccGitHubRepos(forceRefresh = false): Promise<GitHubSyncResult> {
  if (!forceRefresh && typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed: CachedPayload = JSON.parse(raw);
        if (Date.now() - parsed.timestamp < CACHE_TTL_MS && Array.isArray(parsed.repos) && parsed.repos.length > 0) {
          return {
            repos: parsed.repos,
            source: 'cache',
            syncedAt: parsed.syncedAt,
          };
        }
      }
    } catch {
      // Ignore storage parsing errors
    }
  }

  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 7000);
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`,
      {
        headers: { Accept: 'application/vnd.github+json' },
        signal: controller.signal,
      }
    );
    window.clearTimeout(timer);

    if (!response.ok) {
      throw new Error(`GitHub API HTTP ${response.status}`);
    }

    const data: GitHubRepoItem[] = await response.json();
    const syncedAt = new Date().toISOString();

    if (typeof window !== 'undefined' && Array.isArray(data) && data.length > 0) {
      try {
        const payload: CachedPayload = {
          repos: data,
          syncedAt,
          timestamp: Date.now(),
        };
        window.localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
      } catch {
        // Ignore storage quota errors
      }
    }

    return {
      repos: data.length > 0 ? data : GITHUB_FALLBACK_REPOS,
      source: 'live',
      syncedAt,
    };
  } catch {
    return {
      repos: GITHUB_FALLBACK_REPOS,
      source: 'fallback',
      syncedAt: '2026-12-07T00:00:00Z',
    };
  }
}
