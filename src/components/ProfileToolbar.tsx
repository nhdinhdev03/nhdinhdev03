import { UI_COPY } from '../data/portfolioData';
import type { Locale, ProjectCategory } from '../types/portfolio';

interface ProfileToolbarProps {
  locale: Locale;
  activeCategory: ProjectCategory;
  counts: Record<ProjectCategory, number>;
  showAllDetails: boolean;
  liveDemoOnly: boolean;
  onSelectCategory: (cat: ProjectCategory) => void;
  onToggleDetailsAll: () => void;
  onToggleLiveDemoOnly: () => void;
}

export function ProfileToolbar({
  locale,
  activeCategory,
  counts,
  showAllDetails,
  liveDemoOnly,
  onSelectCategory,
  onToggleDetailsAll,
  onToggleLiveDemoOnly,
}: ProfileToolbarProps) {
  const t = UI_COPY[locale];
  const labels = { all: t.filterAll, backend: t.filterBackend, frontend: t.filterFrontend };

  return (
    <div className="project-filters">
      <div className="segmented-group" role="group" aria-label={t.categories}>
        {(['all', 'backend', 'frontend'] as const).map((category) => (
          <button
            key={category}
            className="seg-btn"
            type="button"
            data-filter={category}
            aria-pressed={activeCategory === category}
            onClick={() => onSelectCategory(category)}
          >
            {labels[category]} <span className="tabular">{counts[category]}</span>
          </button>
        ))}
      </div>
      <div className="toolbar-controls">
        <button type="button" className="mini-toggle-btn" aria-pressed={liveDemoOnly} onClick={onToggleLiveDemoOnly}>
          {t.liveDemoOnly}
        </button>
        <button
          id="toggle-details-all"
          className="mini-toggle-btn"
          type="button"
          aria-pressed={showAllDetails}
          onClick={onToggleDetailsAll}
        >
          {t.toggleDetailsTitle}
        </button>
      </div>
    </div>
  );
}
