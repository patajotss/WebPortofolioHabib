import { getTranslations } from 'next-intl/server';

import { journeyEntries, roleSkills } from '@content/profile';

import type { Locale } from '@/i18n/routing';

import { projectCategories } from './projects';

export async function getRoleSummaries(locale: Locale) {
  const t = await getTranslations({ locale });

  return projectCategories.map((category) => ({
    category,
    label: t(`roles.${category}`),
    shortLabel: t(`filters.${category}`),
    skills: roleSkills[category].map((skill) => t(`skills.items.${skill}`)),
  }));
}

export async function getJourney(locale: Locale) {
  const t = await getTranslations({ locale, namespace: 'journey' });

  return {
    title: t('title'),
    entries: journeyEntries.map((id) => ({
      id,
      period: t(`entries.${id}.period`),
      title: t(`entries.${id}.title`),
      organization: t(`entries.${id}.organization`),
      detail: t(`entries.${id}.detail`),
    })),
  };
}
