'use client';

import type { ComponentPropsWithoutRef } from 'react';

import { trackEvent, type AnalyticsEvent } from '@/lib/analytics';

type TrackedLinkProps = Pick<
  ComponentPropsWithoutRef<'a'>,
  'aria-label' | 'children' | 'className' | 'download' | 'href' | 'hrefLang'
> & { event: AnalyticsEvent };

export function TrackedLink({ event, ...props }: TrackedLinkProps) {
  return (
    <a
      {...props}
      onClick={() => trackEvent(event)}
      onAuxClick={(click) => {
        if (click.button === 1) trackEvent(event);
      }}
    />
  );
}
