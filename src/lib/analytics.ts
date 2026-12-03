import { track } from '@vercel/analytics';

import type { Locale } from '@/i18n/routing';

import type { ProjectCategory } from './projects';

type LinkSource = 'contact' | 'footer';

type EventProperties = {
  contact_form_submit: { language: Locale };
  contact_email_click: { source: LinkSource };
  linkedin_click: { source: LinkSource };
  github_click: { source: LinkSource };
  cv_download: { language: Locale };
  project_card_click: { project: string };
  filter_used: { category: ProjectCategory | 'all' };
  language_switch: { from: Locale; to: Locale };
  role_lens_select: { role: ProjectCategory };
};

export type AnalyticsEvent = {
  [Name in keyof EventProperties]: {
    name: Name;
    properties: EventProperties[Name];
  };
}[keyof EventProperties];

export function trackEvent({ name, properties }: AnalyticsEvent) {
  if (process.env.NODE_ENV === 'development') {
    console.info(`[analytics] ${name}`, properties);
    return;
  }
  track(name, properties);
}
