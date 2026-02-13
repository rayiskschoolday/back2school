# SchoolDay Platform Hub

The front door for **SchoolDay** — the privacy-first platform for K-12 ed-tech.

Routes vendors, districts, and parents to their respective portals. Hosts centralized auth, the compliance marketplace, and marketing pages.

![Next.js](https://img.shields.io/badge/Next.js_14-black?logo=next.js) ![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwindcss&logoColor=white)

## Architecture

```
schoolday.app (this repo)
├── Landing page — 3 persona cards (vendor, district, parent)
├── Centralized auth — Keycloak SSO
├── Marketplace — Vendor browse, trust scores, district approval
├── Marketing — About, Privacy, Terms, Trust Center
└── Routes to:
    ├── vendor.schoolday.app    → EdTech Vendor Portal
    ├── districts.schoolday.app → District Admin Portal
    └── parents.schoolday.app   → Parent Portal (coming soon)
```

### Portal Routing

Portal links resolve automatically based on environment via `lib/config/domains.ts`:

| Persona | Production | Development |
|---------|-----------|-------------|
| Vendor | `vendor.schoolday.app` | `localhost:3001` |
| District | `districts.schoolday.app` | `localhost:3002` |
| Parent | `parents.schoolday.app` | `localhost:3003` |

### Auth Flow

All portals share a single login page hosted here:

```
User clicks "Sign In" → schoolday.app/login?portal=vendor
  → Keycloak SSO authentication
  → Redirect to correct portal dashboard
```

## Getting Started

```bash
npm install
npm run dev        # → http://localhost:3000
```

### Preview Gate

The site is gated behind magic links for pre-launch access. To access locally:

1. Visit `http://localhost:3000/p/demo` to set the preview cookie
2. You'll be redirected to the landing page

Manage preview codes at `http://localhost:3000/admin` (password: set via `ADMIN_PASSWORD` env var, defaults to `schoolday-admin` in dev).

### Running All Portals Side-by-Side

```bash
# Terminal 1: Platform hub (this repo)
npm run dev                                        # → localhost:3000

# Terminal 2: Vendor portal
cd ~/FerrariEdTechVendorPortal && npx next dev -p 3001  # → localhost:3001

# Terminal 3: District portal
cd ~/BPS && npx next dev -p 3002                        # → localhost:3002
```

### Dev Auth

In dev mode (no Keycloak), demo credentials are available on `/login`:

| Email | Role | Password |
|-------|------|----------|
| `demo@mathmaster.com` | Vendor | `demo123` |
| `admin@springfield.k12.us` | District | `demo123` |

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run typecheck` | TypeScript checks |
| `npm run lint` | ESLint |
| `npm test` | Run tests (Vitest) |

## Related Repos

| Repo | Role |
|------|------|
| **FerrariEdTechVendorPortal** | Vendor dashboard, onboarding, AI, rostering |
| **BPS** | District admin, compliance monitoring |
| **SD-Privacy-Gateway-POC** | PII tokenization sidecar |

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict)
- **Styling**: Tailwind CSS
- **Auth**: NextAuth v5 + Keycloak SSO
- **Fonts**: Poppins (headings), Roboto (body)
- **Brand**: Royal Blue `#484DE6`, Accent `#EA6A09`
