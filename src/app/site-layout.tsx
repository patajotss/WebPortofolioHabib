import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import 'glisse/styles.css';
import Script from 'next/script';
import { NextIntlClientProvider } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';

import { site } from '@content/site';

import { Footer } from '@/components/Footer';
import { PageMotion } from '@/components/MotionPrimitives';
import { Navbar } from '@/components/Navbar';
import { QuickLinks } from '@/components/QuickLinks';
import { routing, type Locale } from '@/i18n/routing';
import { getSeoSite } from '@/lib/seo';
import { getProjectContent } from '@/lib/project-content';
import { localizedPath, portfolioSections } from '@/lib/site-routes';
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
  const [t, projects] = await Promise.all([
    getTranslations({ locale }),
    getProjectContent(locale),
  ]);

  const items = portfolioSections.map((id) => ({
    id,
    label: t(`navigation.${id}`),
    dockLabel:
      id === 'introduction'
        ? t('navigation.home')
        : id === 'experience'
          ? t('navigation.work')
          : id === 'skills'
            ? t('navigation.skillsShort')
            : undefined,
  }));
  const { canonicalOrigin } = getSeoSite();
  const profileUrl = canonicalOrigin
    ? new URL(localizedPath(routing.defaultLocale), canonicalOrigin).href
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
              projects={projects.cards.map(({ id, title }) => ({ id, title }))}
              quickLinks={<QuickLinks locale={locale} source="header" />}
              languageNames={{ id: t('language.id'), en: t('language.en') }}
              labels={{
                brand: t('navigation.brand'),
                navigation: t('navigation.label'),
                mobileNavigation: t('navigation.mobile'),
                overview: t('navigation.overview'),
                projects: t('navigation.projects'),
                search: t('navigation.search'),
                emptySearch: t('navigation.emptySearch'),
                toggle: t('navigation.toggle'),
                language: t('language.label'),
                theme: t('theme.dark'),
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
