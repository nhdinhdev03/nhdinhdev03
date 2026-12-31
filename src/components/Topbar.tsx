import { useCallback, useEffect, useRef, useState } from 'react';
import { NAV_ITEMS, UI_COPY } from '../data/portfolioData';
import type { Locale, ViewTab } from '../types/portfolio';

interface TopbarProps {
  locale: Locale;
  onChangeLocale: (next: Locale) => void;
  activeTab: ViewTab;
  onSelectTab: (tab: ViewTab) => void;
  isScrolled: boolean;
  scrollRatio: number;
  onOpenCmd: () => void;
}

export function Topbar({
  locale,
  onChangeLocale,
  activeTab,
  onSelectTab,
  isScrolled,
  scrollRatio,
  onOpenCmd,
}: TopbarProps) {
  const t = UI_COPY[locale];
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredTab, setHoveredTab] = useState<ViewTab | null>(null);
  const [indicatorStyle, setIndicatorStyle] = useState<{ width: number; x: number; opacity: number }>({
    width: 0,
    x: 0,
    opacity: 0,
  });

  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Record<ViewTab, HTMLButtonElement | null>>({
    overview: null,
    projects: null,
    stack: null,
    connect: null,
  });
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLElement | null>(null);

  const measureIndicator = useCallback((targetTab: ViewTab) => {
    if (typeof window === 'undefined' || window.innerWidth < 1024) return;
    const navEl = navRef.current;
    const targetEl = linkRefs.current[targetTab];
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
    const target = hoveredTab ?? activeTab;
    const frame = window.requestAnimationFrame(() => measureIndicator(target));
    return () => window.cancelAnimationFrame(frame);
  }, [activeTab, hoveredTab, locale, measureIndicator]);

  useEffect(() => {
    const onResize = () => measureIndicator(hoveredTab ?? activeTab);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeTab, hoveredTab, measureIndicator]);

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

  const handleTabClick = (tab: ViewTab) => {
    onSelectTab(tab);
    setMobileOpen(false);
  };

  return (
    <>
      <header id="site-topbar" className={`topbar${isScrolled ? ' is-scrolled' : ''}`}>
        <div className="topbar-inner">
          <div className="topbar-left">
            <button
              type="button"
              className="brand"
              aria-label="Nguyễn Hoàng Dinh overview"
              onClick={() => handleTabClick('overview')}
            >
              <span className="brand-emblem" aria-hidden="true">
                NHD
              </span>
              <span className="brand-text">
                <span className="brand-name">NHD · DEV</span>
                <span className="brand-sub">@nhdinhdev03</span>
              </span>
            </button>

            <nav
              id="top-nav"
              ref={navRef}
              className="top-nav"
              aria-label="Primary navigation"
              onMouseLeave={() => setHoveredTab(null)}
            >
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  ref={(el) => {
                    linkRefs.current[item.id] = el;
                  }}
                  type="button"
                  data-nav-tab={item.id}
                  aria-current={activeTab === item.id ? 'page' : undefined}
                  className={`top-nav-link${activeTab === item.id ? ' is-active' : ''}`}
                  onMouseEnter={() => setHoveredTab(item.id)}
                  onClick={() => handleTabClick(item.id)}
                >
                  {item.label[locale]}
                </button>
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

            <button
              id="topbar-contact-btn"
              type="button"
              className="cta-pill"
              aria-pressed={activeTab === 'connect'}
              onClick={() => handleTabClick('connect')}
            >
              <span>{t.contact}</span>
            </button>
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
          <button
            key={item.id}
            type="button"
            className={`mobile-nav-link${activeTab === item.id ? ' is-active' : ''}`}
            aria-current={activeTab === item.id ? 'page' : undefined}
            onClick={() => handleTabClick(item.id)}
          >
            {item.label[locale]}
          </button>
        ))}
      </nav>
    </>
  );
}
