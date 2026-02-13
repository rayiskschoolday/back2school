'use client';

import React, { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ShieldCheck } from 'lucide-react';
import type { PortalId } from '@/lib/config/domains';

const PORTAL_LABELS: Record<string, string> = {
  vendor: 'EdTech Vendor',
  district: 'District Leader',
  parent: 'Parent / Guardian',
};

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginSkeleton />}>
      <LoginContent />
    </Suspense>
  );
}

function LoginSkeleton() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background to-selago/30 px-4">
      <div className="w-full max-w-md">
        <div className="skeleton mx-auto h-10 w-40" />
        <div className="mt-8 skeleton-card h-80" />
      </div>
    </div>
  );
}

function LoginContent() {
  const searchParams = useSearchParams();
  const portal = searchParams.get('portal') as PortalId | null;
  const portalLabel = portal ? PORTAL_LABELS[portal] : null;
  const error = searchParams.get('error');

  const handleKeycloakLogin = () => {
    // TODO: Integrate NextAuth signIn('keycloak', { callbackUrl })
    // The callback URL should redirect to the correct portal subdomain
    const callbackUrl = portal
      ? `${window.location.origin}/api/auth/callback/redirect?portal=${portal}`
      : window.location.origin;

    // For now, redirect to Keycloak directly
    // signIn('keycloak', { callbackUrl });
    console.log('Keycloak login → callback:', callbackUrl);
  };

  const handleGoogleLogin = () => {
    // TODO: Integrate NextAuth signIn('google', { callbackUrl })
    console.log('Google login');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background to-selago/30 px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <Link href="/">
            <Image
              src="/schoolday-logo.svg"
              alt="SchoolDay"
              width={160}
              height={40}
              priority
            />
          </Link>
        </div>

        {/* Card */}
        <div className="rounded-xl border bg-card p-8 shadow-sm">
          <h1 className="text-center font-heading text-2xl font-semibold text-foreground">
            Sign in to SchoolDay
          </h1>

          {portalLabel && (
            <p className="mt-2 text-center text-sm text-muted-foreground">
              Signing in as <span className="font-medium text-foreground">{portalLabel}</span>
            </p>
          )}

          {error && (
            <div className="mt-4 rounded-lg bg-error-50 p-3 text-sm text-error-700">
              {error === 'OAuthCallback' && 'Authentication failed. Please try again.'}
              {error === 'SessionRequired' && 'Please sign in to continue.'}
              {!['OAuthCallback', 'SessionRequired'].includes(error) && 'An error occurred.'}
            </div>
          )}

          <div className="mt-6 space-y-3">
            {/* Keycloak SSO */}
            <button
              onClick={handleKeycloakLogin}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-primary/90"
              data-testid="keycloak-login-btn"
            >
              <ShieldCheck className="h-4 w-4" />
              Sign in with SchoolDay SSO
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-border" />
              <span className="text-xs text-muted-foreground">or</span>
              <div className="h-px flex-1 bg-border" />
            </div>

            {/* Google */}
            <button
              onClick={handleGoogleLogin}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-border bg-white px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              data-testid="google-login-btn"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Continue with Google
            </button>
          </div>

          {/* Don't have an account */}
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{' '}
            <Link
              href="/"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Get started
            </Link>
          </p>
        </div>

        {/* Trust indicator */}
        <p className="mt-6 text-center text-xs text-muted-foreground">
          Protected by FERPA-compliant authentication
        </p>
      </div>
    </div>
  );
}
