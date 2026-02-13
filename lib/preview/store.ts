/**
 * Preview Code Store
 *
 * File-based storage for preview codes and visit logs.
 * Uses JSON files in the `data/` directory.
 *
 * Good enough for a private beta with < 100 codes and < 10K visits.
 * Swap to Prisma/PostgreSQL when scaling beyond that.
 */

import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import { createHash } from 'crypto';
import type { PreviewCode, PreviewVisit } from './types';

const DATA_DIR = join(process.cwd(), 'data');
const CODES_FILE = join(DATA_DIR, 'codes.json');
const VISITS_FILE = join(DATA_DIR, 'visits.json');

function ensureDataDir() {
  if (!existsSync(DATA_DIR)) {
    mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJson<T>(path: string, fallback: T): T {
  try {
    if (!existsSync(path)) return fallback;
    return JSON.parse(readFileSync(path, 'utf-8'));
  } catch {
    return fallback;
  }
}

function writeJson<T>(path: string, data: T) {
  ensureDataDir();
  writeFileSync(path, JSON.stringify(data, null, 2), 'utf-8');
}

// ─── Codes ────────────────────────────────────────────────

export function getAllCodes(): PreviewCode[] {
  return readJson<PreviewCode[]>(CODES_FILE, []);
}

export function getCode(code: string): PreviewCode | undefined {
  return getAllCodes().find((c) => c.code === code);
}

export function isCodeValid(code: string): boolean {
  const entry = getCode(code);
  if (!entry || !entry.active) return false;
  if (entry.expiresAt && new Date(entry.expiresAt) < new Date()) return false;
  if (entry.maxUses !== null) {
    const visits = getVisitsForCode(code);
    const uniqueIps = new Set(visits.map((v) => v.ipHash)).size;
    if (uniqueIps >= entry.maxUses) return false;
  }
  return true;
}

export function createCode(
  data: Omit<PreviewCode, 'createdAt' | 'active'>
): PreviewCode {
  const codes = getAllCodes();

  if (codes.some((c) => c.code === data.code)) {
    throw new Error(`Code "${data.code}" already exists`);
  }

  const newCode: PreviewCode = {
    ...data,
    createdAt: new Date().toISOString(),
    active: true,
  };

  codes.push(newCode);
  writeJson(CODES_FILE, codes);
  return newCode;
}

export function deactivateCode(code: string): boolean {
  const codes = getAllCodes();
  const entry = codes.find((c) => c.code === code);
  if (!entry) return false;
  entry.active = false;
  writeJson(CODES_FILE, codes);
  return true;
}

// ─── Visits ───────────────────────────────────────────────

export function getAllVisits(): PreviewVisit[] {
  return readJson<PreviewVisit[]>(VISITS_FILE, []);
}

export function getVisitsForCode(code: string): PreviewVisit[] {
  return getAllVisits().filter((v) => v.code === code);
}

export function logVisit(
  code: string,
  userAgent: string,
  ip: string,
  referrer: string
): void {
  const visits = getAllVisits();
  visits.push({
    code,
    visitedAt: new Date().toISOString(),
    userAgent: userAgent || 'unknown',
    ipHash: hashIp(ip),
    referrer: referrer || 'direct',
  });
  writeJson(VISITS_FILE, visits);
}

/** Hash IP for privacy — only store first 8 chars of SHA-256 */
function hashIp(ip: string): string {
  return createHash('sha256').update(ip).digest('hex').slice(0, 8);
}

// ─── Stats ────────────────────────────────────────────────

export interface CodeStats {
  code: string;
  repName: string;
  clientName: string;
  totalVisits: number;
  uniqueVisitors: number;
  lastVisit: string | null;
  active: boolean;
  createdAt: string;
}

export function getCodeStats(): CodeStats[] {
  const codes = getAllCodes();
  const visits = getAllVisits();

  return codes.map((c) => {
    const codeVisits = visits.filter((v) => v.code === c.code);
    const uniqueIps = new Set(codeVisits.map((v) => v.ipHash));
    const lastVisit =
      codeVisits.length > 0
        ? codeVisits[codeVisits.length - 1].visitedAt
        : null;

    return {
      code: c.code,
      repName: c.repName,
      clientName: c.clientName,
      totalVisits: codeVisits.length,
      uniqueVisitors: uniqueIps.size,
      lastVisit,
      active: c.active,
      createdAt: c.createdAt,
    };
  });
}

// ─── Seed ─────────────────────────────────────────────────

/** Seed initial codes if none exist */
export function seedIfEmpty(): void {
  const codes = getAllCodes();
  if (codes.length > 0) return;

  const seed: Omit<PreviewCode, 'createdAt' | 'active'>[] = [
    {
      code: 'demo',
      repName: 'SchoolDay Team',
      repEmail: 'team@schoolday.app',
      clientName: 'General Demo',
      maxUses: null,
      expiresAt: null,
    },
  ];

  seed.forEach(createCode);
}
