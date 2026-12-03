'use client';

import { useRef, type KeyboardEvent } from 'react';

import { Link, usePathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';

import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';

interface NavItem {
  href: string;
  label: string;
}

interface NavbarProps {
  items: NavItem[];
  locale: Locale;
  nickname: string;
  languageNames: Record<Locale, string>;
  labels: {
    home: string;
    navigation: string;
    menu: string;
    language: string;
    theme: string;
  };
}

function NavLinks({
  items,
  pathname,
  onSelect,
}: {
  items: NavItem[];
  pathname: string;
  onSelect?: () => void;
}) {
  return (
    <ul className="nav-links">
      {items.map(({ href, label }) => (
        <li key={href}>
          <Link
            href={href}
            aria-current={href === pathname ? 'page' : undefined}
            onClick={onSelect}
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Navbar({
  items,
  locale,
  nickname,
  languageNames,
  labels,
}: NavbarProps) {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const menuButton = useRef<HTMLElement>(null);

  function closeMenuAndFocus() {
    if (menu.current?.open) {
      menu.current.open = false;
      menuButton.current?.focus();
    }
  }

  function handleMenuKey(event: KeyboardEvent<HTMLDetailsElement>) {
    if (event.key === 'Escape' && menu.current?.open) {
      event.preventDefault();
      closeMenuAndFocus();
    }
  }

  return (
    <header className="site-header">
      <div className="frame header-inner">
        <Link
          href="/"
          className="site-name"
          aria-label={`${nickname} · ${labels.home}`}
        >
          {nickname}
          <span aria-hidden="true">.</span>
        </Link>
        <nav aria-label={labels.navigation} className="desktop-nav">
          <NavLinks items={items} pathname={pathname} />
        </nav>
        <div className="header-controls">
          <LanguageSwitcher
            current={locale}
            label={labels.language}
            names={languageNames}
          />
          <ThemeToggle key={locale} label={labels.theme} />
          <details
            className="mobile-menu"
            key={pathname}
            ref={menu}
            onKeyDown={handleMenuKey}
          >
            <summary className="control" ref={menuButton}>
              {labels.menu}
            </summary>
            <nav aria-label={labels.navigation} className="mobile-nav">
              <NavLinks
                items={items}
                pathname={pathname}
                onSelect={closeMenuAndFocus}
              />
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
