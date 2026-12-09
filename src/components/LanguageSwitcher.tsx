'use client';

import { useSyncExternalStore } from 'react';

import { Link, usePathname } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';
import { trackEvent } from '@/lib/analytics';

function subscribeToHash(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

function getHash() {
  return window.location.hash;
}

const emptyHash = () => '';

export function LanguageSwitcher({
  current,
  label,
  names,
}: {
  current: Locale;
  label: string;
  names: Record<Locale, string>;
}) {
  const pathname = usePathname();
  const hash = useSyncExternalStore(subscribeToHash, getHash, emptyHash);

  return (
    <nav aria-label={label} className="language-switcher">
      {routing.locales.map((locale) =>
        locale === current ? (
          <span
            key={locale}
            className="control"
            aria-current="true"
            lang={locale}
          >
            <span aria-hidden="true">{locale.toUpperCase()}</span>
            <span className="sr-only">{names[locale]}</span>
          </span>
        ) : (
          <Link
            key={locale}
            className="control"
            href={`${pathname}${hash}`}
            locale={locale}
            hrefLang={locale}
            lang={locale}
            aria-label={names[locale]}
            onClick={() =>
              trackEvent({
                name: 'language_switch',
                properties: { from: current, to: locale },
              })
            }
          >
            {locale.toUpperCase()}
          </Link>
        ),
      )}
    </nav>
  );
}
