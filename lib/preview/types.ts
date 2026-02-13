/**
 * Preview Gate Types
 *
 * Gated access system for pre-launch. Sales reps create
 * magic links for prospects; every visit is tracked.
 */

export interface PreviewCode {
  /** URL-safe slug (e.g., "alex-springfield") */
  code: string;
  /** Salesperson name */
  repName: string;
  /** Salesperson email */
  repEmail: string;
  /** Who the link is for (e.g., "Springfield USD") */
  clientName: string;
  /** Client contact email (optional) */
  clientEmail?: string;
  /** Max number of unique visitors (null = unlimited) */
  maxUses: number | null;
  /** ISO timestamp — link expires after this date */
  expiresAt: string | null;
  /** ISO timestamp — when the code was created */
  createdAt: string;
  /** Whether the code is active */
  active: boolean;
}

export interface PreviewVisit {
  /** Which code was used */
  code: string;
  /** ISO timestamp */
  visitedAt: string;
  /** Browser user-agent */
  userAgent: string;
  /** Hashed IP (SHA-256 prefix for privacy) */
  ipHash: string;
  /** HTTP referrer */
  referrer: string;
}

/** Cookie name for preview access */
export const PREVIEW_COOKIE = 'sd_preview';

/** Cookie max age: 30 days */
export const PREVIEW_COOKIE_MAX_AGE = 30 * 24 * 60 * 60;

/** Routes that bypass the preview gate */
export const PREVIEW_BYPASS_ROUTES = [
  '/coming-soon',
  '/p/',
  '/api/',
  '/admin',
  '/_next/',
  '/favicon.png',
];
