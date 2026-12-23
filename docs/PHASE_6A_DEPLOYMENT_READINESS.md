# Phase 6A: Vercel Deployment Readiness & Cloud Setup Checklist

**Project:** Rahul Yadav — Full Stack Developer Portfolio
**Framework:** Next.js 16.4.6 (App Router, Turbopack, React 19)
**Database:** Managed Cloud MySQL 8.0/8.4 (Prisma ORM 7.10.1 with `@prisma/adapter-mariadb`)
**Rate Limiting:** Upstash Redis REST (`@upstash/ratelimit` & `@upstash/redis`)
**Deployment Target:** Vercel Serverless Edge Platform
**Document Status:** Production Pre-Deployment Specification (Audit & Verification Only)

---

## 1. Readiness Summary

The application has been audited and hardened for production serverless execution on Vercel:
* **Node.js Runtime:** `"node": ">=22.0.0"` in `package.json`, targeting Vercel's Node.js 22.x Active LTS runtime.
* **Build System:** Next.js 16.4.6 Turbopack with Partial Prerendering (PPR) and Component Cache enabled. Zero build-time database or Redis connections required.
* **Database Driver Adapter:** `@prisma/adapter-mariadb` 7.10.1 with serverless pool throttling (2 connections per lambda on Vercel) and strict TLS verification (`rejectUnauthorized: true`).
* **Abuse Protection:** Server-side distributed rate limiting via Upstash Redis REST. Fails closed with HTTP 503 and zero database writes if Redis is missing or unreachable in production.
* **Spam & DoS Defenses:** Silent honeypot bot trap (HTTP 200), 60-second duplicate submission detection (HTTP 429), and strict Zod validation schema (HTTP 400).
* **Route Integrity:** All 22 portfolio and Space Explorer routes verified. WorkComposer strictly positioned as Project #1.
* **Audio Experience:** Reusable background audio with floating controls, 25% default volume, and navigation cleanup.

---

## 2. Git Security Checklist

| Check | Status | Verification Method |
| :--- | :---: | :--- |
| `.gitignore` covers all sensitive files | **PASS** | `.env*` (except `.env.example`), `*.pem`, `node_modules`, `/.next/`, `.vercel` ignored. |
| `.env.local` not tracked by Git | **PASS** | Confirmed uncommitted and ignored via `git status` and `git ls-files`. |
| Zero secrets in Git tracked files | **PASS** | `git ls-files` scanned for `.env`, `.pem`, `key`, `secret`, `password`: 0 matches. |
| Zero secrets in commit history | **PASS** | `git log -p -S` scanned for database passwords and user credentials: 0 matches. |
| No build artifacts or cache files | **PASS** | `.next/`, `dist/`, `.tsbuildinfo` excluded from tracking. |

> [!IMPORTANT]
> Never commit `.env.local`, production passwords, or API tokens to any Git branch. Production secrets must be entered directly in the Vercel Dashboard and kept in an encrypted password manager.

---

## 3. Vercel Configuration Checklist

| Configuration | Value | Details |
| :--- | :--- | :--- |
| **Framework Preset** | Next.js | Automatically detected by Vercel for Next.js 16 App Router. |
| **Root Directory** | `./` (or `space-explorer`) | Root directory containing `package.json`. |
| **Build Command** | `next build` | Runs Turbopack production compilation. |
| **Install Command** | `npm install` | Triggered automatically; `postinstall: "prisma generate"` generates Prisma Client. |
| **Output Directory** | `.next` | Default Next.js build output. |
| **Node.js Version** | `22.x` | Set under **Project Settings** → **General** → **Node.js Version** (Active LTS). |
| **Serverless Region** | `bom1` (Mumbai) or closest to DB | Minimizes network latency between Vercel lambdas and MySQL database. |

---

## 4. Cloud MySQL Checklist (DigitalOcean Managed MySQL)

| Step | Requirement | Implementation Details |
| :--- | :--- | :--- |
| **4.1 Region Selection** | `BLR1` (Bangalore) | Select datacenter closest to target users. Match Vercel serverless region where possible (`bom1`). |
| **4.2 Engine Version** | MySQL 8.0 or 8.4 LTS | Fully verified with Prisma 7 `@prisma/adapter-mariadb`. |
| **4.3 Node Sizing** | Basic (1 vCPU, 1 GB RAM, 10 GB SSD) | Supports ~25–50 concurrent connections; sufficient for portfolio traffic. |
| **4.4 Database Schema** | `space_explorer` | Character set: `utf8mb4`, Collation: `utf8mb4_unicode_ci`. |
| **4.5 Dedicated User** | `space_explorer_app` | Generate strong 32-character random password. Grant `ALL PRIVILEGES` on `space_explorer.*`. Never use `doadmin` in application code. |
| **4.6 TLS Certificate** | `ca-certificate.crt` | Download CA certificate from DigitalOcean console. Copy PEM string into `DATABASE_CA_CERT`. |
| **4.7 Connection Limits** | Pool throttling | `src/lib/prisma.ts` enforces `connectionLimit: 2` per serverless lambda when `process.env.VERCEL` is active. |
| **4.8 Network Security** | Port 3306 SSL Required | Require SSL (`sslmode=REQUIRED`). If Vercel Secure Compute is used, restrict to Vercel static egress IPs. |
| **4.9 Backups** | Automated daily + PITR | DigitalOcean provides 7-day Point-In-Time Recovery. Take manual snapshot before migrations. |

---

## 5. Upstash Redis Checklist (Distributed Rate Limiting)

| Step | Requirement | Implementation Details |
| :--- | :--- | :--- |
| **5.1 Account & Region** | Upstash Serverless Redis | Create database in region closest to Vercel (e.g. `ap-south-1` Mumbai). |
| **5.2 REST Endpoint** | `UPSTASH_REDIS_REST_URL` | Copy HTTPS endpoint from Upstash database details. |
| **5.3 REST Token** | `UPSTASH_REDIS_REST_TOKEN` | Copy Bearer token from Upstash database details. |
| **5.4 Rate Limiting Policy** | `slidingWindow(5, "10 m")` | Configured in `src/lib/rate-limiter.ts` under prefix `portfolio:contact`. |
| **5.5 Fail-Closed Safety** | HTTP 503 on outage | If Upstash is unreachable or unconfigured in production, contact API returns HTTP 503 with 0 DB writes. |
| **5.6 Lazy Initialization** | Zero build-time connections | `getDistributedLimiter()` only instantiates client on incoming requests; `next build` does not contact Redis. |

---

## 6. Environment Variables Checklist

Configure these variables in the **Vercel Project Dashboard** under **Settings** → **Environment Variables**:

| Variable Name | Type | Scope | Required? | Purpose & Details |
| :--- | :--- | :--- | :---: | :--- |
| `DATABASE_URL` | Secret | Server-only | **YES** | Production MySQL connection URL: `mysql://space_explorer_app:<PASS>@<HOST>:25060/space_explorer?sslaccept=strict`. |
| `DATABASE_CA_CERT` | Secret | Server-only | **YES** | Provider CA certificate PEM string from DigitalOcean. Supports raw newlines and escaped `\n`. |
| `DATABASE_REQUIRE_CA` | Config | Server-only | **Optional** | Set to `"true"` to enforce that connection aborts if CA certificate is missing. |
| `UPSTASH_REDIS_REST_URL` | Secret | Server-only | **YES** | Upstash Redis REST URL for distributed rate limiting in production serverless. |
| `UPSTASH_REDIS_REST_TOKEN`| Secret | Server-only | **YES** | Upstash Redis REST authentication token. |
| `NEXT_PUBLIC_SITE_URL` | Public | Client & Server | **YES** | Production domain (e.g. `https://rahulyadav.dev`). Used for SEO canonical `metadataBase` and Open Graph. |
| `TRUST_PROXY` | Config | Server-only | **Optional** | Automatically handled by Vercel edge. Leave unset or `"false"`. |

### Audited Non-Required Variables (Do NOT Configure as Required)
* `AUTH_SECRET`: **Not required**. Legacy placeholder from NextAuth template; no authentication routes or JWT sessions exist.
* `NEXT_PUBLIC_APP_URL`: **Not required**. Replaced by Next.js relative routing and `NEXT_PUBLIC_SITE_URL` for SEO.

---

## 7. Migration Safety Procedure

Execute from a secure operator workstation with network access to the remote database:

```bash
# 1. Set production connection string temporarily in shell (DO NOT hardcode in files)
$env:DATABASE_URL="mysql://space_explorer_app:<STRONG_PASSWORD>@<DB_HOST>:25060/space_explorer?sslaccept=strict"

# 2. Validate Prisma schema compatibility
npx prisma validate

# 3. Deploy migrations non-destructively (applies 2 migrations without resetting data)
npx prisma migrate deploy

# 4. Confirm migration state
npx prisma migrate status

# 5. Seed verified static datasets (Planets, Galaxies, Missions, Astronauts)
npm run db:seed
```

> [!CAUTION]
> Never execute `prisma migrate reset` or `prisma db push --force-reset` on production databases.

---

## 8. Deployment Sequence

1. **Step 1:** Provision DigitalOcean Managed MySQL cluster and download `ca-certificate.crt`.
2. **Step 2:** Execute non-destructive database migrations (`npx prisma migrate deploy`) and seed data (`npm run db:seed`).
3. **Step 3:** Provision Upstash Serverless Redis database and retrieve REST credentials.
4. **Step 4:** Push verified code to GitHub repository (private repository recommended).
5. **Step 5:** Connect GitHub repository to Vercel and configure Environment Variables (`DATABASE_URL`, `DATABASE_CA_CERT`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `NEXT_PUBLIC_SITE_URL`).
6. **Step 6:** Deploy application on Vercel.
7. **Step 7:** Run post-deployment smoke tests on the production URL:
   * Verify homepage renders with WorkComposer as Project #1.
   * Verify audio playback on WorkComposer and Space Explorer with navigation exit cleanup.
   * Submit valid contact form and verify record in production database.
   * Verify duplicate submission returns HTTP 429.
   * Verify honeypot bot submission returns HTTP 200 with 0 DB writes.
   * Verify `GET /api/contact` returns HTTP 405.

---

## 9. Rollback Plan

1. **Vercel Instant Rollback:**
   * If any runtime regression occurs, navigate to **Vercel Dashboard** &rarr; **Deployments**.
   * Click **Instant Rollback** on the previous passing deployment to switch production traffic in under 5 seconds.
2. **Database Rollback:**
   * Contact messages are additive (`contact_messages` table). Schema migrations are non-destructive and backward compatible with earlier code.
   * In case of data corruption, restore from DigitalOcean 7-day Point-In-Time Recovery (PITR) or pre-deployment manual snapshot.

---

## 10. Remaining Blockers

* **Cloud Resource Provisioning Required (Operator Phase):**
  1. DigitalOcean Managed MySQL cluster needs to be created by account owner.
  2. Upstash Redis database needs to be created by account owner.
  3. Production domain DNS records (`A` / `CNAME`) need to be mapped to Vercel.
* **Codebase Status:** **Zero local blockers.** All 8 verification and regression suites pass with exit code 0.
