import { CONNECT_ITEMS, STACK_RANKINGS, UI_COPY } from '../data/portfolioData';
import type { GitHubRepoTelemetry, Locale, StackDomain } from '../types/portfolio';

interface RightSidebarProps {
  locale: Locale;
  telemetry: GitHubRepoTelemetry;
  copyStatus: string;
  showConnect?: boolean;
  onJumpDomain: (domain: StackDomain['id']) => void;
  onOpenStackTab: () => void;
  onCopyEmail: (email: string) => void;
}

export function RightSidebar({
  locale,
  telemetry,
  copyStatus,
  showConnect = true,
  onJumpDomain,
  onOpenStackTab,
  onCopyEmail,
}: RightSidebarProps) {
  const t = UI_COPY[locale];

  return (
    <aside id="connect-sidebar" className="sidebar-right" aria-label="Core stack rankings and links">
      <div className="sidebar-card">
        <section className="sidebar-section" aria-labelledby="power-heading">
          <div className="rank-head">
            <h2 id="power-heading" className="rank-title">
              {t.powerRankings}
            </h2>
            <span className="rank-sub">v2026</span>
          </div>

          <ol className="rank-list">
            {STACK_RANKINGS.map((item) => (
              <li key={item.rank} className="rank-row">
                <button
                  className="rank-btn"
                  type="button"
                  data-stack-jump={item.domain}
                  onClick={() => onJumpDomain(item.domain)}
                >
                  <span className="rank-num">{item.rank}</span>
                  <span className="rank-name">{item.name}</span>
                  <span className="rank-tag">{item.tag[locale]}</span>
                </button>
              </li>
            ))}
          </ol>

          <button type="button" className="cyan-link" onClick={onOpenStackTab}>
            <span>{t.viewFullMatrix}</span>
            <span aria-hidden="true">&rsaquo;</span>
          </button>
        </section>

        {showConnect && (
          <section className="sidebar-section" aria-labelledby="connect-heading">
            <div className="rank-head">
              <h2 id="connect-heading" className="rank-title">
                {t.connectTitle}
              </h2>
              <span className="rank-sub">{t.connectSub}</span>
            </div>

            <div className="connect-list">
              {CONNECT_ITEMS.map((item) => {
                const handleText =
                  item.id === 'github'
                    ? locale === 'vi'
                      ? `@nhdinhdev03 · ${telemetry.publicReposCount} repo công khai`
                      : `@nhdinhdev03 · ${telemetry.publicReposCount} public repos`
                    : item.handle[locale];

                if (item.copyEmail) {
                  return (
                    <button
                      key={item.id}
                      id="copy-email"
                      className="connect-row"
                      type="button"
                      onClick={() => onCopyEmail(item.copyEmail!)}
                    >
                      <span className="connect-thumb" aria-hidden="true">
                        {item.thumb}
                      </span>
                      <span>
                        <span className="connect-label">{item.label[locale]}</span>
                        <span className="connect-handle">{handleText}</span>
                      </span>
                      <span className="rank-tag">{item.actionTag[locale]}</span>
                    </button>
                  );
                }

                return (
                  <a
                    key={item.id}
                    className="connect-row"
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="connect-thumb" aria-hidden="true">
                      {item.thumb}
                    </span>
                    <span>
                      <span className="connect-label">{item.label[locale]}</span>
                      <span className="connect-handle">{handleText}</span>
                    </span>
                    <span className="rank-tag">{item.actionTag[locale]}</span>
                  </a>
                );
              })}
            </div>

            <p id="copy-feedback" className="copy-status" role="status" aria-live="polite">
              {copyStatus}
            </p>
          </section>
        )}
      </div>
    </aside>
  );
}
