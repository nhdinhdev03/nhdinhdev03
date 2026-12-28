import { useCallback, useEffect, useRef, useState } from 'react';
import { GITHUB_USERNAME } from '../data/portfolioData';
import type { GitHubRepoTelemetry, Locale, NavSectionId } from '../types/portfolio';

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

export function useGitHubTelemetry(): GitHubRepoTelemetry {
  const [telemetry, setTelemetry] = useState<GitHubRepoTelemetry>({
    publicReposCount: 5,
    starsByRepo: {},
    updatedByRepo: {},
    languageByRepo: {},
    syncedAt: null,
    source: 'static',
  });

  useEffect(() => {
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

        setTelemetry({
          publicReposCount: repos.length,
          starsByRepo,
          updatedByRepo,
          languageByRepo,
          syncedAt: new Date().toISOString(),
          source: 'live',
        });
      } catch {
        // Silent fallback to curated static telemetry
      }
    }

    fetchRepos();
    return () => controller.abort();
  }, []);

  return telemetry;
}

export function useScrollSpy(navLockUntilRef: React.MutableRefObject<number>) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrollRatio, setScrollRatio] = useState(0);
  const [activeNav, setActiveNav] = useState<NavSectionId>('top');

  useEffect(() => {
    let ticking = false;

    const detectActiveSection = (y: number): NavSectionId => {
      if (y < 140) return 'top';
      const stackEl = document.getElementById('stack');
      const projectsEl = document.getElementById('projects');
      const connectEl = document.getElementById('connect-sidebar');

      if (window.innerWidth < 1024 && connectEl && connectEl.getBoundingClientRect().top <= 240) {
        return 'connect-sidebar';
      }
      if (stackEl && stackEl.getBoundingClientRect().top <= 240) {
        return 'stack';
      }
      if (projectsEl && projectsEl.getBoundingClientRect().top <= 240) {
        return 'projects';
      }
      return 'top';
    };

    const update = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      setIsScrolled(y > 12);
      setShowBackToTop(y > 420);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollRatio(Math.min(1, Math.max(0, y / max)));

      if (Date.now() > navLockUntilRef.current) {
        setActiveNav(detectActiveSection(y));
      }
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
  }, [navLockUntilRef]);

  return { isScrolled, showBackToTop, scrollRatio, activeNav, setActiveNav };
}
