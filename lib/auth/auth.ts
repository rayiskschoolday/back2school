/**
 * Auth.js (NextAuth v5) — Main auth exports for back2school
 *
 * Usage:
 *   import { auth, signIn, signOut } from "@/lib/auth/auth";
 *
 *   // Get current session (server component)
 *   const session = await auth();
 *
 *   // Sign in
 *   await signIn("keycloak", { redirectTo: "/login?portal=vendor" });
 */

import NextAuth from 'next-auth';
import { authConfig, isKeycloakConfigured } from './auth.config';

const nextAuth = NextAuth(authConfig);

export const {
  handlers: { GET, POST },
  auth,
  signIn,
  signOut,
} = nextAuth;

export { isKeycloakConfigured };
