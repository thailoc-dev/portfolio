import { useCallback, useEffect, useRef, useState } from 'react';
import {
  OSS_CONTRIBUTION,
  PROFILE,
  type Locale,
  type MergedPullRequest,
  type PullRequestType,
} from '../data/portfolio';

const CACHE_KEY = 'thailoc-github-live-v2';
const LEGACY_CACHE_KEY = 'thailoc-oss-dbx-v1';

const KNOWN_TYPES = new Set<PullRequestType>([
  'perf',
  'fix',
  'feat',
  'refactor',
  'chore',
  'docs',
  'test',
]);

const CURATED_EXCLUDED_REPOS = new Set([
  'portfolio',
  'thailoc-dev',
  'orca-dev-toolbox',
  'orca-pptx-viewer',
  'hop',
  'orca-rose-pine',
  'orca-dracula-night',
  'express-typescript-boilerplate',
  'reactjs-boilerplate',
]);

export interface LiveGitHubRepo {
  name: string;
  fullName: string;
  htmlUrl: string;
  homepage: string | null;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  topics: string[];
  pushedAt: string;
}

export interface LiveGitHubData {
  oss: {
    starsCount: number | null;
    starsDisplay: string | null;
    forksCount: number | null;
    mergedCount: number | null;
    mergedCountDisplay: string | null;
    prs: MergedPullRequest[];
  };
  reposByName: Record<string, LiveGitHubRepo>;
  extraRepos: LiveGitHubRepo[];
  fetchedAt: number | null;
  source: 'live' | 'cache' | 'none';
  isLoading: boolean;
  error: 'rate_limit' | 'network' | null;
  refresh: () => void;
}

interface CachedGitHubPayload {
  oss: LiveGitHubData['oss'];
  reposByName: Record<string, LiveGitHubRepo>;
  extraRepos: LiveGitHubRepo[];
  fetchedAt: number;
}

interface GitHubRepoApiItem {
  name?: unknown;
  full_name?: unknown;
  html_url?: unknown;
  homepage?: unknown;
  description?: unknown;
  language?: unknown;
  stargazers_count?: unknown;
  forks_count?: unknown;
  topics?: unknown;
  pushed_at?: unknown;
  fork?: unknown;
}

interface GitHubSearchResponse {
  total_count?: unknown;
  items?: Array<{
    number?: unknown;
    title?: unknown;
    html_url?: unknown;
    closed_at?: unknown;
    updated_at?: unknown;
    pull_request?: {
      merged_at?: unknown;
    };
  }>;
}

export function formatCompactCount(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  }
  return String(count);
}

export function parsePrTitle(rawTitle: string): {
  type: PullRequestType;
  scope?: string;
  title: string;
} {
  const trimmed = rawTitle.trim();
  const match = trimmed.match(/^([a-zA-Z]+)(?:\(([^)]+)\))?!?:\s*(.+)$/);
  if (!match) {
    return { type: 'pr', title: trimmed };
  }

  const rawType = match[1].toLowerCase() as PullRequestType;
  const scope = match[2]?.trim() || undefined;
  const title = match[3].trim();

  return {
    type: KNOWN_TYPES.has(rawType) ? rawType : 'pr',
    scope,
    title: title || trimmed,
  };
}

export function formatRelativeTime(isoDate: string, locale: Locale): string {
  const timestamp = Date.parse(isoDate);
  if (Number.isNaN(timestamp)) return '';

  const diffMs = Math.max(0, Date.now() - timestamp);
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto', style: 'short' });

  if (diffMs < 60 * 1000) {
    return rtf.format(0, 'second');
  }

  const diffMinutes = Math.round(diffMs / (60 * 1000));
  if (diffMinutes < 60) {
    return rtf.format(-diffMinutes, 'minute');
  }

  const diffHours = Math.round(diffMs / (60 * 60 * 1000));
  if (diffHours < 24) {
    return rtf.format(-diffHours, 'hour');
  }

  const diffDays = Math.round(diffMs / (24 * 60 * 60 * 1000));
  if (diffDays < 30) {
    return rtf.format(-diffDays, 'day');
  }

  return new Intl.DateTimeFormat(locale === 'vi' ? 'vi-VN' : 'en-US', {
    month: 'short',
    day: 'numeric',
  }).format(new Date(timestamp));
}

function readCachedGitHubData(): CachedGitHubPayload | null {
  try {
    window.localStorage.removeItem(LEGACY_CACHE_KEY);
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CachedGitHubPayload>;
    if (
      !parsed.oss ||
      !Array.isArray(parsed.oss.prs) ||
      !parsed.reposByName ||
      !Array.isArray(parsed.extraRepos) ||
      typeof parsed.fetchedAt !== 'number'
    ) {
      return null;
    }
    return {
      oss: parsed.oss,
      reposByName: parsed.reposByName,
      extraRepos: parsed.extraRepos,
      fetchedAt: parsed.fetchedAt,
    };
  } catch {
    return null;
  }
}

function writeCachedGitHubData(payload: CachedGitHubPayload): void {
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // ignore storage quota errors
  }
}

function getEmptyState(): Omit<LiveGitHubData, 'refresh'> {
  return {
    oss: {
      starsCount: null,
      starsDisplay: null,
      forksCount: null,
      mergedCount: null,
      mergedCountDisplay: null,
      prs: [],
    },
    reposByName: {},
    extraRepos: [],
    fetchedAt: null,
    source: 'none',
    isLoading: true,
    error: null,
  };
}

export function useGitHubData(): LiveGitHubData {
  const initialCacheRef = useRef<CachedGitHubPayload | null>(null);
  if (initialCacheRef.current === null && typeof window !== 'undefined') {
    initialCacheRef.current = readCachedGitHubData();
  }

  const [state, setState] = useState<Omit<LiveGitHubData, 'refresh'>>(() => {
    const cached = initialCacheRef.current;
    if (cached) {
      return {
        oss: cached.oss,
        reposByName: cached.reposByName,
        extraRepos: cached.extraRepos,
        fetchedAt: cached.fetchedAt,
        source: 'cache',
        isLoading: true,
        error: null,
      };
    }
    return getEmptyState();
  });

  const isLoadingRef = useRef(false);
  const controllerRef = useRef<AbortController | null>(null);

  const fetchLive = useCallback(async (externalSignal?: AbortSignal, forceReload = false) => {
    if (isLoadingRef.current && !externalSignal) return;

    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    if (externalSignal) {
      if (externalSignal.aborted) {
        controller.abort();
      } else {
        externalSignal.addEventListener('abort', () => controller.abort(), { once: true });
      }
    }

    isLoadingRef.current = true;
    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    const fetchOptions: RequestInit = {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
      ...(forceReload ? { cache: 'no-cache' } : {}),
    };

    const dbxRepoUrl = `https://api.github.com/repos/${OSS_CONTRIBUTION.owner}/${OSS_CONTRIBUTION.name}`;
    const searchQuery = encodeURIComponent(
      `repo:${OSS_CONTRIBUTION.repo} is:pr author:${PROFILE.handle} is:merged`,
    );
    const dbxPrsUrl = `https://api.github.com/search/issues?q=${searchQuery}&sort=updated&order=desc&per_page=8`;
    const userReposUrl = `https://api.github.com/users/${PROFILE.handle}/repos?per_page=100&sort=updated`;

    try {
      const [dbxRepoRes, dbxPrsRes, userReposRes] = await Promise.allSettled([
        fetch(dbxRepoUrl, fetchOptions),
        fetch(dbxPrsUrl, fetchOptions),
        fetch(userReposUrl, fetchOptions),
      ]);

      if (controller.signal.aborted) return;

      let nextStarsCount: number | null | undefined;
      let nextStarsDisplay: string | null | undefined;
      let nextForksCount: number | null | undefined;
      let nextMergedCount: number | null | undefined;
      let nextMergedCountDisplay: string | null | undefined;
      let nextPrs: MergedPullRequest[] | undefined;
      let nextReposByName: Record<string, LiveGitHubRepo> | undefined;
      let nextExtraRepos: LiveGitHubRepo[] | undefined;

      let sawRateLimit = false;
      let updatedAny = false;

      if (dbxRepoRes.status === 'fulfilled') {
        const res = dbxRepoRes.value;
        if (res.status === 403 || res.status === 429) sawRateLimit = true;
        if (res.ok) {
          const data = (await res.json()) as GitHubRepoApiItem;
          if (typeof data.stargazers_count === 'number') {
            nextStarsCount = data.stargazers_count;
            nextStarsDisplay = formatCompactCount(data.stargazers_count);
            updatedAny = true;
          }
          if (typeof data.forks_count === 'number') {
            nextForksCount = data.forks_count;
            updatedAny = true;
          }
        }
      }

      if (dbxPrsRes.status === 'fulfilled') {
        const res = dbxPrsRes.value;
        if (res.status === 403 || res.status === 429) sawRateLimit = true;
        if (res.ok) {
          const data = (await res.json()) as GitHubSearchResponse;
          if (typeof data.total_count === 'number') {
            nextMergedCount = data.total_count;
            nextMergedCountDisplay = String(data.total_count);
            updatedAny = true;
          }
          if (Array.isArray(data.items)) {
            const parsed = data.items
              .filter(
                (item) =>
                  typeof item.number === 'number' &&
                  typeof item.title === 'string' &&
                  typeof item.html_url === 'string',
              )
              .map((item): MergedPullRequest => {
                const { type, scope, title } = parsePrTitle(item.title as string);
                const mergedAtRaw =
                  item.pull_request?.merged_at ?? item.closed_at ?? item.updated_at;
                const mergedAt = typeof mergedAtRaw === 'string' ? mergedAtRaw : undefined;
                return {
                  number: item.number as number,
                  scope,
                  type,
                  title,
                  url: item.html_url as string,
                  mergedAt,
                };
              })
              .sort((a, b) => {
                const timeA = a.mergedAt ? Date.parse(a.mergedAt) : 0;
                const timeB = b.mergedAt ? Date.parse(b.mergedAt) : 0;
                return timeB - timeA;
              })
              .slice(0, 5);

            nextPrs = parsed;
            updatedAny = true;
          }
        }
      }

      if (userReposRes.status === 'fulfilled') {
        const res = userReposRes.value;
        if (res.status === 403 || res.status === 429) sawRateLimit = true;
        if (res.ok) {
          const rawRepos = (await res.json()) as GitHubRepoApiItem[];
          if (Array.isArray(rawRepos)) {
            const byName: Record<string, LiveGitHubRepo> = {};
            const extra: LiveGitHubRepo[] = [];

            for (const item of rawRepos) {
              if (typeof item.name !== 'string' || typeof item.html_url !== 'string') continue;
              const repo: LiveGitHubRepo = {
                name: item.name,
                fullName:
                  typeof item.full_name === 'string'
                    ? item.full_name
                    : `${PROFILE.handle}/${item.name}`,
                htmlUrl: item.html_url,
                homepage:
                  typeof item.homepage === 'string' && item.homepage.trim()
                    ? item.homepage.trim()
                    : null,
                description:
                  typeof item.description === 'string' && item.description.trim()
                    ? item.description.trim()
                    : null,
                language: typeof item.language === 'string' ? item.language : null,
                stars: typeof item.stargazers_count === 'number' ? item.stargazers_count : 0,
                forks: typeof item.forks_count === 'number' ? item.forks_count : 0,
                topics: Array.isArray(item.topics)
                  ? item.topics.filter((t): t is string => typeof t === 'string')
                  : [],
                pushedAt: typeof item.pushed_at === 'string' ? item.pushed_at : '',
              };

              byName[repo.name] = repo;

              if (
                item.fork !== true &&
                repo.description &&
                !CURATED_EXCLUDED_REPOS.has(repo.name)
              ) {
                extra.push(repo);
              }
            }

            extra.sort((a, b) => Date.parse(b.pushedAt || '') - Date.parse(a.pushedAt || ''));

            nextReposByName = byName;
            nextExtraRepos = extra;
            updatedAny = true;
          }
        }
      }

      if (controller.signal.aborted) return;

      if (updatedAny) {
        const now = Date.now();
        setState((prev) => {
          const mergedState: Omit<LiveGitHubData, 'refresh'> = {
            oss: {
              starsCount: nextStarsCount !== undefined ? nextStarsCount : prev.oss.starsCount,
              starsDisplay:
                nextStarsDisplay !== undefined ? nextStarsDisplay : prev.oss.starsDisplay,
              forksCount: nextForksCount !== undefined ? nextForksCount : prev.oss.forksCount,
              mergedCount: nextMergedCount !== undefined ? nextMergedCount : prev.oss.mergedCount,
              mergedCountDisplay:
                nextMergedCountDisplay !== undefined
                  ? nextMergedCountDisplay
                  : prev.oss.mergedCountDisplay,
              prs: nextPrs !== undefined ? nextPrs : prev.oss.prs,
            },
            reposByName: nextReposByName ?? prev.reposByName,
            extraRepos: nextExtraRepos ?? prev.extraRepos,
            fetchedAt: now,
            source: 'live',
            isLoading: false,
            error: null,
          };

          writeCachedGitHubData({
            oss: mergedState.oss,
            reposByName: mergedState.reposByName,
            extraRepos: mergedState.extraRepos,
            fetchedAt: now,
          });

          return mergedState;
        });
      } else {
        setState((prev) => ({
          ...prev,
          source: prev.fetchedAt !== null ? 'cache' : 'none',
          isLoading: false,
          error: sawRateLimit ? 'rate_limit' : 'network',
        }));
      }
    } catch (err) {
      if ((err instanceof DOMException && err.name === 'AbortError') || controller.signal.aborted) {
        return;
      }
      setState((prev) => ({
        ...prev,
        source: prev.fetchedAt !== null ? 'cache' : 'none',
        isLoading: false,
        error: 'network',
      }));
    } finally {
      if (controllerRef.current === controller) {
        isLoadingRef.current = false;
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void fetchLive(controller.signal, false);

    return () => {
      controller.abort();
      controllerRef.current?.abort();
      isLoadingRef.current = false;
    };
  }, [fetchLive]);

  const refresh = useCallback(() => {
    if (isLoadingRef.current) return;
    void fetchLive(undefined, true);
  }, [fetchLive]);

  return {
    ...state,
    refresh,
  };
}
