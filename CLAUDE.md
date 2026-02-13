# CLAUDE.md - back2school (SchoolDay Platform Hub)

**The front door for SchoolDay.** Routes vendors, districts, and parents to their respective portals. Hosts the compliance marketplace, centralized auth, and marketing pages.

**Stack**: Next.js 14 (App Router) | TypeScript (strict) | Tailwind CSS

**Domain**: `schoolday.app` (production) | `localhost:3000` (development)

---

## Architecture

```
schoolday.app (this repo)
├── Landing page — 3 persona cards (vendor, district, parent)
├── Centralized auth — Keycloak SSO login
├── Marketplace — Vendor browse, trust scores, district approval
├── Marketing — About, Privacy, Terms, Trust Center
└── Routes to:
    ├── vendor.schoolday.app  (FerrariEdTechVendorPortal, port 3001)
    ├── districts.schoolday.app (BPS, port 3002)
    └── parents.schoolday.app (future parent repo, port 3003)
```

### Portal Routing

Cross-origin links to portal subdomains are resolved via `lib/config/domains.ts`:

```typescript
import { portalUrl } from '@/lib/config/domains';
portalUrl('vendor', '/start')  // → vendor.schoolday.app/start (prod)
                                // → localhost:3001/start (dev)
```

### Auth Flow

```
User clicks "Sign In" on any persona card
  → schoolday.app/login?portal=vendor|district|parent
  → Keycloak SSO authentication
  → Redirect to correct portal subdomain dashboard
```

---

## SSOT Configuration

| Config | Location |
|--------|----------|
| Brand tokens | `lib/config/brand.ts` |
| Persona definitions | `lib/config/personas.ts` |
| Portal domains | `lib/config/domains.ts` |

---

## File Structure

```
/app
  page.tsx                    # Landing page (3 persona cards)
  layout.tsx                  # Root layout (Poppins + Roboto, SessionProvider)
  globals.css                 # Tailwind + CSS custom properties
  /(auth)
    /login/page.tsx           # Centralized login (Keycloak + Google + dev credentials)
  /(marketing)
    layout.tsx                # Marketing shell (header + footer)
    /about, /privacy, /terms, /trust
  /marketplace
    layout.tsx                # Marketplace shell
    page.tsx                  # Browse vendors
  /api
    /auth/[...nextauth]       # NextAuth API routes (session, callback, CSRF)
    /health/route.ts          # Health check

/components/
  Providers.tsx               # SessionProvider wrapper
/lib/
  /auth/
    auth.ts                   # NextAuth instance (signIn, signOut, auth)
    auth.config.ts            # Providers, callbacks, portal redirect logic
  /config/
    brand.ts                  # Brand tokens (SSOT)
    personas.ts               # Persona cards (uses portalUrl)
    domains.ts                # Portal subdomain routing
/public/                      # Logos, favicon
/docs/
  DEVOPS_HANDOFF.md           # Infrastructure requirements for DevOps team
```

---

## Development

```bash
npm install
npm run dev                   # http://localhost:3000
```

### Running Side-by-Side (all portals)

```bash
# Terminal 1: Platform hub (this repo)
cd ~/back2school
npm run dev                                    # → localhost:3000

# Terminal 2: Vendor portal
cd ~/FerrariEdTechVendorPortal
npx next dev -p 3001                           # → localhost:3001

# Terminal 3: District portal (when needed)
cd ~/BPS
npx next dev -p 3002                           # → localhost:3002
```

**How it works**: `lib/config/domains.ts` detects `NODE_ENV=development` and routes
persona card "Get Started" links to `localhost:3001` (vendor), `localhost:3002` (district).
No code changes needed in the vendor portal — just start it on port 3001.

**Important**: Do NOT change the vendor portal's default port or code. The vendor portal
still runs on port 3000 for its own tests and E2E specs. Port 3001 is only for
side-by-side dev with back2school.

### Auth in Development

In dev mode (no Keycloak), a credentials form appears on `/login` with demo accounts:

| Email | Role | Password |
|-------|------|----------|
| `demo@mathmaster.com` | Vendor | `demo123` |
| `admin@springfield.k12.us` | District | `demo123` |

After login, NextAuth's redirect callback reads the `?portal=` param and redirects to
the correct portal's dashboard (e.g., `localhost:3001/overview` for vendors).

**Commands:**
```bash
npm run dev        # Dev server (port 3000)
npm run build      # Production build
npm run typecheck  # TypeScript checks
npm run lint       # ESLint
npm test           # Vitest
```

---

## SchoolDay Branding

Same brand tokens as the vendor portal — sourced from `lib/config/brand.ts`:

- **Primary**: Royal Blue `#484DE6` — buttons, links
- **Accent**: Christine `#EA6A09` — "Day" in logo (light bg), Jaffa `#F5842E` (dark bg)
- **Fonts**: Poppins (headings), Roboto (body)
- **Buttons**: Solid Royal Blue, pill shape (rounded-full)
- **Gradients (228deg)**: Decorative only, NOT primary buttons

---

## Relationship to Other Repos

| Repo | Owns | Consumes from back2school |
|------|------|---------------------------|
| **FerrariEdTechVendorPortal** | Vendor dashboard, onboarding, AI, rostering | Auth redirect, branding |
| **BPS** | District admin, compliance monitoring | Auth redirect, marketplace data |
| **SD-Privacy-Gateway-POC** | PII tokenization sidecar | Nothing (infrastructure layer) |
| **Parent repo** (future) | Parent consent, transparency | Auth redirect, branding |

---

## Important Notes

1. **This repo is the ONLY place the landing page lives** — vendor/district/parent repos redirect to their dashboards, not the landing page
2. **Login is centralized here** — all portals redirect to `schoolday.app/login` for Keycloak SSO
3. **Registration is per-portal** — each portal owns its own registration flow (different forms, different data)
4. **Marketplace is neutral ground** — not owned by vendor or district, lives here
5. **Keep brand.ts in sync** — until `@schoolday/brand` is extracted as a shared package
