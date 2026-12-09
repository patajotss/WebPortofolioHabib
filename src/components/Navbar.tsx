'use client';

import { Glass } from 'glisse';
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';

import { usePathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import type { PortfolioSection } from '@/lib/site-routes';

import { LanguageSwitcher } from './LanguageSwitcher';
import { SiteIcon } from './SiteIcon';
import { ThemeToggle } from './ThemeToggle';

const dockSections: PortfolioSection[] = [
  'introduction',
  'experience',
  'skills',
  'projects',
  'contact',
];
const mobileLayout = '(max-width: 859px)';

function subscribeToLayout(onChange: () => void) {
  const query = window.matchMedia(mobileLayout);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

const isCompact = () => window.matchMedia(mobileLayout).matches;
const desktopLayout = () => false;

interface NavbarProps {
  items: { id: PortfolioSection; label: string; dockLabel?: string }[];
  projects: { id: string; title: string }[];
  locale: Locale;
  quickLinks: ReactNode;
  languageNames: Record<Locale, string>;
  labels: {
    brand: string;
    navigation: string;
    mobileNavigation: string;
    overview: string;
    projects: string;
    search: string;
    emptySearch: string;
    toggle: string;
    language: string;
    theme: string;
  };
}

export function Navbar({
  items,
  projects,
  locale,
  quickLinks,
  languageNames,
  labels,
}: NavbarProps) {
  const onPortfolio = usePathname() === '/';
  const compact = useSyncExternalStore(
    subscribeToLayout,
    isCompact,
    desktopLayout,
  );
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState<PortfolioSection>('introduction');
  const search = useRef<HTMLInputElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const normalized = query.trim().toLocaleLowerCase(locale);
  const matchingSections = items.filter(({ label }) =>
    label.toLocaleLowerCase(locale).includes(normalized),
  );
  const matchingProjects = projects.filter(({ title }) =>
    title.toLocaleLowerCase(locale).includes(normalized),
  );

  useEffect(() => {
    if (!onPortfolio) return;
    const sections = items.flatMap(({ id }) => {
      const element = document.getElementById(id);
      return element ? [{ id, element }] : [];
    });
    let frame = 0;
    function updateActive() {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const visible = sections.findLast(
          ({ element }) => element.getBoundingClientRect().top <= 140,
        );
        setActive(visible?.id ?? 'introduction');
      });
    }
    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [items, onPortfolio]);

  useEffect(() => {
    if (drawerOpen) search.current?.focus({ preventScroll: true });
  }, [drawerOpen]);

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false);
        toggle.current?.focus();
        return;
      }
      const element = event.target;
      if (
        event.key !== '/' ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        (element instanceof HTMLElement &&
          element.closest('input, textarea, select, [contenteditable]'))
      )
        return;
      event.preventDefault();
      if (window.matchMedia(mobileLayout).matches) setDrawerOpen(true);
      else if (collapsed) {
        setCollapsed(false);
        window.requestAnimationFrame(() => search.current?.focus());
      } else search.current?.focus();
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [collapsed, drawerOpen]);

  function sectionHref(id: PortfolioSection) {
    return `${onPortfolio ? '' : `/${locale}`}#${id}`;
  }

  return (
    <div
      className="site-chrome"
      data-collapsed={collapsed}
      data-drawer-open={drawerOpen}
    >
      <header className="utility-bar">
        <Glass className="utility-glass">
          {quickLinks}
          <LanguageSwitcher
            current={locale}
            label={labels.language}
            names={languageNames}
          />
          <ThemeToggle label={labels.theme} />
        </Glass>
      </header>
      <button
        ref={toggle}
        type="button"
        className="sidebar-toggle"
        aria-label={labels.toggle}
        aria-controls="portfolio-sidebar"
        aria-expanded={compact ? drawerOpen : !collapsed}
        onClick={() => {
          if (compact) setDrawerOpen((open) => !open);
          else setCollapsed((closed) => !closed);
        }}
      >
        <SiteIcon name="panel" />
      </button>
      <button
        type="button"
        className="sidebar-scrim"
        aria-label={labels.toggle}
        tabIndex={-1}
        onClick={() => {
          setDrawerOpen(false);
          toggle.current?.focus();
        }}
      />
      <Glass variant="regular" className="sidebar-glass" id="portfolio-sidebar">
        <div className="sidebar-head">
          <a
            className="site-name"
            href={sectionHref('introduction')}
            onClick={() => setDrawerOpen(false)}
          >
            {labels.brand}
          </a>
          <label className="sidebar-search">
            <SiteIcon name="search" />
            <input
              ref={search}
              type="search"
              aria-label={labels.search}
              aria-keyshortcuts="/"
              placeholder={labels.search}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <kbd aria-hidden="true">/</kbd>
          </label>
        </div>
        <nav
          aria-label={labels.navigation}
          className="sidebar-scroll"
          onClick={(event) => {
            if (event.target instanceof Element && event.target.closest('a'))
              setDrawerOpen(false);
          }}
        >
          {matchingSections.length > 0 && (
            <div className="sidebar-group">
              <p>{labels.overview}</p>
              <ul>
                {matchingSections.map(({ id, label }) => (
                  <li key={id}>
                    <a
                      href={sectionHref(id)}
                      aria-current={
                        onPortfolio && active === id ? 'location' : undefined
                      }
                    >
                      <SiteIcon name={id} />
                      <span>{label}</span>
                      {id === 'projects' && <small>{projects.length}</small>}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {matchingProjects.length > 0 && (
            <div className="sidebar-group">
              <p>{labels.projects}</p>
              <ul>
                {matchingProjects.map(({ id, title }) => (
                  <li key={id}>
                    <a href={`/${locale}#project-${id}`} title={title}>
                      <SiteIcon name="code" />
                      <span>{title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {matchingSections.length === 0 && matchingProjects.length === 0 && (
            <p className="sidebar-empty" role="status">
              {labels.emptySearch}
            </p>
          )}
        </nav>
      </Glass>
      <Glass className="dock-glass">
        <nav aria-label={labels.mobileNavigation}>
          <ul className="dock-links">
            {dockSections.map((id) => {
              const item = items.find((entry) => entry.id === id);
              if (!item) return null;
              const current =
                id === active || (id === 'introduction' && active === 'about');
              return (
                <li key={id}>
                  <a
                    href={sectionHref(id)}
                    aria-current={
                      onPortfolio && current ? 'location' : undefined
                    }
                    onClick={() => setDrawerOpen(false)}
                  >
                    <SiteIcon name={id} />
                    <span>{item.dockLabel ?? item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </Glass>
    </div>
  );
}
