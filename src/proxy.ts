import createMiddleware from 'next-intl/middleware';
import { NextRequest } from 'next/server';

import { routing } from '@/i18n/routing';

const handleLocaleRouting = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  // The URL and the saved choice take precedence. First-time visitors get Indonesian.
  const headers = new Headers(request.headers);
  headers.delete('accept-language');
  return handleLocaleRouting(new NextRequest(request, { headers }));
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)', '/(id|en)/:path*'],
};
