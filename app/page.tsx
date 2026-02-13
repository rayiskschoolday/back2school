import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Rocket,
  ShieldCheck,
  Heart,
  Shield,
  Lock,
  Users,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { PERSONAS, TRUST_BADGES } from '@/lib/config/personas';
import type { PersonaConfig, TrustBadge } from '@/lib/config/personas';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Rocket,
  ShieldCheck,
  Heart,
  Shield,
  Lock,
  Users,
  Clock,
};

function PersonaIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICON_MAP[name];
  if (!Icon) return null;
  return <Icon className={className} />;
}

function PersonaCard({ persona, index }: { persona: PersonaConfig; index: number }) {
  const soon = persona.comingSoon;

  return (
    <div
      className={`relative flex flex-col rounded-xl border bg-card shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg animate-fade-in-up ${soon ? 'opacity-75' : ''}`}
      style={{ animationDelay: `${index * 100}ms` }}
      data-testid={`persona-card-${persona.id}`}
    >
      {soon && (
        <div
          className="absolute -top-3 right-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground shadow-sm"
          data-testid={`persona-badge-${persona.id}`}
        >
          <Clock className="h-3 w-3" />
          Coming Soon
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div
          className={`mb-4 flex h-12 w-12 items-center justify-center rounded-full ${persona.accentClass}`}
        >
          <PersonaIcon name={persona.icon} className="h-6 w-6" />
        </div>

        <h2 className="font-heading text-xl font-semibold text-foreground">
          {persona.title}
        </h2>
        <p className="mt-1 text-sm font-medium text-muted-foreground">
          {persona.subtitle}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {persona.description}
        </p>

        <ul className="mt-4 flex-1 space-y-2">
          {persona.benefits.map((benefit) => (
            <li
              key={benefit}
              className="flex items-start gap-2 text-sm text-foreground"
            >
              <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-40" />
              {benefit}
            </li>
          ))}
        </ul>

        <div className="mt-6">
          {soon ? (
            <span
              className="inline-flex items-center gap-2 rounded-full bg-muted px-5 py-2.5 text-sm font-medium text-muted-foreground"
              data-testid={`persona-cta-${persona.id}`}
            >
              Coming Soon
            </span>
          ) : (
            <a
              href={persona.href}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${persona.ctaClass}`}
              data-testid={`persona-cta-${persona.id}`}
            >
              {persona.cta}
              <ArrowRight className="h-4 w-4" />
            </a>
          )}
        </div>

        {!soon && (
          <p className="mt-3 text-sm text-muted-foreground">
            Have an account?{' '}
            <Link
              href={persona.signInHref}
              className="font-semibold text-foreground underline-offset-4 hover:underline"
              data-testid={`persona-signin-${persona.id}`}
            >
              Sign in
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}

function TrustBadgeItem({ badge }: { badge: TrustBadge }) {
  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <PersonaIcon name={badge.icon} className="h-4 w-4" />
      <span>{badge.label}</span>
    </div>
  );
}

export default function EntryPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-background to-selago/30 dark:to-background">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 sm:px-8">
        <Image
          src="/schoolday-logo.svg"
          alt="SchoolDay"
          width={140}
          height={36}
          priority
        />
        <nav className="flex items-center gap-4">
          <Link
            href="/about"
            className="hidden text-sm text-muted-foreground hover:text-foreground sm:block"
          >
            About
          </Link>
          <Link
            href="/trust"
            className="hidden text-sm text-muted-foreground hover:text-foreground sm:block"
          >
            Trust Center
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-4 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            data-testid="login-link"
          >
            Sign In
          </Link>
        </nav>
      </header>

      {/* Main content */}
      <main className="flex flex-1 flex-col items-center px-6 pb-16 pt-8 sm:px-8 sm:pt-12">
        <h1 className="max-w-2xl text-center font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          The privacy-first platform for K-12 ed-tech
        </h1>
        <p className="mt-4 text-center text-lg text-muted-foreground">
          Choose your role to get started
        </p>

        <div className="mt-10 grid w-full max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
          {PERSONAS.map((persona, i) => (
            <PersonaCard key={persona.id} persona={persona} index={i} />
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-8">
          {TRUST_BADGES.map((badge) => (
            <TrustBadgeItem key={badge.label} badge={badge} />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t px-6 py-6 sm:px-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} SchoolDay
          </p>
          <nav className="flex gap-6 text-xs text-muted-foreground">
            <Link href="/privacy" className="hover:text-foreground">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-foreground">
              Terms
            </Link>
            <Link href="/trust" className="hover:text-foreground">
              Trust Center
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
