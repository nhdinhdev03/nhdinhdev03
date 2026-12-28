import { UI_COPY } from '../data/portfolioData';
import type { Locale, StackDomain } from '../types/portfolio';
import { EngineeringStack } from './EngineeringStack';

interface StackWorkspaceProps {
  locale: Locale;
  activeQuery: string;
  highlightedDomain: StackDomain['id'] | null;
  onToggleTechFilter: (techKey: string) => void;
  onOpenProjects: () => void;
}

export function StackWorkspace({
  locale,
  activeQuery,
  highlightedDomain,
  onToggleTechFilter,
  onOpenProjects,
}: StackWorkspaceProps) {
  const t = UI_COPY[locale];

  return (
    <div className="view-stage">
      <section className="toolbar" aria-label={t.stackViewTitle}>
        <div className="toolbar-row">
          <div>
            <p className="hero-eyebrow">{t.stackViewEyebrow}</p>
            <h1 className="hero-title">{t.stackViewTitle}</h1>
          </div>

          <div className="toolbar-controls">
            <button type="button" className="btn-surface" onClick={onOpenProjects}>
              <span>{t.browseProjectsBtn}</span>
              <span aria-hidden="true">&rarr;</span>
            </button>
          </div>
        </div>
      </section>

      <EngineeringStack
        locale={locale}
        activeQuery={activeQuery}
        highlightedDomain={highlightedDomain}
        onToggleTechFilter={onToggleTechFilter}
      />

      <section className="group-block" aria-labelledby="pillars-heading">
        <div className="group-header">
          <h2 id="pillars-heading" className="group-title">
            {t.stackSummaryHeading}
          </h2>
          <span className="group-meta">Java · Spring Boot 3 · React · TypeScript</span>
        </div>

        <div className="pillar-grid">
          {t.stackPillars.map((pillar) => (
            <article key={pillar.code} className="stack-tile">
              <div className="stack-tile-head">
                <h3>{pillar.title}</h3>
                <span className="stack-tile-code">{pillar.code}</span>
              </div>
              <p className="project-desc">{pillar.desc}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
