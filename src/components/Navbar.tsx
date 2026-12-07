'use client';

import { Link, usePathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { siteRoutes, type SitePage } from '@/lib/site-routes';

import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';

const icons: Record<SitePage, string> = {
  home: 'M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z',
  projects: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  about:
    'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2',
  resume: 'M5 3h9l5 5v13H5zM14 3v5h5M9 12h6m-6 4h6',
  contact: 'M3 5h18v14H3zM3 6l9 7 9-7',
};

interface NavbarProps {
  items: { page: SitePage; label: string }[];
  locale: Locale;
  nickname: string;
  languageNames: Record<Locale, string>;
  labels: {
    home: string;
    navigation: string;
    language: string;
    theme: string;
    resume: string;
    cv: string;
  };
}

export function Navbar({
  items,
  locale,
  nickname,
  languageNames,
  labels,
}: NavbarProps) {
  const pathname = usePathname();

  return (
    <>
      <header className="site-header">
        <Link
          href="/"
          className="site-name"
          aria-label={`${nickname} · ${labels.home}`}
        >
          <span className="site-monogram" aria-hidden="true">
            {nickname[0]}
          </span>
          {nickname}
        </Link>
        <div className="header-controls">
          <LanguageSwitcher
            current={locale}
            label={labels.language}
            names={languageNames}
          />
          <ThemeToggle label={labels.theme} />
          <Link
            href="/resume"
            className="control cv-shortcut"
            aria-label={labels.resume}
          >
            {labels.cv}
          </Link>
        </div>
      </header>
      <nav aria-label={labels.navigation} className="site-nav">
        <ul className="nav-links">
          {items.map(({ page, label }) => {
            const href = siteRoutes[page];
            return (
              <li key={page}>
                <Link
                  href={href}
                  aria-current={href === pathname ? 'page' : undefined}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d={icons[page]} />
                  </svg>
                  <span>{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
