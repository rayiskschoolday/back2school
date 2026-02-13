import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function MarketplaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b bg-background/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Image
                src="/schoolday-logo.svg"
                alt="SchoolDay"
                width={130}
                height={34}
              />
            </Link>
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              Compliance Marketplace
            </span>
          </div>
          <nav className="flex items-center gap-4">
            <Link
              href="/marketplace"
              className="text-sm font-medium text-foreground"
            >
              Browse
            </Link>
            <Link
              href="/login"
              className="rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-primary/90"
            >
              Sign In
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 bg-muted/30">{children}</main>

      <footer className="border-t px-6 py-6 text-center text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} SchoolDay Compliance Marketplace
      </footer>
    </div>
  );
}
