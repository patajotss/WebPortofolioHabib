import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';

import { routing } from '@/i18n/routing';
import { previousPageSections } from '@/lib/site-routes';

const handleLocaleRouting = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const legacyPath = request.nextUrl.pathname.match(
    /^\/(en|id)\/(about|projects|resume|contact)\/?$/,
  );
  if (legacyPath) {
    const [, locale, page] = legacyPath;
    const destination = request.nextUrl.clone();
    destination.pathname = `/${locale}`;
    destination.hash =
      previousPageSections[page as keyof typeof previousPageSections];
    return NextResponse.redirect(destination, 308);
  }
  // The URL and the saved choice take precedence over the browser preference.
  const headers = new Headers(request.headers);
  headers.delete('accept-language');
  return handleLocaleRouting(new NextRequest(request, { headers }));
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)', '/(id|en)/:path*'],
};
