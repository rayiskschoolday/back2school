/**
 * Admin API: Preview Codes
 *
 * GET  /api/admin/codes       → List all codes with stats
 * POST /api/admin/codes       → Create a new code
 *
 * Protected by ADMIN_PASSWORD env var.
 */

import { NextRequest, NextResponse } from 'next/server';
import {
  getCodeStats,
  createCode,
  deactivateCode,
  seedIfEmpty,
} from '@/lib/preview/store';

function isAdminAuthorized(request: NextRequest): boolean {
  const password = request.headers.get('x-admin-password');
  const expected = process.env.ADMIN_PASSWORD || 'schoolday-admin';
  return password === expected;
}

export async function GET(request: NextRequest) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  seedIfEmpty();
  const stats = getCodeStats();
  return NextResponse.json({ codes: stats });
}

export async function POST(request: NextRequest) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { code, repName, repEmail, clientName, clientEmail, maxUses, expiresAt } =
      body;

    if (!code || !repName || !repEmail || !clientName) {
      return NextResponse.json(
        { error: 'Missing required fields: code, repName, repEmail, clientName' },
        { status: 400 }
      );
    }

    // Validate code format (URL-safe slug)
    if (!/^[a-z0-9][a-z0-9-]*[a-z0-9]$/.test(code) && code.length < 2) {
      return NextResponse.json(
        { error: 'Code must be a lowercase URL-safe slug (e.g., "alex-springfield")' },
        { status: 400 }
      );
    }

    const newCode = createCode({
      code,
      repName,
      repEmail,
      clientName,
      clientEmail: clientEmail || undefined,
      maxUses: maxUses ?? null,
      expiresAt: expiresAt ?? null,
    });

    return NextResponse.json({ code: newCode }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 409 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  if (!code) {
    return NextResponse.json({ error: 'Missing code param' }, { status: 400 });
  }

  const success = deactivateCode(code);
  if (!success) {
    return NextResponse.json({ error: 'Code not found' }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
