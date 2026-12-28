import { CONTACT_EMAIL, GITHUB_PROFILE_URL, UI_COPY } from '../data/portfolioData';
import type { Locale } from '../types/portfolio';

interface ProfileOverviewProps {
  locale: Locale;
  copyStatus: string;
  onCopyEmail: () => void;
}

export function ProfileOverview({ locale, copyStatus, onCopyEmail }: ProfileOverviewProps) {
  const t = UI_COPY[locale];

  return (
    <section className="profile-strip" aria-label="About Nguyễn Hoàng Dinh">
      <p className="profile-bio">
        {t.bioHtmlLead}
        <strong>Java &amp; Spring Boot 3</strong>
        {t.bioHtmlMid}
        <strong>React, Angular &amp; TypeScript</strong>
        {t.bioHtmlTail}
      </p>

      <div className="profile-kpi-row">
        <div className="profile-kpi">
          <span className="profile-kpi-label">{t.kpiRoleLabel}</span>
          <span className="profile-kpi-val">{t.kpiRoleVal}</span>
        </div>
        <div className="profile-kpi">
          <span className="profile-kpi-label">{t.kpiStackLabel}</span>
          <span className="profile-kpi-val">{t.kpiStackVal}</span>
        </div>
        <div className="profile-kpi">
          <span className="profile-kpi-label">{t.kpiLocationLabel}</span>
          <span className="profile-kpi-val">{t.kpiLocationVal}</span>
        </div>
      </div>

      <div className="profile-quick-actions">
        <button id="hero-copy-email" className="btn-surface" type="button" onClick={onCopyEmail}>
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
          </svg>
          <span>{CONTACT_EMAIL}</span>
        </button>

        <a className="btn-surface" href={GITHUB_PROFILE_URL} target="_blank" rel="noopener noreferrer">
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
            <path d="M9 18c-4.51 2-5-2-7-2" />
          </svg>
          <span>{t.githubProfile}</span>
        </a>

        <button id="print-cv-btn" className="btn-surface" type="button" onClick={() => window.print()}>
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
            <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
            <rect width="12" height="8" x="6" y="14" rx="1" />
          </svg>
          <span>{t.printCv}</span>
        </button>
      </div>

      <p id="hero-feedback" className="copy-status" style={{ marginTop: 0 }} role="status" aria-live="polite">
        {copyStatus}
      </p>
    </section>
  );
}
