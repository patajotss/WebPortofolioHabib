import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import Script from 'next/script';
import { NextIntlClientProvider } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';

import { site } from '@content/site';

import { Footer } from '@/components/Footer';
import { PageMotion } from '@/components/MotionPrimitives';
import { Navbar } from '@/components/Navbar';
import { routing, type Locale } from '@/i18n/routing';
import { getSeoSite } from '@/lib/seo';
import { localizedPath, sitePages } from '@/lib/site-routes';
import { appearanceScript } from '@/lib/theme';

import { fontVariables } from './fonts';
import './globals.css';

export async function SiteLayout({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const t = await getTranslations({ locale });

  const items = sitePages.map((page) => ({
    page,
    label: t(`navigation.${page}`),
  }));
  const { canonicalOrigin } = getSeoSite();
  const profileUrl = canonicalOrigin
    ? new URL(localizedPath(routing.defaultLocale, 'home'), canonicalOrigin)
        .href
    : undefined;
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': profileUrl ? `${profileUrl}#person` : undefined,
    url: profileUrl,
    name: t('site.name'),
    jobTitle: [t('roles.data'), t('roles.uiux'), t('roles.web')],
    sameAs: site.socials.map(({ href }) => href),
  };

  return (
    <html lang={locale} className={fontVariables} suppressHydrationWarning>
      <body>
        <Script id="portfolio-appearance" strategy="beforeInteractive">
          {appearanceScript}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(person).replace(/</g, '\\u003c'),
          }}
        />
        <a href="#main-content" className="skip-link">
          {t('navigation.skip')}
        </a>
        <NextIntlClientProvider locale={locale} messages={null}>
          <div className="site-shell">
            <Navbar
              items={items}
              locale={locale}
              nickname={t('site.nickname')}
              languageNames={{ id: t('language.id'), en: t('language.en') }}
              labels={{
                home: t('navigation.home'),
                navigation: t('navigation.label'),
                language: t('language.label'),
                theme: t('theme.dark'),
                resume: t('navigation.resume'),
                cv: t('navigation.cv'),
              }}
            />
            <main id="main-content" tabIndex={-1} className="site-main">
              <PageMotion>{children}</PageMotion>
            </main>
            <Footer locale={locale} />
          </div>
        </NextIntlClientProvider>
        {process.env.VERCEL === '1' && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
