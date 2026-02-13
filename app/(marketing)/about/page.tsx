import { Shield, Users, Heart } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-heading text-4xl font-bold text-foreground">
        About SchoolDay
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
        SchoolDay is the privacy-first platform that connects ed-tech vendors,
        school districts, and parents — ensuring student data stays protected
        while enabling the tools that power modern education.
      </p>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        <div className="rounded-xl border bg-card p-6">
          <Shield className="mb-4 h-8 w-8 text-primary" />
          <h3 className="font-heading text-lg font-semibold">Privacy First</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            FERPA, COPPA, and SOC 2 compliance baked into every integration.
            Student PII is tokenized by default.
          </p>
        </div>
        <div className="rounded-xl border bg-card p-6">
          <Users className="mb-4 h-8 w-8 text-emerald-600" />
          <h3 className="font-heading text-lg font-semibold">
            2,400+ Vendors
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            The largest compliance marketplace for K-12 ed-tech, with automated
            privacy vetting and trust scoring.
          </p>
        </div>
        <div className="rounded-xl border bg-card p-6">
          <Heart className="mb-4 h-8 w-8 text-amber-600" />
          <h3 className="font-heading text-lg font-semibold">
            Parent Transparency
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Parents see exactly which apps access their child&apos;s data and
            control consent with full transparency.
          </p>
        </div>
      </div>
    </div>
  );
}
