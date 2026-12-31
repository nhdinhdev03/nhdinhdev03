import { CONNECT_ITEMS, CONTACT_EMAIL, GITHUB_PROFILE_URL, UI_COPY } from '../data/portfolioData';
import type { GitHubRepoTelemetry, Locale } from '../types/portfolio';

interface ConnectWorkspaceProps {
  locale: Locale;
  clockText: string;
  telemetry: GitHubRepoTelemetry;
  copyStatus: string;
  onCopyEmail: (email: string) => void;
}

export function ConnectWorkspace({
  locale,
  clockText,
  telemetry,
  copyStatus,
  onCopyEmail,
}: ConnectWorkspaceProps) {
  const t = UI_COPY[locale];

  return (
    <div className="view-stage">
      <section className="toolbar" aria-label={t.connectViewTitle}>
        <div className="toolbar-row">
          <div>
            <p className="hero-eyebrow">{t.connectViewEyebrow}</p>
            <h1 className="hero-title">{t.connectViewTitle}</h1>
          </div>

          <div className="toolbar-controls">
            <a className="cta-pill" href={`mailto:${CONTACT_EMAIL}`}>
              <span>{t.sendEmail} ↗</span>
            </a>
            <button type="button" className="btn-surface" onClick={() => window.print()}>
              <span>{t.printCv}</span>
            </button>
          </div>
        </div>
      </section>

      <section className="profile-strip" aria-label="Availability and direct contact">
        <p className="profile-bio">{t.connectBio}</p>

        <div className="profile-kpi-row">
          <div className="profile-kpi">
            <span className="profile-kpi-label">{t.availabilityLabel}</span>
            <span className="profile-kpi-val">{t.availabilityVal}</span>
          </div>
          <div className="profile-kpi">
            <span className="profile-kpi-label">{t.timezoneLabel}</span>
            <span className="profile-kpi-val">{clockText}</span>
          </div>
          <div className="profile-kpi">
            <span className="profile-kpi-label">{t.focusLabel}</span>
            <span className="profile-kpi-val">{t.focusVal}</span>
          </div>
        </div>

        <div className="profile-quick-actions">
          <button
            type="button"
            className="btn-surface"
            onClick={() => onCopyEmail(CONTACT_EMAIL)}
          >
            <span>{CONTACT_EMAIL}</span>
          </button>
          <a
            className="btn-surface"
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{t.githubProfile} ↗</span>
          </a>
        </div>

        {copyStatus && (
          <p className="copy-status" style={{ marginTop: 0 }} role="status" aria-live="polite">
            {copyStatus}
          </p>
        )}
      </section>

      <section className="group-block" aria-labelledby="channels-heading">
        <div className="group-header">
          <h2 id="channels-heading" className="group-title">
            {t.quickChannelsHeading}
          </h2>
          <span className="group-meta tabular">@nhdinhdev03</span>
        </div>

        <div className="connect-grid">
          {CONNECT_ITEMS.map((item) => {
            const handleText =
              item.id === 'github' && telemetry.publicReposCount !== null
                ? locale === 'vi'
                  ? `@nhdinhdev03 · ${telemetry.publicReposCount} repo công khai`
                  : `@nhdinhdev03 · ${telemetry.publicReposCount} public repos`
                : item.handle[locale];

            if (item.copyEmail) {
              return (
                <button
                  key={item.id}
                  type="button"
                  className="connect-card"
                  onClick={() => onCopyEmail(item.copyEmail!)}
                >
                  <span className="connect-thumb" aria-hidden="true">
                    {item.thumb}
                  </span>
                  <span className="connect-card-meta">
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
                className="connect-card"
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="connect-thumb" aria-hidden="true">
                  {item.thumb}
                </span>
                <span className="connect-card-meta">
                  <span className="connect-label">{item.label[locale]}</span>
                  <span className="connect-handle">{handleText}</span>
                </span>
                <span className="rank-tag">{item.actionTag[locale]}</span>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
