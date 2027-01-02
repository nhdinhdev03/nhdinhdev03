import { useCallback, useEffect, useRef, useState } from 'react';
import { GITHUB_USERNAME } from '../data/portfolioData';
import type { GitHubRepoTelemetry, Locale, ViewTab } from '../types/portfolio';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export function useIctClock(locale: Locale): string {
  const formatClock = useCallback(() => {
    try {
      const fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Ho_Chi_Minh',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });
      return `${fmt.format(new Date())} ICT · ${locale === 'vi' ? 'Sẵn sàng' : 'Available'}`;
    } catch {
      return `UTC+7 · ${locale === 'vi' ? 'Sẵn sàng' : 'Available'}`;
    }
  }, [locale]);

  const [clockText, setClockText] = useState<string>(() => formatClock());

  useEffect(() => {
    setClockText(formatClock());
    const id = window.setInterval(() => setClockText(formatClock()), 30_000);
    return () => window.clearInterval(id);
  }, [formatClock]);

  return clockText;
}

export function useToastCopy(locale: Locale) {
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [toastVisible, setToastVisible] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);

  const showNotice = useCallback((msg: string) => {
    setStatusMessage(msg);
    setToastVisible(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 2800);
  }, []);

  const copyText = useCallback(
    async (value: string, fallbackMailto?: string) => {
      const successMsg =
        locale === 'vi' ? `Đã sao chép ${value} vào clipboard.` : `Copied ${value} to clipboard.`;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(value);
          showNotice(successMsg);
        } else if (fallbackMailto) {
          window.location.href = `mailto:${fallbackMailto}`;
        }
      } catch {
        if (fallbackMailto) {
          window.location.href = `mailto:${fallbackMailto}`;
        }
      }
    },
    [locale, showNotice]
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  return { statusMessage, toastVisible, showNotice, copyText };
}

interface RawGitHubRepo {
  name: string;
  stargazers_count: number;
  pushed_at: string;
  language: string | null;
}

const TELEMETRY_CACHE_KEY = 'nhd_github_telemetry_v1';
const TELEMETRY_TTL_MS = 15 * 60 * 1000;

function readCachedTelemetry(): GitHubRepoTelemetry | null {
  try {
    const raw = window.sessionStorage.getItem(TELEMETRY_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { savedAt: number; data: GitHubRepoTelemetry };
    if (Date.now() - parsed.savedAt > TELEMETRY_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

export function useGitHubTelemetry(): GitHubRepoTelemetry {
  const [telemetry, setTelemetry] = useState<GitHubRepoTelemetry>(
    () =>
      readCachedTelemetry() ?? {
        publicReposCount: null,
        starsByRepo: {},
        updatedByRepo: {},
        languageByRepo: {},
        syncedAt: null,
        source: 'static',
      }
  );

  useEffect(() => {
    if (readCachedTelemetry()) return;
    const controller = new AbortController();

    async function fetchRepos() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
          {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }
        );
        if (!res.ok) return;
        const repos = (await res.json()) as RawGitHubRepo[];
        if (!Array.isArray(repos) || repos.length === 0) return;

        const starsByRepo: Record<string, number> = {};
        const updatedByRepo: Record<string, string> = {};
        const languageByRepo: Record<string, string> = {};

        for (const repo of repos) {
          starsByRepo[repo.name] = repo.stargazers_count ?? 0;
          if (repo.language) languageByRepo[repo.name] = repo.language;
          if (repo.pushed_at) {
            updatedByRepo[repo.name] = repo.pushed_at.slice(0, 7);
          }
        }

        const nextData: GitHubRepoTelemetry = {
          publicReposCount: repos.length,
          starsByRepo,
          updatedByRepo,
          languageByRepo,
          syncedAt: new Date().toISOString(),
          source: 'live',
        };
        setTelemetry(nextData);
        try {
          window.sessionStorage.setItem(
            TELEMETRY_CACHE_KEY,
            JSON.stringify({ savedAt: Date.now(), data: nextData })
          );
        } catch {
          // Ignore storage quota errors
        }
      } catch {
        // Silent fallback to curated static telemetry
      }
    }

    fetchRepos();
    return () => controller.abort();
  }, []);

  return telemetry;
}

const VALID_TABS: readonly ViewTab[] = ['overview', 'projects', 'stack', 'connect'];

function resolveInitialTab(): ViewTab {
  if (typeof window === 'undefined') return 'overview';
  const params = new URLSearchParams(window.location.search);
  const qTab = params.get('view');
  if (qTab && VALID_TABS.includes(qTab as ViewTab)) {
    return qTab as ViewTab;
  }
  const hash = window.location.hash.replace(/^#/, '');
  if (hash === 'projects') return 'projects';
  if (hash === 'stack') return 'stack';
  if (hash === 'connect' || hash === 'connect-sidebar') return 'connect';
  return 'overview';
}

export function useViewRouter(reducedMotion: boolean) {
  const [activeTab, setActiveTab] = useState<ViewTab>(() => resolveInitialTab());
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrollRatio, setScrollRatio] = useState(0);

  // Normalize any legacy #hash URL on mount into clean query URL without '#'
  useEffect(() => {
    if (window.location.hash) {
      const url = new URL(window.location.href);
      url.hash = '';
      if (activeTab === 'overview') {
        url.searchParams.delete('view');
      } else {
        url.searchParams.set('view', activeTab);
      }
      window.history.replaceState({ tab: activeTab }, '', url.toString());
    }
  }, []);

  const navigateTab = useCallback(
    (nextTab: ViewTab) => {
      setActiveTab(nextTab);
      const url = new URL(window.location.href);
      url.hash = '';
      if (nextTab === 'overview') {
        url.searchParams.delete('view');
      } else {
        url.searchParams.set('view', nextTab);
      }
      window.history.pushState({ tab: nextTab }, '', url.toString());
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    },
    [reducedMotion]
  );

  useEffect(() => {
    const onPopState = () => {
      setActiveTab(resolveInitialTab());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      setIsScrolled(y > 12);
      setShowBackToTop(y > 320);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollRatio(Math.min(1, Math.max(0, y / max)));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeTab]);

  return { activeTab, navigateTab, isScrolled, showBackToTop, scrollRatio };
}
