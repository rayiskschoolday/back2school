/**
 * SchoolDay Brand Design Tokens (SSOT)
 *
 * All brand values from the SchoolDay Brand Guide (May 2025).
 * Every component, CSS variable, and Tailwind config must reference
 * these tokens — never hardcode brand values elsewhere.
 *
 * @module lib/config/brand
 */

export const BRAND = {
  colors: {
    /** Royal Blue — Primary actions, buttons, links */
    primary: '#484DE6',
    /** Christine — CTAs, highlights, "Day" in logo */
    accent: '#EA6A09',
    /** Jaffa — Hover states, gradient endpoint */
    accentLight: '#F5842E',
    /** Ebony — Dark backgrounds, body text */
    dark1: '#0E1A25',
    /** Rhino — Secondary dark, elevated dark surfaces */
    dark2: '#2C3060',
    /** Lavender Gray — Borders, disabled states */
    neutral1: '#C4C6D7',
    /** Periwinkle — Light borders, dividers */
    neutral2: '#D4D6EB',
    /** Selago — Page backgrounds, muted areas */
    light1: '#F1F3FA',
    /** Titan White — Card backgrounds, lightest surface */
    light2: '#F6F6FF',
  },

  /** HSL values for CSS custom properties (space-separated, no commas) */
  hsl: {
    primary: '238 76% 59%',
    accent: '26 93% 48%',
    accentLight: '22 91% 57%',
    dark1: '208 46% 10%',
    dark2: '233 37% 28%',
    neutral1: '234 13% 81%',
    neutral2: '236 33% 88%',
    light1: '230 51% 96%',
    light2: '240 100% 98%',
  },

  gradients: {
    /** Blue-purple gradient for hero sections, login bg */
    blue: 'linear-gradient(228deg, #7679EC 0%, #096BB5 95%)',
    /** Orange gradient for CTAs, accent buttons */
    orange: 'linear-gradient(228deg, #F5842E 18.87%, #DB6207 70.53%)',
  },

  fonts: {
    heading: 'Poppins',
    body: 'Roboto',
  },

  /** Logo minimum sizes */
  logo: {
    iconMin: 24,
    fullMin: 120,
  },
} as const;

export type BrandColor = keyof typeof BRAND.colors;
