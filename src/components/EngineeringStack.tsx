import { STACK_DOMAINS, UI_COPY } from '../data/portfolioData';
import type { Locale, StackDomain } from '../types/portfolio';

interface EngineeringStackProps {
  locale: Locale;
  activeQuery: string;
  highlightedDomain: StackDomain['id'] | null;
  onToggleTechFilter: (techKey: string) => void;
}

export function EngineeringStack({
  locale,
  activeQuery,
  highlightedDomain,
  onToggleTechFilter,
}: EngineeringStackProps) {
  const t = UI_COPY[locale];
  const normalizedQuery = activeQuery.trim().toLowerCase();

  return (
    <section id="stack" className="group-block" aria-labelledby="stack-heading">
      <div className="group-header">
        <h2 id="stack-heading" className="group-title">
          {t.engineeringStack}
        </h2>
        <span className="group-meta">{t.clickSkillHint}</span>
      </div>

      <div className="stack-matrix">
        {STACK_DOMAINS.map((domain) => (
          <div
            key={domain.id}
            className={`stack-tile${highlightedDomain === domain.id ? ' is-highlighted' : ''}`}
            data-stack-domain={domain.id}
          >
            <div className="stack-tile-head">
              <h3>{domain.title[locale]}</h3>
              <span className="stack-tile-code">{domain.code}</span>
            </div>

            <div className="chip-row">
              {domain.chips.map((chip) => {
                if (!chip.filterKey) {
                  return (
                    <span key={chip.label} className="chip">
                      {chip.label}
                    </span>
                  );
                }

                const isPressed = normalizedQuery === chip.filterKey;
                return (
                  <button
                    key={chip.label}
                    className="chip chip-btn"
                    type="button"
                    data-tech-filter={chip.filterKey}
                    aria-pressed={isPressed}
                    onClick={() => onToggleTechFilter(chip.filterKey!)}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
