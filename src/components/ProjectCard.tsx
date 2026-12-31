import { useRef } from 'react';
import { UI_COPY } from '../data/portfolioData';
import type { Locale, ProjectItem } from '../types/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  locale: Locale;
  detailsOpen: boolean;
  reducedMotion: boolean;
  starsCount?: number;
  updatedLabel?: string;
  onInspect: (id: ProjectItem['id']) => void;
  onSelectTechTag: (tag: string) => void;
}

export function ProjectCard({
  project,
  locale,
  detailsOpen,
  reducedMotion,
  starsCount,
  updatedLabel,
  onInspect,
  onSelectTechTag,
}: ProjectCardProps) {
  const t = UI_COPY[locale];
  const cardRef = useRef<HTMLElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <article
      ref={cardRef}
      className="match-card is-entering"
      data-category={project.category}
      data-project={project.id}
      onPointerMove={handlePointerMove}
    >
      <div className="match-card-main">
        <div className="match-left">
          <button
            className="play-btn"
            type="button"
            data-inspect={project.id}
            aria-label={`${t.inspectDetails} — ${project.title}`}
            title={t.inspectDetails}
            onClick={() => onInspect(project.id)}
          >
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
              <path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5" />
            </svg>
          </button>
        </div>

        <div className="match-center">
          <div>
            <div className="project-title-row">
              <h3 className="project-title">
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                  {project.title}
                </a>
              </h3>
              {project.featured && <span className="gold-tag">{t.featuredTag}</span>}
              {project.demoUrl && <span className="live-demo-tag">Live</span>}
            </div>
            <p className="project-desc">{project.shortDesc[locale]}</p>
          </div>

          <div className="slash-pairing" aria-label={project.slashAria}>
            <span>{project.slashLeft}</span>
            <span className="slash-divider" aria-hidden="true" />
            <span>{project.slashRight}</span>
          </div>
        </div>
      </div>

      <div inert={!detailsOpen} className={`match-details-drawer${detailsOpen ? ' is-open' : ''}`}>
        <div className="match-details-inner">
          <ul className="detail-bullets">
            {project.highlights[locale].map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
          <div className="card-chip-strip">
            {project.tags.map((tag) => (
              <button
                key={tag}
                type="button"
                className="chip chip-btn"
                onClick={() => onSelectTechTag(tag.toLowerCase().split(' ')[0])}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="match-footer">
        <span className="league-square" aria-hidden="true">
          {project.leagueCode}
        </span>
        <span className="footer-stage">
          {project.footerStage[locale]}
          {updatedLabel ? ` · ${updatedLabel}` : ''}
        </span>
        <span className="footer-right">
          {typeof starsCount === 'number' && starsCount > 0 && (
            <span className="repo-stat-pill" title="GitHub Stars">
              ★ {starsCount}
            </span>
          )}
          {project.demoUrl ? (
            <a className="footer-repo-link" href={project.demoUrl} target="_blank" rel="noopener noreferrer">
              {t.liveSite}
            </a>
          ) : (
            project.footerRightBadge && <span>{project.footerRightBadge}</span>
          )}
          <a className="footer-repo-link" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </span>
      </div>

      <div className="mobile-card-cta">
        <button className="btn-surface" type="button" data-inspect={project.id} onClick={() => onInspect(project.id)}>
          {t.inspectDetails}
        </button>
        <a
          className="btn-surface"
          href={project.demoUrl ?? project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {project.demoUrl ? t.liveSite : 'GitHub ↗'}
        </a>
      </div>
    </article>
  );
}
