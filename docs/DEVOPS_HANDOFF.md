# DevOps Handoff: back2school Platform Hub

## Overview

back2school is the SchoolDay platform front door. It needs to run at `schoolday.app` and route authenticated users to the correct portal subdomain.

```
schoolday.app              → back2school (this repo)
vendor.schoolday.app       → FerrariEdTechVendorPortal
districts.schoolday.app    → BPS
parents.schoolday.app      → Parent portal (future)
```

---

## 1. DNS Configuration

Create the following DNS records:

| Record | Type | Value | Notes |
|--------|------|-------|-------|
| `schoolday.app` | A / CNAME | → back2school deployment | Platform hub |
| `vendor.schoolday.app` | A / CNAME | → vendor portal deployment | Live now |
| `districts.schoolday.app` | A / CNAME | → BPS deployment | Ready |
| `parents.schoolday.app` | A / CNAME | → parent portal deployment | Future — can be a placeholder page |
| `auth.schoolday.app` | A / CNAME | → Keycloak server | SSO provider |

**Wildcard alternative**: `*.schoolday.app` CNAME to load balancer, then route based on Host header.

---

## 2. SSL / TLS

Each subdomain needs its own certificate, or use a wildcard cert:

- **Option A**: Wildcard cert for `*.schoolday.app` + `schoolday.app` (recommended)
- **Option B**: Individual certs via Let's Encrypt / ACM per subdomain

If using Cloudflare: enable proxying for all subdomains, set SSL to "Full (Strict)".

---

## 3. Reverse Proxy / Load Balancer

Route by Host header to the correct application:

```nginx
# Example nginx config

# Platform hub
server {
    server_name schoolday.app;
    location / {
        proxy_pass http://back2school:3000;
    }
}

# Vendor portal
server {
    server_name vendor.schoolday.app;
    location / {
        proxy_pass http://vendor-portal:3001;
    }
}

# District portal
server {
    server_name districts.schoolday.app;
    location / {
        proxy_pass http://bps:3002;
    }
}

# Keycloak
server {
    server_name auth.schoolday.app;
    location / {
        proxy_pass http://keycloak:8080;
    }
}
```

If using Vercel/Cloudflare Workers: configure project-level custom domains instead.

---

## 4. Keycloak Configuration

### Realm Setup

Single realm for all portals:

```
Realm name: schoolday
Realm display name: SchoolDay
Login theme: schoolday (custom branded)
```

### Clients

Create one OIDC client per application:

| Client ID | Root URL | Redirect URIs | Web Origins |
|-----------|----------|---------------|-------------|
| `back2school` | `https://schoolday.app` | `https://schoolday.app/*` | `https://schoolday.app` |
| `vendor-portal` | `https://vendor.schoolday.app` | `https://vendor.schoolday.app/*` | `https://vendor.schoolday.app` |
| `district-portal` | `https://districts.schoolday.app` | `https://districts.schoolday.app/*` | `https://districts.schoolday.app` |
| `parent-portal` | `https://parents.schoolday.app` | `https://parents.schoolday.app/*` | `https://parents.schoolday.app` |

### Client Settings (all clients)

```
Client authentication: ON
Authentication flow: Standard flow (Authorization Code)
Access type: confidential
Valid redirect URIs: https://{subdomain}/*
Web origins: https://{subdomain}
```

### SSO Cookie Domain

**Critical**: Set the Keycloak SSO cookie domain to `.schoolday.app` so sessions are shared across subdomains.

In Keycloak admin → Realm Settings → Sessions:
- SSO Session Idle: 8 hours
- SSO Session Max: 8 hours

The session cookie (`KEYCLOAK_SESSION`) must have `Domain=.schoolday.app` so all subdomains can read it.

### Realm Roles

```
vendor    — EdTech vendor users
district  — District admin users
parent    — Parent/guardian users
```

The back2school hub reads the user's realm role after login and redirects to the correct portal subdomain.

### Client Scopes

Default scopes for all clients:
- `openid`
- `profile`
- `email`
- `roles` (includes realm roles in the token)

---

## 5. Environment Variables

### back2school (.env.production)

```bash
NODE_ENV=production
PORT=3000

# Public URLs
NEXT_PUBLIC_HUB_DOMAIN=schoolday.app
NEXT_PUBLIC_VENDOR_DOMAIN=vendor.schoolday.app
NEXT_PUBLIC_DISTRICT_DOMAIN=districts.schoolday.app
NEXT_PUBLIC_PARENT_DOMAIN=parents.schoolday.app

# Auth
KEYCLOAK_ISSUER=https://auth.schoolday.app/realms/schoolday
KEYCLOAK_CLIENT_ID=back2school
KEYCLOAK_CLIENT_SECRET=<from Keycloak admin>
AUTH_SECRET=<openssl rand -base64 32>

# Optional
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

### Vendor portal (.env.production — new vars to add)

```bash
# Add these to existing env
KEYCLOAK_CLIENT_ID=vendor-portal        # Was: schoolday-vendor-portal
# KEYCLOAK_ISSUER and KEYCLOAK_CLIENT_SECRET stay the same
```

---

## 6. Docker / Container Configuration

### back2school Dockerfile

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

EXPOSE 3000
CMD ["node", "server.js"]
```

The `output: 'standalone'` in `next.config.mjs` produces a self-contained server.

### Docker Compose (all services)

```yaml
version: '3.8'

services:
  back2school:
    build: ./back2school
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - KEYCLOAK_ISSUER=http://keycloak:8080/realms/schoolday
      - KEYCLOAK_CLIENT_ID=back2school
      - KEYCLOAK_CLIENT_SECRET=${B2S_KEYCLOAK_SECRET}
      - AUTH_SECRET=${B2S_AUTH_SECRET}

  vendor-portal:
    build: ./FerrariEdTechVendorPortal
    ports:
      - "3001:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://schoolday:${DB_PASSWORD}@postgres:5432/schoolday
      - KEYCLOAK_ISSUER=http://keycloak:8080/realms/schoolday
      - KEYCLOAK_CLIENT_ID=vendor-portal
      - KEYCLOAK_CLIENT_SECRET=${VENDOR_KEYCLOAK_SECRET}

  keycloak:
    image: quay.io/keycloak/keycloak:latest
    command: start
    ports:
      - "8080:8080"
    environment:
      - KC_DB=postgres
      - KC_DB_URL=jdbc:postgresql://postgres:5432/keycloak
      - KC_DB_USERNAME=keycloak
      - KC_DB_PASSWORD=${KC_DB_PASSWORD}
      - KC_HOSTNAME=auth.schoolday.app
      - KEYCLOAK_ADMIN=admin
      - KEYCLOAK_ADMIN_PASSWORD=${KC_ADMIN_PASSWORD}
```

---

## 7. CI/CD Pipeline

### GitHub Actions (back2school)

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run typecheck
      - run: npm run lint
      - run: npm test
      - run: npm run build
        env:
          AUTH_SECRET: ci-test-secret
```

### Deployment Trigger

Deploy back2school on push to `main`. Since it's a static-ish site with one dynamic route (`/api/auth`), it deploys fast.

---

## 8. CORS Configuration

Each portal needs to accept requests from the hub (for API calls if any):

```
Access-Control-Allow-Origin: https://schoolday.app
Access-Control-Allow-Credentials: true
```

The hub does NOT need CORS — it's the origin, not the consumer.

---

## 9. Health Checks

| Service | Endpoint | Expected |
|---------|----------|----------|
| back2school | `GET /api/health` | `{ "status": "ok", "service": "back2school" }` |
| Vendor portal | `GET /api/health` | `{ "status": "healthy" }` |
| Keycloak | `GET /realms/schoolday/.well-known/openid-configuration` | OIDC discovery document |

---

## 10. Verification Checklist

After deployment, verify:

- [ ] `schoolday.app` loads the landing page with 3 persona cards
- [ ] `schoolday.app/login` shows the login form
- [ ] Keycloak SSO login works and redirects to `vendor.schoolday.app/overview`
- [ ] `vendor.schoolday.app` loads the vendor dashboard (for authenticated users)
- [ ] `districts.schoolday.app` loads the BPS portal
- [ ] SSO session persists across subdomains (login on hub, navigate to vendor portal — still logged in)
- [ ] `/api/health` returns 200 on all services
- [ ] HTTPS works on all subdomains
- [ ] `schoolday.app/marketplace` loads the marketplace browse page
