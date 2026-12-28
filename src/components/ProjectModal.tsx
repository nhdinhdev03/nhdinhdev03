import { Fragment, useEffect, useRef, useState } from 'react';
import { UI_COPY } from '../data/portfolioData';
import type { GitHubRepoTelemetry, Locale, ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  locale: Locale;
  telemetry: GitHubRepoTelemetry;
  reducedMotion: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onCopyUrl: (url: string) => void;
}

export function ProjectModal({
  project,
  locale,
  telemetry,
  reducedMotion,
  onClose,
  onPrev,
  onNext,
  onCopyUrl,
}: ProjectModalProps) {
  const t = UI_COPY[locale];
  const [renderedProject, setRenderedProject] = useState<ProjectItem | null>(project);
  const [isOpen, setIsOpen] = useState<boolean>(Boolean(project));
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (project) {
      if (!renderedProject) {
        returnFocusRef.current = document.activeElement as HTMLElement | null;
      }
      setRenderedProject(project);
      const raf = window.requestAnimationFrame(() => {
        setIsOpen(true);
        closeBtnRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(raf);
    }

    setIsOpen(false);
    const delay = reducedMotion ? 0 : 210;
    const timer = window.setTimeout(() => {
      setRenderedProject(null);
      returnFocusRef.current?.focus?.();
      returnFocusRef.current = null;
    }, delay);
    return () => window.clearTimeout(timer);
  }, [project, reducedMotion]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        onNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onPrev();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [project, onNext, onPrev, onClose]);

  const active = project ?? renderedProject;
  const hidden = !active;
  const stars = active ? telemetry.starsByRepo[active.repoName] : undefined;
  const updated = active ? telemetry.updatedByRepo[active.repoName] : undefined;

  return (
    <div
      id="project-modal"
      className={`modal-backdrop${isOpen ? ' is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      hidden={hidden}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {active && (
        <div className="modal-panel">
          <div className="modal-head">
            <div>
              <span id="modal-category" className="timeline-item-eyebrow" style={{ color: 'var(--cyan)' }}>
                {active.modalCategory[locale]}
              </span>
              <h2 id="modal-title" className="modal-title">
                {active.title}
              </h2>
            </div>
            <button
              id="modal-close"
              ref={closeBtnRef}
              className="icon-btn"
              type="button"
              aria-label="Close project details"
              onClick={onClose}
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
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>

          <p id="modal-desc" className="project-desc" style={{ marginBottom: '14px' }}>
            {active.modalDesc[locale]}
          </p>

          {(typeof stars === 'number' || updated) && (
            <div className="modal-meta-bar">
              {typeof stars === 'number' && <span className="repo-stat-pill">★ {stars} Stars</span>}
              {updated && <span className="chip">Updated {updated}</span>}
              <span className="chip">{active.repoName}</span>
            </div>
          )}

          <div id="modal-flow" className="modal-flow" aria-label="Architecture flow">
            {active.flow[locale].map((step, idx) => (
              <Fragment key={step}>
                {idx > 0 && (
                  <span className="flow-arrow" aria-hidden="true">
                    →
                  </span>
                )}
                <span className="flow-step">{step}</span>
              </Fragment>
            ))}
          </div>

          <ul id="modal-highlights" className="detail-bullets" style={{ marginBottom: '14px' }}>
            {active.highlights[locale].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div id="modal-tags" className="chip-row">
            {active.tags.map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
          </div>

          <div id="modal-actions" className="modal-actions">
            <div className="modal-action-links">
              <a className="cta-pill" href={active.repoUrl} target="_blank" rel="noopener noreferrer">
                {t.viewOnGithub}
              </a>
              {active.demoUrl && (
                <a className="btn-surface" href={active.demoUrl} target="_blank" rel="noopener noreferrer">
                  {t.openLiveDemo}
                </a>
              )}
              <button className="btn-surface" type="button" onClick={() => onCopyUrl(active.repoUrl)}>
                {t.copyRepoUrl}
              </button>
            </div>

            <div className="modal-nav-group">
              <button type="button" className="btn-surface" aria-label="Previous project" onClick={onPrev}>
                {t.prev}
              </button>
              <button type="button" className="btn-surface" aria-label="Next project" onClick={onNext}>
                {t.next}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
