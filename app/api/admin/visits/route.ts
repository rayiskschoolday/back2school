/**
 * Admin API: Preview Visits
 *
 * GET /api/admin/visits?code=alex-springfield → Visits for a specific code
 * GET /api/admin/visits                       → All visits
 */

import { NextRequest, NextResponse } from 'next/server';
import { getAllVisits, getVisitsForCode } from '@/lib/preview/store';

function isAdminAuthorized(request: NextRequest): boolean {
  const password = request.headers.get('x-admin-password');
  const expected = process.env.ADMIN_PASSWORD || 'schoolday-admin';
  return password === expected;
}

export async function GET(request: NextRequest) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');

  const visits = code ? getVisitsForCode(code) : getAllVisits();

  return NextResponse.json({ visits, total: visits.length });
}
