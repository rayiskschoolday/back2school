import React from 'react';
import Image from 'next/image';
import { Lock, ArrowRight } from 'lucide-react';

export default function ComingSoonPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-background to-selago/30 px-6">
      <div className="flex max-w-md flex-col items-center text-center">
        <Image
          src="/schoolday-logo.svg"
          alt="SchoolDay"
          width={160}
          height={42}
          priority
        />

        <div className="mt-8 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          <Lock className="h-8 w-8 text-primary" />
        </div>

        <h1 className="mt-6 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Coming Soon
        </h1>

        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          SchoolDay is the privacy-first platform for K-12 ed-tech.
          We&apos;re getting ready for back-to-school season.
        </p>

        <p className="mt-2 text-sm text-muted-foreground">
          Have an access link? Click it to enter the preview.
        </p>

        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="https://schoolday.app"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary/90"
          >
            Learn More
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <p className="mt-12 text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} SchoolDay &middot; Privacy-first K-12 ed-tech
        </p>
      </div>
    </div>
  );
}
