'use client';

import { Link, usePathname } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';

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
            href={pathname}
            locale={locale}
            hrefLang={locale}
            lang={locale}
            aria-label={names[locale]}
          >
            {locale.toUpperCase()}
          </Link>
        ),
      )}
    </nav>
  );
}
