/**
 * Persona Configuration (SSOT)
 *
 * Single source of truth for the platform entry page persona cards.
 * Each persona represents a distinct user type that SchoolDay serves.
 *
 * Portal links use portalUrl() to resolve to the correct subdomain
 * in production or localhost port in development.
 *
 * @module lib/config/personas
 */

import { portalUrl } from './domains';

export interface PersonaConfig {
  /** Unique identifier */
  id: string;
  /** Display title */
  title: string;
  /** Short subtitle shown under title */
  subtitle: string;
  /** Longer description paragraph */
  description: string;
  /** Exactly 3 benefit bullet points */
  benefits: [string, string, string];
  /** Route for new users (Get Started) — cross-origin to portal subdomain */
  href: string;
  /** Route for returning users (Sign In) — local to hub /login */
  signInHref: string;
  /** CTA button text */
  cta: string;
  /** Lucide icon name */
  icon: string;
  /** Tailwind classes for the icon container */
  accentClass: string;
  /** Tailwind classes for the CTA button */
  ctaClass: string;
  /** When true, card shows a "Coming Soon" badge and disables all links */
  comingSoon?: boolean;
}

export const PERSONAS: PersonaConfig[] = [
  {
    id: 'vendor',
    title: 'EdTech Vendor',
    subtitle: 'Build & Integrate',
    description:
      'Certify your privacy practices and connect your app to districts nationwide — in minutes, not months.',
    benefits: [
      'Auto-approval for privacy-safe apps',
      'API sandbox with OneRoster & SSO',
      'AI-powered onboarding',
    ],
    href: portalUrl('vendor', '/start'),
    signInHref: '/login?portal=vendor',
    cta: 'Get Started',
    icon: 'Rocket',
    accentClass: 'bg-primary/10 text-primary',
    ctaClass: 'bg-primary hover:bg-primary/90 text-white',
  },
  {
    id: 'district',
    title: 'District Leader',
    subtitle: 'Approve & Monitor',
    description:
      'Vet vendors, enforce data privacy policies, and monitor compliance across your entire district.',
    benefits: [
      'Automated vendor vetting',
      'Consent policy management',
      'Real-time compliance dashboard',
    ],
    href: portalUrl('district', '/setup'),
    signInHref: '/login?portal=district',
    cta: 'Get Started',
    icon: 'ShieldCheck',
    accentClass: 'bg-emerald-50 text-emerald-600',
    ctaClass: 'bg-emerald-600 hover:bg-emerald-700 text-white',
  },
  {
    id: 'parent',
    title: 'Parent / Guardian',
    subtitle: 'Protect & Control',
    description:
      "See exactly which apps access your child's data and manage consent with full transparency.",
    benefits: [
      'Complete app transparency',
      'One-click consent control',
      'Data deletion requests',
    ],
    href: '#',
    signInHref: '#',
    cta: 'Get Started',
    icon: 'Heart',
    accentClass: 'bg-amber-50 text-amber-600',
    ctaClass: 'bg-amber-600 hover:bg-amber-700 text-white',
    comingSoon: true,
  },
];

export interface TrustBadge {
  label: string;
  icon: string;
}

export const TRUST_BADGES: TrustBadge[] = [
  { label: 'FERPA Compliant', icon: 'Shield' },
  { label: 'SOC 2 Certified', icon: 'Lock' },
  { label: 'COPPA Safe', icon: 'ShieldCheck' },
  { label: '2,400+ Vendors', icon: 'Users' },
];

/** All known persona IDs */
export const PERSONA_IDS = PERSONAS.map((p) => p.id);
