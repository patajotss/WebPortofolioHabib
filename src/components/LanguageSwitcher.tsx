'use client';

import { Link, usePathname } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';

const languageNames: Record<Locale, string> = {
  id: 'Bahasa Indonesia',
  en: 'English',
};

export function LanguageSwitcher({
  current,
  label,
}: {
  current: Locale;
  label: string;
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
            <span className="sr-only">{languageNames[locale]}</span>
          </span>
        ) : (
          <Link
            key={locale}
            className="control"
            href={pathname}
            locale={locale}
            hrefLang={locale}
            lang={locale}
            aria-label={languageNames[locale]}
          >
            {locale.toUpperCase()}
          </Link>
        ),
      )}
    </nav>
  );
}
