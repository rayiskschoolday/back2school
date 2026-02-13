import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { PREVIEW_COOKIE, PREVIEW_BYPASS_ROUTES } from '@/lib/preview/types';

/**
 * Middleware: Preview Gate + Correlation ID
 *
 * All public routes are gated behind a preview cookie.
 * Sales reps share magic links (/p/code) that set the cookie.
 * Without the cookie, visitors see /coming-soon.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // ── Correlation ID ──────────────────────────────────────
  const requestHeaders = new Headers(request.headers);
  const correlationId =
    request.headers.get('x-correlation-id') || crypto.randomUUID();
  requestHeaders.set('x-correlation-id', correlationId);

  // ── Preview Gate ────────────────────────────────────────
  const isBypassed = PREVIEW_BYPASS_ROUTES.some((route) =>
    pathname.startsWith(route)
  );

  if (!isBypassed) {
    const previewCookie = request.cookies.get(PREVIEW_COOKIE)?.value;

    if (!previewCookie) {
      const comingSoonUrl = new URL('/coming-soon', request.url);
      const response = NextResponse.redirect(comingSoonUrl);
      response.headers.set('x-correlation-id', correlationId);
      return response;
    }
  }

  // ── Pass through ────────────────────────────────────────
  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });

  response.headers.set('x-correlation-id', correlationId);
  return response;
}

export const config = {
  matcher: [
    // Match all routes except static files and Next.js internals
    '/((?!_next/static|_next/image|favicon.png|.*\\.svg$).*)',
  ],
};
