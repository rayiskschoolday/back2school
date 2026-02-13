/**
 * Portal Subdomain Routing Config (SSOT)
 *
 * Maps each SchoolDay persona to its portal domain.
 * In development, uses localhost ports; in production, uses subdomains.
 *
 * @module lib/config/domains
 */

export interface PortalConfig {
  /** Unique portal identifier */
  id: string;
  /** Production domain (e.g., vendor.schoolday.app) */
  domain: string;
  /** Local dev port */
  devPort: number;
  /** Path for new users ("Get Started") */
  getStartedPath: string;
  /** Path for authenticated users (post-login redirect) */
  dashboardPath: string;
}

export const PORTALS = {
  vendor: {
    id: 'vendor',
    domain: process.env.NEXT_PUBLIC_VENDOR_DOMAIN || 'vendor.schoolday.app',
    devPort: 3001,
    getStartedPath: '/start',
    dashboardPath: '/overview',
  },
  district: {
    id: 'district',
    domain: process.env.NEXT_PUBLIC_DISTRICT_DOMAIN || 'districts.schoolday.app',
    devPort: 3002,
    getStartedPath: '/setup',
    dashboardPath: '/dashboard',
  },
  parent: {
    id: 'parent',
    domain: process.env.NEXT_PUBLIC_PARENT_DOMAIN || 'parents.schoolday.app',
    devPort: 3003,
    getStartedPath: '/signup',
    dashboardPath: '/dashboard',
  },
} as const;

export type PortalId = keyof typeof PORTALS;

/**
 * Resolve full URL for a portal.
 *
 * - Production: https://{subdomain}
 * - Development: http://localhost:{devPort}
 */
export function portalUrl(portalId: PortalId, path: string = ''): string {
  const portal = PORTALS[portalId];
  const isDev = process.env.NODE_ENV === 'development';
  const base = isDev
    ? `http://localhost:${portal.devPort}`
    : `https://${portal.domain}`;
  return `${base}${path}`;
}

/** Hub (back2school) base URL */
export function hubUrl(path: string = ''): string {
  const isDev = process.env.NODE_ENV === 'development';
  const base = isDev
    ? `http://localhost:${process.env.PORT || 3000}`
    : `https://${process.env.NEXT_PUBLIC_HUB_DOMAIN || 'schoolday.app'}`;
  return `${base}${path}`;
}
