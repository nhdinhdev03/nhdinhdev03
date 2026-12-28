import { useEffect, useMemo, useRef, useState } from 'react';
import { UI_COPY } from '../data/portfolioData';
import type { Locale } from '../types/portfolio';

export interface CommandEntry {
  id: string;
  label: string;
  meta: string;
  run: () => void;
}

interface CommandPaletteModalProps {
  open: boolean;
  locale: Locale;
  reducedMotion: boolean;
  commands: CommandEntry[];
  onClose: () => void;
}

export function CommandPaletteModal({
  open,
  locale,
  reducedMotion,
  commands,
  onClose,
}: CommandPaletteModalProps) {
  const t = UI_COPY[locale];
  const [mounted, setMounted] = useState(open);
  const [isVisible, setIsVisible] = useState(open);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (open) {
      returnFocusRef.current = document.activeElement as HTMLElement | null;
      setQuery('');
      setSelectedIndex(0);
      setMounted(true);
      const raf = window.requestAnimationFrame(() => {
        setIsVisible(true);
        inputRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(raf);
    }

    setIsVisible(false);
    const delay = reducedMotion ? 0 : 210;
    const timer = window.setTimeout(() => {
      setMounted(false);
      returnFocusRef.current?.focus?.();
      returnFocusRef.current = null;
    }, delay);
    return () => window.clearTimeout(timer);
  }, [open, reducedMotion]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.meta.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    if (selectedIndex >= filtered.length) {
      setSelectedIndex(0);
    }
  }, [filtered.length, selectedIndex]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown' && filtered.length) {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === 'ArrowUp' && filtered.length) {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault();
      const target = filtered[selectedIndex];
      onClose();
      target.run();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };

  return (
    <div
      id="cmd-modal"
      className={`modal-backdrop${isVisible ? ' is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation menu"
      hidden={!mounted}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {mounted && (
        <div className="modal-panel cmd-panel">
          <div className="cmd-head">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ color: 'var(--cyan)', flexShrink: 0 }}
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              id="cmd-input"
              ref={inputRef}
              className="cmd-input"
              type="text"
              placeholder={t.cmdPlaceholder}
              autoComplete="off"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedIndex(0);
              }}
              onKeyDown={handleKeyDown}
            />
            <button
              id="cmd-close"
              className="icon-btn"
              type="button"
              aria-label="Close quick menu"
              style={{ width: '36px', height: '36px' }}
              onClick={onClose}
            >
              <svg
                width="16"
                height="16"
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

          <div id="cmd-results" className="cmd-results" role="listbox" aria-label="Quick actions">
            {!filtered.length ? (
              <div className="cmd-empty">{t.cmdEmpty}</div>
            ) : (
              filtered.map((cmd, idx) => (
                <button
                  key={cmd.id}
                  type="button"
                  className="cmd-item"
                  role="option"
                  aria-selected={idx === selectedIndex}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => {
                    onClose();
                    cmd.run();
                  }}
                >
                  <span>{cmd.label}</span>
                  <span className="cmd-meta">{cmd.meta}</span>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
