import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'back2school',
    timestamp: new Date().toISOString(),
  });
}
