import { TRACK_STAGES, UI_COPY } from '../data/portfolioData';
import type { GitHubRepoTelemetry, Locale, ProjectCategory } from '../types/portfolio';

interface DeveloperTrackSidebarProps {
  locale: Locale;
  activeCategory: ProjectCategory;
  clockText: string;
  telemetry: GitHubRepoTelemetry;
  onSelectTrack: (category: ProjectCategory) => void;
  onJumpContact: () => void;
}

export function DeveloperTrackSidebar({
  locale,
  activeCategory,
  clockText,
  telemetry,
  onSelectTrack,
  onJumpContact,
}: DeveloperTrackSidebarProps) {
  const t = UI_COPY[locale];

  return (
    <aside className="sidebar-left" aria-label="Engineering timeline">
      <div className="timeline-box">
        <div className="timeline-header">
          <span className="timeline-kicker">{t.trackKicker}</span>
          <button
            id="open-status-btn"
            className="live-badge"
            type="button"
            aria-label={t.openBadgeAria}
            onClick={onJumpContact}
          >
            <span className="live-dot" aria-hidden="true" />
            <span>{t.openBadge}</span>
          </button>
        </div>

        <ol className="timeline-list">
          {TRACK_STAGES.map((stage) => {
            const isCurrent = activeCategory === stage.filter;
            const titleText =
              stage.filter === 'all'
                ? locale === 'vi'
                  ? `${telemetry.publicReposCount} Repository công khai`
                  : `${telemetry.publicReposCount} Public Repositories`
                : stage.title[locale];

            return (
              <li
                key={stage.filter}
                className={`timeline-item${isCurrent ? ' is-current' : ''}`}
                data-track-item={stage.filter}
              >
                <button
                  className="timeline-btn"
                  type="button"
                  data-track-filter={stage.filter}
                  aria-pressed={isCurrent}
                  onClick={() => onSelectTrack(stage.filter)}
                >
                  <span>
                    <span className="timeline-item-eyebrow">{stage.eyebrow[locale]}</span>
                    <span className="timeline-item-title">{titleText}</span>
                    <span id={stage.isLiveClock ? 'local-time' : undefined} className="timeline-item-sub">
                      {stage.isLiveClock ? clockText : stage.sub[locale]}
                    </span>
                  </span>
                  <span className="timeline-arrow" aria-hidden="true">
                    &rsaquo;
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="sidebar-sync-bar" title="Source architecture & GitHub API telemetry">
          <span className="sidebar-sync-status">
            <span className="sidebar-sync-dot" aria-hidden="true" />
            <span>{telemetry.source === 'live' ? t.syncLive : t.syncStatic}</span>
          </span>
          <span className="tabular">{telemetry.publicReposCount} repos</span>
        </div>
      </div>
    </aside>
  );
}
