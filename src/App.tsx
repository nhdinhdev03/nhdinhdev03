import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CommandPaletteModal, type CommandEntry } from './components/CommandPaletteModal';
import { ConnectWorkspace } from './components/ConnectWorkspace';
import { DeveloperTrackSidebar } from './components/DeveloperTrackSidebar';
import { EngineeringStack } from './components/EngineeringStack';
import { ProfileOverview } from './components/ProfileOverview';
import { ProfileToolbar } from './components/ProfileToolbar';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import { RightSidebar } from './components/RightSidebar';
import { StackWorkspace } from './components/StackWorkspace';
import { Topbar } from './components/Topbar';
import { CONTACT_EMAIL, GITHUB_PROFILE_URL, PROJECTS, UI_COPY } from './data/portfolioData';
import {
  useGitHubTelemetry,
  useIctClock,
  usePrefersReducedMotion,
  useToastCopy,
  useViewRouter,
} from './hooks/usePortfolio';
import type {
  Locale,
  ProjectCategory,
  ProjectItem,
  ProjectSortMode,
  StackDomain,
} from './types/portfolio';

export function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    try {
      const saved = window.localStorage.getItem('nhd_locale');
      return saved === 'vi' ? 'vi' : 'en';
    } catch {
      return 'en';
    }
  });
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortMode, setSortMode] = useState<ProjectSortMode>('featured');
  const [liveDemoOnly, setLiveDemoOnly] = useState<boolean>(false);
  const [showAllDetails, setShowAllDetails] = useState<boolean>(false);
  const [highlightedDomain, setHighlightedDomain] = useState<StackDomain['id'] | null>(null);
  const [inspectProjectId, setInspectProjectId] = useState<ProjectItem['id'] | null>(null);
  const [cmdOpen, setCmdOpen] = useState<boolean>(false);

  const highlightTimerRef = useRef<number | null>(null);

  const reducedMotion = usePrefersReducedMotion();
  const clockText = useIctClock(locale);
  const telemetry = useGitHubTelemetry();
  const { statusMessage, toastVisible, copyText } = useToastCopy(locale);
  const { activeTab, navigateTab, isScrolled, showBackToTop, scrollRatio } =
    useViewRouter(reducedMotion);

  const t = UI_COPY[locale];

  const handleChangeLocale = useCallback((next: Locale) => {
    setLocale(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem('nhd_locale', next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const categoryCounts = useMemo(
    () => ({
      all: PROJECTS.length,
      backend: PROJECTS.filter((p) => p.category === 'backend').length,
      frontend: PROJECTS.filter((p) => p.category === 'frontend').length,
    }),
    []
  );

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PROJECTS.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (liveDemoOnly && !p.hasLiveDemo) return false;
      if (!q) return true;
      const haystack = [
        p.title,
        p.repoName,
        p.shortDesc[locale],
        p.footerStage[locale],
        p.slashLeft,
        p.slashRight,
        ...p.tags,
        ...p.searchTokens,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    if (sortMode === 'az') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortMode === 'stack') {
      return [...list].sort((a, b) => a.slashLeft.localeCompare(b.slashLeft) || a.title.localeCompare(b.title));
    }
    return list;
  }, [activeCategory, liveDemoOnly, locale, searchQuery, sortMode]);

  const resetAllFilters = useCallback(() => {
    setActiveCategory('all');
    setSearchQuery('');
    setLiveDemoOnly(false);
    setSortMode('featured');
  }, []);

  const hasActiveFilter = activeCategory !== 'all' || searchQuery.trim().length > 0 || liveDemoOnly;

  const handleTrackSelect = useCallback(
    (cat: ProjectCategory) => {
      setActiveCategory(cat);
      if (activeTab !== 'overview' && activeTab !== 'projects') {
        navigateTab('projects');
      } else {
        document.getElementById('projects')?.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    },
    [activeTab, navigateTab, reducedMotion]
  );

  const handleToggleTechFilter = useCallback(
    (techKey: string) => {
      setActiveCategory('all');
      setLiveDemoOnly(false);
      const isClearing = searchQuery.trim().toLowerCase() === techKey;
      const next = isClearing ? '' : techKey;
      setSearchQuery(next);

      if (next) {
        if (activeTab !== 'projects') {
          navigateTab('projects');
        } else {
          document.getElementById('projects')?.scrollIntoView({
            behavior: reducedMotion ? 'auto' : 'smooth',
            block: 'start',
          });
        }
      }
    },
    [activeTab, navigateTab, reducedMotion, searchQuery]
  );

  const handleJumpDomain = useCallback(
    (domain: StackDomain['id']) => {
      if (activeTab !== 'stack') {
        navigateTab('stack');
      }
      setHighlightedDomain(domain);
      if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
      highlightTimerRef.current = window.setTimeout(() => {
        setHighlightedDomain(null);
      }, 2200);
    },
    [activeTab, navigateTab]
  );

  const inspectedProject = useMemo(
    () => PROJECTS.find((p) => p.id === inspectProjectId) ?? null,
    [inspectProjectId]
  );

  const handlePrevProject = useCallback(() => {
    if (!inspectProjectId) return;
    const idx = PROJECTS.findIndex((p) => p.id === inspectProjectId);
    const nextIdx = (idx - 1 + PROJECTS.length) % PROJECTS.length;
    setInspectProjectId(PROJECTS[nextIdx].id);
  }, [inspectProjectId]);

  const handleNextProject = useCallback(() => {
    if (!inspectProjectId) return;
    const idx = PROJECTS.findIndex((p) => p.id === inspectProjectId);
    const nextIdx = (idx + 1) % PROJECTS.length;
    setInspectProjectId(PROJECTS[nextIdx].id);
  }, [inspectProjectId]);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setInspectProjectId(null);
        setCmdOpen((prev) => !prev);
      }
    };
    document.addEventListener('keydown', onGlobalKey);
    return () => document.removeEventListener('keydown', onGlobalKey);
  }, []);

  const commands: CommandEntry[] = useMemo(
    () => [
      {
        id: 'nav-overview',
        label: locale === 'vi' ? 'Mở tab Tổng quan' : 'Open Overview View',
        meta: locale === 'vi' ? 'Trang' : 'View',
        run: () => navigateTab('overview'),
      },
      {
        id: 'nav-projects',
        label: locale === 'vi' ? 'Mở tab Dự án Tiêu biểu' : 'Open Selected Projects View',
        meta: locale === 'vi' ? 'Trang' : 'View',
        run: () => navigateTab('projects'),
      },
      {
        id: 'nav-stack',
        label: locale === 'vi' ? 'Mở tab Năng lực Kỹ thuật' : 'Open Tech Stack View',
        meta: locale === 'vi' ? 'Trang' : 'View',
        run: () => navigateTab('stack'),
      },
      {
        id: 'nav-connect',
        label: locale === 'vi' ? 'Mở tab Kết nối & Liên hệ' : 'Open Connect & Contact View',
        meta: locale === 'vi' ? 'Trang' : 'View',
        run: () => navigateTab('connect'),
      },
      {
        id: 'filter-backend',
        label: locale === 'vi' ? 'Lọc: Backend & API' : 'Filter: Backend & APIs',
        meta: locale === 'vi' ? 'Bộ lọc' : 'Filter',
        run: () => {
          setActiveCategory('backend');
          navigateTab('projects');
        },
      },
      {
        id: 'filter-frontend',
        label: locale === 'vi' ? 'Lọc: Frontend & Web' : 'Filter: Frontend & Web',
        meta: locale === 'vi' ? 'Bộ lọc' : 'Filter',
        run: () => {
          setActiveCategory('frontend');
          navigateTab('projects');
        },
      },
      {
        id: 'filter-all',
        label: locale === 'vi' ? 'Hiện tất cả Dự án Công khai' : 'Filter: All Public Projects',
        meta: locale === 'vi' ? 'Bộ lọc' : 'Filter',
        run: () => {
          resetAllFilters();
          navigateTab('projects');
        },
      },
      {
        id: 'toggle-details',
        label: locale === 'vi' ? 'Bật/Tắt Chi tiết Nổi bật Dự án' : 'Toggle Inline Project Highlights',
        meta: locale === 'vi' ? 'Hiển thị' : 'View',
        run: () => setShowAllDetails((prev) => !prev),
      },
      {
        id: 'toggle-lang',
        label: locale === 'vi' ? 'Chuyển sang Tiếng Anh (EN)' : 'Switch to Vietnamese (VI)',
        meta: 'Locale',
        run: () => handleChangeLocale(locale === 'vi' ? 'en' : 'vi'),
      },
      {
        id: 'copy-email',
        label: `${locale === 'vi' ? 'Sao chép Email' : 'Copy Email'} (${CONTACT_EMAIL})`,
        meta: locale === 'vi' ? 'Thao tác' : 'Action',
        run: () => void copyText(CONTACT_EMAIL, CONTACT_EMAIL),
      },
      {
        id: 'print-cv',
        label: locale === 'vi' ? 'In / Lưu CV dạng PDF' : 'Print / Save CV as PDF',
        meta: locale === 'vi' ? 'Thao tác' : 'Action',
        run: () => window.print(),
      },
      ...PROJECTS.map((p) => ({
        id: `inspect-${p.id}`,
        label: `${locale === 'vi' ? 'Xem kiến trúc' : 'Inspect'}: ${p.title}`,
        meta: locale === 'vi' ? 'Dự án' : 'Project',
        run: () => setInspectProjectId(p.id),
      })),
      {
        id: 'ext-apistudio',
        label: locale === 'vi' ? 'Mở Live Site Spring API Studio' : 'Open Spring API Studio Live Site',
        meta: 'External',
        run: () => window.open('https://nhdinhdev03.github.io/spring-api-studio/', '_blank', 'noopener'),
      },
      {
        id: 'ext-downloader',
        label: locale === 'vi' ? 'Mở Live Demo Social Video Downloader' : 'Open Social Video Downloader Live Demo',
        meta: 'External',
        run: () => window.open('https://download-video-teal.vercel.app', '_blank', 'noopener'),
      },
      {
        id: 'ext-github',
        label: locale === 'vi' ? 'Mở Hồ sơ GitHub (@nhdinhdev03)' : 'Open GitHub Profile (@nhdinhdev03)',
        meta: 'External',
        run: () => window.open(GITHUB_PROFILE_URL, '_blank', 'noopener'),
      },
    ],
    [copyText, handleChangeLocale, locale, navigateTab, resetAllFilters]
  );

  const countText = searchQuery.trim()
    ? `${t.filtered} "${searchQuery.trim()}" · ${filteredProjects.length} / ${PROJECTS.length}`
    : `${t.showing} ${filteredProjects.length} / ${PROJECTS.length}`;

  const projectsSection = (
    <section id="projects" className="group-block" aria-labelledby="projects-heading">
      <div className="group-header">
        <h2 id="projects-heading" className="group-title">
          {t.selectedProjects}
        </h2>

        <div className="group-meta-row">
          <span id="visible-label" className="group-meta tabular">
            {countText}
          </span>

          <div className="sort-pill-group" role="group" aria-label="Sort projects">
            <button
              type="button"
              className="sort-pill-btn"
              aria-pressed={sortMode === 'featured'}
              onClick={() => setSortMode('featured')}
            >
              {t.sortFeatured}
            </button>
            <button
              type="button"
              className="sort-pill-btn"
              aria-pressed={sortMode === 'az'}
              onClick={() => setSortMode('az')}
            >
              {t.sortAZ}
            </button>
            <button
              type="button"
              className="sort-pill-btn"
              aria-pressed={sortMode === 'stack'}
              onClick={() => setSortMode('stack')}
            >
              {t.sortStack}
            </button>
          </div>
        </div>
      </div>

      <div className="project-search-bar">
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ color: 'var(--text-muted)', flexShrink: 0 }}
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          id="project-search"
          className="project-search-input"
          type="search"
          placeholder={t.searchPlaceholder}
          aria-label="Filter projects by keyword or technology"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {hasActiveFilter && (
          <button id="clear-filters-btn" className="search-clear-btn" type="button" onClick={resetAllFilters}>
            {t.reset}
          </button>
        )}
      </div>

      <div className="card-stack">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            locale={locale}
            detailsOpen={showAllDetails}
            reducedMotion={reducedMotion}
            starsCount={telemetry.starsByRepo[project.repoName]}
            updatedLabel={telemetry.updatedByRepo[project.repoName]}
            onInspect={(id) => setInspectProjectId(id)}
            onSelectTechTag={handleToggleTechFilter}
          />
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div id="projects-empty" className="empty-state" role="status">
          <p id="empty-text">{t.emptyText}</p>
          <button id="empty-reset-btn" className="btn-surface" type="button" onClick={resetAllFilters}>
            {t.showAllProjects}
          </button>
        </div>
      )}
    </section>
  );

  return (
    <>
      <a className="skip-link" href="#main">
        {t.skip}
      </a>

      <Topbar
        locale={locale}
        onChangeLocale={handleChangeLocale}
        activeTab={activeTab}
        onSelectTab={navigateTab}
        isScrolled={isScrolled}
        scrollRatio={scrollRatio}
        onOpenCmd={() => setCmdOpen(true)}
      />

      <div className="shell">
        <DeveloperTrackSidebar
          locale={locale}
          activeCategory={activeCategory}
          clockText={clockText}
          telemetry={telemetry}
          onSelectTrack={handleTrackSelect}
          onJumpContact={() => navigateTab('connect')}
        />

        <main id="main" className="main-column">
          {activeTab === 'overview' && (
            <div key="overview" className="view-stage">
              <ProfileToolbar
                locale={locale}
                activeCategory={activeCategory}
                visibleCount={filteredProjects.length}
                counts={categoryCounts}
                showAllDetails={showAllDetails}
                liveDemoOnly={liveDemoOnly}
                onSelectCategory={setActiveCategory}
                onToggleDetailsAll={() => setShowAllDetails((prev) => !prev)}
                onToggleLiveDemoOnly={() => setLiveDemoOnly((prev) => !prev)}
              />

              <ProfileOverview
                locale={locale}
                copyStatus={statusMessage}
                onCopyEmail={() => void copyText(CONTACT_EMAIL, CONTACT_EMAIL)}
              />

              {projectsSection}

              <EngineeringStack
                locale={locale}
                activeQuery={searchQuery}
                highlightedDomain={highlightedDomain}
                onToggleTechFilter={handleToggleTechFilter}
              />
            </div>
          )}

          {activeTab === 'projects' && (
            <div key="projects" className="view-stage">
              <ProfileToolbar
                locale={locale}
                eyebrow={t.projectsViewEyebrow}
                title={t.projectsViewTitle}
                activeCategory={activeCategory}
                visibleCount={filteredProjects.length}
                counts={categoryCounts}
                showAllDetails={showAllDetails}
                liveDemoOnly={liveDemoOnly}
                onSelectCategory={setActiveCategory}
                onToggleDetailsAll={() => setShowAllDetails((prev) => !prev)}
                onToggleLiveDemoOnly={() => setLiveDemoOnly((prev) => !prev)}
              />

              {projectsSection}
            </div>
          )}

          {activeTab === 'stack' && (
            <StackWorkspace
              key="stack"
              locale={locale}
              activeQuery={searchQuery}
              highlightedDomain={highlightedDomain}
              onToggleTechFilter={handleToggleTechFilter}
              onOpenProjects={() => navigateTab('projects')}
            />
          )}

          {activeTab === 'connect' && (
            <ConnectWorkspace
              key="connect"
              locale={locale}
              clockText={clockText}
              telemetry={telemetry}
              copyStatus={statusMessage}
              onCopyEmail={(email) => void copyText(email, email)}
            />
          )}
        </main>

        <RightSidebar
          locale={locale}
          telemetry={telemetry}
          copyStatus={statusMessage}
          showConnect={activeTab !== 'connect'}
          onJumpDomain={handleJumpDomain}
          onOpenStackTab={() => navigateTab('stack')}
          onCopyEmail={(email) => void copyText(email, email)}
        />
      </div>

      <footer className="site-footer">
        <div className="footer-inner">
          <span>&copy; 2026 Nguyễn Hoàng Dinh (@nhdinhdev03) · Vietnam (UTC+7)</span>
          <span>
            {t.footerRightPrefix}{' '}
            <code style={{ fontFamily: 'var(--font-mono)', color: 'var(--cyan)' }}>Ctrl+K</code>{' '}
            {t.footerRightSuffix}
          </span>
        </div>
      </footer>

      <ProjectModal
        project={inspectedProject}
        locale={locale}
        telemetry={telemetry}
        reducedMotion={reducedMotion}
        onClose={() => setInspectProjectId(null)}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
        onCopyUrl={(url) => void copyText(url)}
      />

      <CommandPaletteModal
        open={cmdOpen}
        locale={locale}
        reducedMotion={reducedMotion}
        commands={commands}
        onClose={() => setCmdOpen(false)}
      />

      <div id="toast" className={`toast${toastVisible ? ' is-visible' : ''}`} role="status" aria-live="polite">
        {statusMessage}
      </div>

      <button
        id="back-to-top"
        className={`back-to-top${showBackToTop ? ' is-visible' : ''}`}
        type="button"
        aria-label="Scroll back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        {t.backToTop}
      </button>
    </>
  );
}
export default App;
