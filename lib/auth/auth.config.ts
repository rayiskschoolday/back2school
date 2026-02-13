/**
 * NextAuth.js v5 Configuration — back2school Platform Hub
 *
 * Supports two authentication modes:
 * 1. Production: Keycloak OIDC (when KEYCLOAK_* env vars are set)
 * 2. Development: Mock credentials provider (fallback)
 *
 * After login, the user is redirected to the correct portal subdomain
 * based on their role (vendor → vendor.schoolday.app, etc.)
 *
 * @module lib/auth/auth.config
 */

import type { NextAuthConfig } from 'next-auth';
import Keycloak from 'next-auth/providers/keycloak';
import Google from 'next-auth/providers/google';
import Credentials from 'next-auth/providers/credentials';
import { portalUrl } from '@/lib/config/domains';
import type { PortalId } from '@/lib/config/domains';

/**
 * Mock users for development.
 * Covers all three personas so login works for each portal.
 */
const MOCK_USERS = [
  {
    id: 'vendor-001',
    email: 'demo@mathmaster.com',
    name: 'Alex Chen',
    role: 'vendor' as const,
    company: 'MathMaster Pro',
    password: 'demo123',
  },
  {
    id: 'district-001',
    email: 'admin@springfield.k12.us',
    name: 'Dana Torres',
    role: 'district' as const,
    company: 'Springfield USD',
    password: 'demo123',
  },
  {
    id: 'parent-001',
    email: 'parent@example.com',
    name: 'Jamie Rivera',
    role: 'parent' as const,
    company: '',
    password: 'demo123',
  },
];

const isKeycloakConfigured = Boolean(
  process.env.KEYCLOAK_ISSUER &&
    process.env.KEYCLOAK_CLIENT_ID &&
    process.env.KEYCLOAK_CLIENT_SECRET
);

const isGoogleConfigured = Boolean(
  process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
);

// Production runtime requires Keycloak (skip during build phase)
const isBuildPhase = process.env.NEXT_PHASE === 'phase-production-build';
if (
  process.env.NODE_ENV === 'production' &&
  !isBuildPhase &&
  !isKeycloakConfigured
) {
  throw new Error(
    'FATAL: Production runtime requires Keycloak authentication. ' +
      'Set KEYCLOAK_ISSUER, KEYCLOAK_CLIENT_ID, and KEYCLOAK_CLIENT_SECRET.'
  );
}

const providers: NextAuthConfig['providers'] = [];

if (isKeycloakConfigured) {
  providers.push(
    Keycloak({
      clientId: process.env.KEYCLOAK_CLIENT_ID!,
      clientSecret: process.env.KEYCLOAK_CLIENT_SECRET!,
      issuer: process.env.KEYCLOAK_ISSUER!,
    })
  );
}

if (isGoogleConfigured) {
  providers.push(
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    })
  );
}

if (!isKeycloakConfigured && process.env.NODE_ENV !== 'production') {
  providers.push(
    Credentials({
      id: 'credentials',
      name: 'Demo Login',
      credentials: {
        email: {
          label: 'Email',
          type: 'email',
          placeholder: 'demo@mathmaster.com',
        },
        password: {
          label: 'Password',
          type: 'password',
          placeholder: 'demo123',
        },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const user = MOCK_USERS.find(
          (u) =>
            u.email === credentials.email && u.password === credentials.password
        );

        if (!user) return null;

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        };
      },
    })
  );
}

export const authConfig: NextAuthConfig = {
  providers,
  trustHost: true,
  pages: {
    signIn: '/login',
    error: '/login',
  },
  session: {
    strategy: 'jwt',
    maxAge: 8 * 60 * 60,
  },
  cookies: {
    csrfToken: {
      name: 'authjs.csrf-token',
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production',
      },
    },
  },
  callbacks: {
    async jwt({ token, user, account }) {
      if (user && account?.provider === 'credentials') {
        token.id = user.id ?? token.id;
        token.email = user.email ?? token.email;
        token.name = user.name ?? token.name;
        const u = user as { role?: string };
        if (u.role) token.role = u.role;
      }

      if (user && account?.provider === 'keycloak') {
        token.id = user.id ?? token.id;
        token.email = user.email ?? token.email;
        token.name = user.name ?? token.name;
        // TODO: Extract role from Keycloak realm roles
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = (token.id as string) ?? '';
        session.user.email = (token.email as string) ?? session.user.email;
        session.user.name = (token.name as string) ?? session.user.name;
      }
      // Expose role at session level for portal redirect
      (session as unknown as Record<string, unknown>).role = token.role ?? 'vendor';
      return session;
    },

    async redirect({ url, baseUrl }) {
      // If the URL contains a portal param, redirect to that portal's dashboard
      try {
        const parsed = new URL(url, baseUrl);
        const portal = parsed.searchParams.get('portal') as PortalId | null;
        if (portal && portal in (await import('@/lib/config/domains')).PORTALS) {
          const { PORTALS } = await import('@/lib/config/domains');
          return portalUrl(portal, PORTALS[portal].dashboardPath);
        }
      } catch {
        // Fall through to default
      }

      // Default: if the URL is on our origin, allow it; otherwise go home
      if (url.startsWith(baseUrl)) return url;
      if (url.startsWith('/')) return `${baseUrl}${url}`;
      return baseUrl;
    },
  },
  debug: process.env.NODE_ENV === 'development',
};

export { isKeycloakConfigured, isGoogleConfigured, MOCK_USERS };
