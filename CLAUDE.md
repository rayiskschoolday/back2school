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
  layout.tsx                  # Root layout (Poppins + Roboto fonts)
  globals.css                 # Tailwind + CSS custom properties
  /(auth)
    /login/page.tsx           # Centralized Keycloak login
  /(marketing)
    layout.tsx                # Marketing shell (header + footer)
    /about, /privacy, /terms, /trust
  /marketplace
    layout.tsx                # Marketplace shell
    page.tsx                  # Browse vendors
  /api
    /health/route.ts          # Health check

/components/                  # (add as needed)
/lib/config/                  # SSOT configs (brand, personas, domains)
/public/                      # Logos, favicon
```

---

## Development

```bash
npm install
npm run dev                   # http://localhost:3000

# Run alongside vendor portal:
# Terminal 1: cd back2school && npm run dev          (port 3000)
# Terminal 2: cd FerrariEdTechVendorPortal && npm run dev -- -p 3001
```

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
