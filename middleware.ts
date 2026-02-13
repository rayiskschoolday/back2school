import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Middleware: correlation ID injection for distributed tracing.
 *
 * No route protection needed on the hub — all protected content
 * lives on portal subdomains (vendor, district, parent).
 * The hub only protects /api/* routes that require auth.
 */
export function middleware(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);

  // Add correlation ID for distributed tracing
  const correlationId =
    request.headers.get('x-correlation-id') || crypto.randomUUID();
  requestHeaders.set('x-correlation-id', correlationId);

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
