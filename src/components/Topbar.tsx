import { useCallback, useEffect, useRef, useState } from 'react';
import { CONTACT_EMAIL, NAV_ITEMS, UI_COPY } from '../data/portfolioData';
import type { Locale, NavSectionId } from '../types/portfolio';

interface TopbarProps {
  locale: Locale;
  onChangeLocale: (next: Locale) => void;
  activeNav: NavSectionId;
  onSelectNav: (id: NavSectionId) => void;
  isScrolled: boolean;
  scrollRatio: number;
  onOpenCmd: () => void;
}

export function Topbar({
  locale,
  onChangeLocale,
  activeNav,
  onSelectNav,
  isScrolled,
  scrollRatio,
  onOpenCmd,
}: TopbarProps) {
  const t = UI_COPY[locale];
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<NavSectionId | null>(null);
  const [indicatorStyle, setIndicatorStyle] = useState<{ width: number; x: number; opacity: number }>({
    width: 0,
    x: 0,
    opacity: 0,
  });

  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Record<NavSectionId, HTMLAnchorElement | null>>({
    top: null,
    projects: null,
    stack: null,
    'connect-sidebar': null,
  });
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLElement | null>(null);

  const measureIndicator = useCallback((targetId: NavSectionId) => {
    if (typeof window === 'undefined' || window.innerWidth < 1024) return;
    const navEl = navRef.current;
    const targetEl = linkRefs.current[targetId];
    if (!navEl || !targetEl) return;
    const navRect = navEl.getBoundingClientRect();
    const elRect = targetEl.getBoundingClientRect();
    if (!elRect.width) return;
    setIndicatorStyle({
      x: elRect.left - navRect.left + 13,
      width: Math.max(12, elRect.width - 26),
      opacity: 1,
    });
  }, []);

  useEffect(() => {
    const target = hoveredNav ?? activeNav;
    const frame = window.requestAnimationFrame(() => measureIndicator(target));
    return () => window.cancelAnimationFrame(frame);
  }, [activeNav, hoveredNav, locale, measureIndicator]);

  useEffect(() => {
    const onResize = () => measureIndicator(hoveredNav ?? activeNav);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeNav, hoveredNav, measureIndicator]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (drawerRef.current?.contains(target) || menuBtnRef.current?.contains(target)) return;
      setMobileOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('click', onClickOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClickOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <header id="site-topbar" className={`topbar${isScrolled ? ' is-scrolled' : ''}`}>
        <div className="topbar-inner">
          <div className="topbar-left">
            <a className="brand" href="#top" aria-label="Nguyễn Hoàng Dinh home">
              <span className="brand-emblem" aria-hidden="true">
                ND
              </span>
              <span className="brand-text">
                <span className="brand-name">NHĐ · DEV</span>
                <span className="brand-sub">@nhdinhdev03</span>
              </span>
            </a>

            <nav
              id="top-nav"
              ref={navRef}
              className="top-nav"
              aria-label="Primary navigation"
              onMouseLeave={() => setHoveredNav(null)}
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  ref={(el) => {
                    linkRefs.current[item.id] = el;
                  }}
                  className={`top-nav-link${activeNav === item.id ? ' is-active' : ''}`}
                  href={`#${item.id}`}
                  onMouseEnter={() => setHoveredNav(item.id)}
                  onClick={() => onSelectNav(item.id)}
                >
                  {item.label[locale]}
                </a>
              ))}
              <span
                id="nav-indicator"
                className="nav-indicator"
                aria-hidden="true"
                style={{
                  width: `${indicatorStyle.width}px`,
                  transform: `translateX(${indicatorStyle.x}px)`,
                  opacity: indicatorStyle.opacity,
                }}
              />
            </nav>
          </div>

          <div className="topbar-right">
            <button
              type="button"
              className="icon-btn lang-cycle-btn"
              aria-label={locale === 'en' ? 'Switch language to Vietnamese' : 'Chuyển ngôn ngữ sang Tiếng Anh'}
              onClick={() => onChangeLocale(locale === 'en' ? 'vi' : 'en')}
            >
              {locale.toUpperCase()}
            </button>

            <div className="lang-toggle" role="group" aria-label="Language switcher">
              <button
                type="button"
                className="lang-btn"
                aria-pressed={locale === 'en'}
                onClick={() => onChangeLocale('en')}
              >
                EN
              </button>
              <button
                type="button"
                className="lang-btn"
                aria-pressed={locale === 'vi'}
                onClick={() => onChangeLocale('vi')}
              >
                VI
              </button>
            </div>

            <button
              id="cmd-open"
              className="icon-btn"
              type="button"
              aria-label={t.searchTitle}
              title={t.searchTitle}
              onClick={onOpenCmd}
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
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </button>

            <button
              id="mobile-menu-btn"
              ref={menuBtnRef}
              className="icon-btn mobile-menu-btn"
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              aria-pressed={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={(e) => {
                e.stopPropagation();
                setMobileOpen((prev) => !prev);
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            </button>

            <a className="cta-pill" href={`mailto:${CONTACT_EMAIL}`}>
              <span>{t.contact}</span>
            </a>
          </div>
        </div>
        <div
          id="scroll-progress"
          className="scroll-progress"
          aria-hidden="true"
          style={{ transform: `scaleX(${scrollRatio.toFixed(4)})` }}
        />
      </header>

      <nav
        id="mobile-nav-drawer"
        ref={drawerRef}
        className={`mobile-nav-drawer${mobileOpen ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            className={`mobile-nav-link${activeNav === item.id ? ' is-active' : ''}`}
            href={`#${item.id}`}
            onClick={() => {
              onSelectNav(item.id);
              setMobileOpen(false);
            }}
          >
            {item.label[locale]}
          </a>
        ))}
      </nav>
    </>
  );
}
