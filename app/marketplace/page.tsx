import { Search, Filter, Shield } from 'lucide-react';

/**
 * Marketplace browse page.
 *
 * TODO: Move full implementation from FerrariEdTechVendorPortal
 * (app/marketplace/page.tsx + lib/marketplace/search.ts)
 *
 * For now, this is a structural placeholder that demonstrates
 * the layout and will be connected to the marketplace API.
 */
export default function MarketplacePage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      {/* Search header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold text-foreground">
            Vendor Marketplace
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Browse privacy-vetted ed-tech vendors for your district
          </p>
        </div>

        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search vendors..."
              className="h-10 rounded-lg border bg-background pl-9 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <button className="inline-flex items-center gap-2 rounded-lg border bg-background px-4 py-2 text-sm text-muted-foreground hover:text-foreground">
            <Filter className="h-4 w-4" />
            Filters
          </button>
        </div>
      </div>

      {/* Placeholder grid */}
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="rounded-xl border bg-card p-6 transition-shadow hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Shield className="h-5 w-5 text-primary" />
              </div>
              <span className="rounded-full bg-success-50 px-2 py-0.5 text-xs font-medium text-success-700">
                Privacy-Safe
              </span>
            </div>
            <h3 className="mt-4 font-heading font-semibold text-foreground">
              Vendor {i}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Example ed-tech vendor with privacy-safe data practices.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
              <span className="rounded bg-muted px-2 py-0.5">LMS</span>
              <span className="rounded bg-muted px-2 py-0.5">FERPA</span>
              <span className="rounded bg-muted px-2 py-0.5">COPPA</span>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Full marketplace search and filtering coming soon. Vendor data will be
        synced from the vendor portal API.
      </p>
    </div>
  );
}
