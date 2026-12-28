import { useEffect, useRef, useState } from 'react';
import { UI_COPY } from '../data/portfolioData';
import type { Locale, ProjectCategory } from '../types/portfolio';

interface ProfileToolbarProps {
  locale: Locale;
  eyebrow?: string;
  title?: string;
  activeCategory: ProjectCategory;
  visibleCount: number;
  counts: { all: number; backend: number; frontend: number };
  showAllDetails: boolean;
  liveDemoOnly: boolean;
  onSelectCategory: (cat: ProjectCategory) => void;
  onToggleDetailsAll: () => void;
  onToggleLiveDemoOnly: () => void;
}

export function ProfileToolbar({
  locale,
  eyebrow,
  title,
  activeCategory,
  visibleCount,
  counts,
  showAllDetails,
  liveDemoOnly,
  onSelectCategory,
  onToggleDetailsAll,
  onToggleLiveDemoOnly,
}: ProfileToolbarProps) {
  const t = UI_COPY[locale];
  const [panelOpen, setPanelOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!panelOpen) return;
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (panelRef.current?.contains(target) || toggleBtnRef.current?.contains(target)) return;
      setPanelOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPanelOpen(false);
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [panelOpen]);

  return (
    <section id="top" className="toolbar" aria-label="Profile header and controls">
      <div className="toolbar-row">
        <div>
          <p className="hero-eyebrow">{eyebrow ?? t.roleEyebrow}</p>
          <h1 className="hero-title">{title ?? 'Nguyễn Hoàng Dinh'}</h1>
        </div>

        <div className="toolbar-controls">
          <div className="segmented-group" role="group" aria-label="Quick category filter">
            <button
              className="seg-btn"
              type="button"
              data-filter="all"
              aria-pressed={activeCategory === 'all'}
              onClick={() => onSelectCategory('all')}
            >
              {t.filterAll}
            </button>
            <button
              className="seg-btn"
              type="button"
              data-filter="backend"
              aria-pressed={activeCategory === 'backend'}
              onClick={() => onSelectCategory('backend')}
            >
              {t.filterBackend}
            </button>
            <button
              className="seg-btn"
              type="button"
              data-filter="frontend"
              aria-pressed={activeCategory === 'frontend'}
              onClick={() => onSelectCategory('frontend')}
            >
              {t.filterFrontend}
            </button>
          </div>

          <button
            id="filter-dropdown-btn"
            ref={toggleBtnRef}
            className="filter-toggle-btn"
            type="button"
            aria-expanded={panelOpen}
            aria-controls="filter-panel"
            onClick={(e) => {
              e.stopPropagation();
              setPanelOpen((prev) => !prev);
            }}
          >
            <span id="filter-count" className="count-badge">
              {visibleCount}
            </span>
            <span>{t.categories}</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>

          <button
            id="toggle-details-all"
            className="icon-btn"
            type="button"
            aria-pressed={showAllDetails}
            aria-label={t.toggleDetailsTitle}
            title={t.toggleDetailsTitle}
            onClick={onToggleDetailsAll}
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </button>
        </div>
      </div>

      <div id="filter-panel-wrap" className={`filter-panel-wrap${panelOpen ? ' is-open' : ''}`} aria-hidden={!panelOpen}>
        <div className="filter-panel-inner">
          <div id="filter-panel" ref={panelRef} className="filter-panel">
            <div className="filter-grid" role="group" aria-label="Filter projects by track">
              <button
                className="league-tile"
                type="button"
                data-filter="all"
                aria-pressed={activeCategory === 'all'}
                onClick={() => onSelectCategory('all')}
              >
                <span>{t.allPublicTile}</span>
                <span className="league-tile-tag">{String(counts.all).padStart(2, '0')}</span>
              </button>
              <button
                className="league-tile"
                type="button"
                data-filter="backend"
                aria-pressed={activeCategory === 'backend'}
                onClick={() => onSelectCategory('backend')}
              >
                <span>{t.backendTile}</span>
                <span className="league-tile-tag">{String(counts.backend).padStart(2, '0')}</span>
              </button>
              <button
                className="league-tile"
                type="button"
                data-filter="frontend"
                aria-pressed={activeCategory === 'frontend'}
                onClick={() => onSelectCategory('frontend')}
              >
                <span>{t.frontendTile}</span>
                <span className="league-tile-tag">{String(counts.frontend).padStart(2, '0')}</span>
              </button>
            </div>

            <div className="filter-subrow">
              <span className="filter-sublabel">{t.viewModeLabel}</span>
              <div className="filter-subcontrols">
                <button
                  type="button"
                  className="mini-toggle-btn"
                  aria-pressed={liveDemoOnly}
                  onClick={onToggleLiveDemoOnly}
                >
                  <span>{t.liveDemoOnly}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
