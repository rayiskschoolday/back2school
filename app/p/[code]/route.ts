/**
 * Magic Link Handler
 *
 * GET /p/alex-springfield
 *   → Validates the code
 *   → Sets sd_preview cookie (30 days)
 *   → Logs the visit
 *   → Redirects to /
 *
 * Invalid or expired codes → redirect to /coming-soon
 */

import { NextRequest, NextResponse } from 'next/server';
import { isCodeValid, logVisit, seedIfEmpty } from '@/lib/preview/store';
import { PREVIEW_COOKIE, PREVIEW_COOKIE_MAX_AGE } from '@/lib/preview/types';

export async function GET(
  request: NextRequest,
  { params }: { params: { code: string } }
) {
  // Ensure seed data exists
  seedIfEmpty();

  const { code } = params;

  if (!isCodeValid(code)) {
    return NextResponse.redirect(new URL('/coming-soon?invalid=1', request.url));
  }

  // Log the visit
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    '0.0.0.0';
  const userAgent = request.headers.get('user-agent') || '';
  const referrer = request.headers.get('referer') || '';

  logVisit(code, userAgent, ip, referrer);

  // Set preview cookie and redirect to landing page
  const response = NextResponse.redirect(new URL('/', request.url));

  response.cookies.set(PREVIEW_COOKIE, code, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    secure: process.env.NODE_ENV === 'production',
    maxAge: PREVIEW_COOKIE_MAX_AGE,
  });

  return response;
}
