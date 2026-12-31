import { GITHUB_PROFILE_URL, TRACK_STAGES, UI_COPY } from '../data/portfolioData';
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
                    <span className="timeline-item-title">{stage.title[locale]}</span>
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

        <a
          className="sidebar-sync-bar"
          href={`${GITHUB_PROFILE_URL}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{t.repositories} ↗</span>
          {telemetry.publicReposCount !== null && <span className="tabular">{telemetry.publicReposCount} repos</span>}
        </a>
      </div>
    </aside>
  );
}
