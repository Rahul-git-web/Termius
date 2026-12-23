# Vercel + Managed Cloud MySQL Pre-Deployment Plan

**Project**: Rahul Yadav — Full Stack Developer Portfolio
**Framework**: Next.js 16.4.6 (App Router, Turbopack, React 19)
**Database**: Managed Cloud MySQL 8.0/8.4
**ORM**: Prisma 7.10.1 (`@prisma/adapter-mariadb`)
**Deployment Target**: Vercel Serverless Edge Platform

---

## 1. Vercel Project Configuration

| Setting | Recommended Value | Notes |
| :--- | :--- | :--- |
| **Framework Preset** | Next.js | Automatically detects Next.js 16 App Router. |
| **Root Directory** | `./` (or `space-explorer` if subdirectory repo) | Set to directory containing `package.json`. |
| **Build Command** | `next build` (or `prisma generate && next build`) | `package.json` includes `postinstall: "prisma generate"`. |
| **Output Directory** | `.next` | Standard Next.js build output directory. |
| **Install Command** | `npm install` | Installs all dependencies. |
| **Node.js Version** | `22.x` | Matches `"engines": { "node": ">=22.0.0" }` (Active LTS). |

> [!NOTE]
> No custom `vercel.json` file is required. Next.js 16 and Vercel operate seamlessly with zero-config defaults.

---

## 2. Managed MySQL Provider Setup Steps (Recommended: DigitalOcean Managed MySQL)

### Step 2.1: Provision Database Cluster
1. Log in to the DigitalOcean Cloud Console.
2. Navigate to **Databases** → **Create Database Cluster**.
3. Choose **Datacenter Region** geographically closest to your primary visitors (e.g. `BLR1` Bangalore or `NYC3` New York).
4. Select **MySQL 8** (or 8.4 LTS).
5. Choose configuration: **Basic Node** (1 vCPU, 1 GB RAM, 10 GB SSD) — provides ~25–50 concurrent connections, sufficient for portfolio traffic.
6. Set Cluster Name: `rahul-yadav-portfolio-db`.
7. Click **Create Database Cluster**.

### Step 2.2: Create Dedicated Application User & Schema
1. Under **Users & Databases**:
   - Create Database: `space_explorer` (utf8mb4 / utf8mb4_unicode_ci).
   - Create User: `space_explorer_app` (generate a strong 32+ character random password).
2. Download the **CA Certificate** (`ca-certificate.crt`) or enable standard TLS mode.

### Step 2.3: Network Security (Trusted Sources)
- Because Vercel serverless functions execute on dynamic IP ranges across AWS regions, strict IP allowlisting requires:
  - **Standard**: Allow all incoming connections on port `3306` with **Enforce SSL/TLS strictly enabled** (`sslmode=REQUIRED`), protected by strong database credentials.
  - **Enterprise**: If Vercel Secure Compute is licensed, configure dedicated Vercel static egress IPs in DigitalOcean's **Trusted Sources**.

---

## 3. Production Environment Variables Checklist

Configure these variables in the **Vercel Project Dashboard** under **Settings** → **Environment Variables**:

| Variable Name | Environment | Example Value (DO NOT COPY) | Purpose |
| :--- | :--- | :--- | :--- |
| `DATABASE_URL` | Production & Preview | `mysql://user:pass@host:25060/space_explorer?sslaccept=strict` | Managed MySQL connection string. |
| `AUTH_SECRET` | Production & Preview | `openssl rand -base64 32` generated string | Next.js authentication secret. |
| `NEXT_PUBLIC_SITE_URL` | Production | `https://rahulyadav.com` (or `https://your-app.vercel.app`) | Canonical domain for SEO & Open Graph cards. |
| `NEXT_PUBLIC_APP_URL` | Production | `https://your-app.vercel.app` | Base origin for client routing. |
| `NODE_ENV` | Production | `production` | Enables production caching and error logging. |
| `UPSTASH_REDIS_REST_URL` | Production (Optional) | `https://...upstash.io` | Distributed rate limiting (if Upstash enabled). |
| `UPSTASH_REDIS_REST_TOKEN`| Production (Optional) | `AX7...` | Distributed rate limiting token. |

> [!CAUTION]
> Never commit real database passwords or secrets to Git. `.env.local` is gitignored.

---

## 4. Production Database Migration Procedure

All migrations must be executed **non-destructively** without dropping or resetting tables:

### Step 4.1: Run Non-Destructive Migrations
Execute from your secure local workstation pointing to the remote cloud database:

```bash
# Set production DATABASE_URL temporarily in shell session (do not hardcode in files)
$env:DATABASE_URL="mysql://space_explorer_app:SECRET@db-host:25060/space_explorer?sslaccept=strict"

# Validate schema compatibility
npx prisma validate

# Deploy migrations non-destructively
npx prisma migrate deploy

# Verify migration state
npx prisma migrate status
```

### Step 4.2: Seed Verified Static Datasets
Once tables are created on the production database, seed the verified cosmic datasets (Planets, Galaxies, Missions, Astronauts):

```bash
# Seed initial records from static data files
npm run db:seed
```

---

## 5. Serverless Connection Considerations & Pooling

### The Serverless Scaling Challenge
- In Vercel serverless functions, each concurrent HTTP request can spin up an isolated Node.js container instance.
- If 20 lambdas scale concurrently and each holds 10 connections, 200 connections will attempt to open to MySQL, resulting in `Error: Too many connections`.

### Implemented Solution in `src/lib/prisma.ts`
The application implements adaptive serverless pool sizing:
- When running on Vercel (`process.env.VERCEL` is detected): `connectionLimit` is set to **2 connections per lambda**.
- When running in local development or single-server containers: `connectionLimit` is set to **10–15 connections**.
- Warm lambdas reuse the `globalThis.prisma` client instance between invocations, minimizing cold-start overhead.

---

## 6. Rate Limiting & Proxy Security Requirements

### The Trusted Proxy Boundary
- Vercel terminates incoming client connections at its edge network and injects platform-controlled headers: `x-vercel-forwarded-for`, `x-real-ip`, and `x-forwarded-for`.
- `CF-Connecting-IP` is NOT inherently trusted on Vercel to prevent header spoofing from untrusted direct connections.
- In unverified direct environments, untrusted client headers are collapsed to prevent rotating fake IP headers from bypassing rate limits.

### Enforced Distributed Rate Limiting (Upstash Redis)
- Production serverless contact submissions strictly require Upstash distributed rate limiting (`@upstash/ratelimit`).
- If Redis is unconfigured or unreachable in production, the application **fails closed with HTTP 503** and **zero database writes**.
- While an edge WAF (Cloudflare or Vercel Firewall) provides valuable network-layer protection, it must **never** bypass application-level rate limiting.
- Local development automatically retains an in-memory sliding window fallback.

---

## 7. HTTPS / TLS & Network Security

- **Frontend & APIs**: Vercel automatically provisions and renews SSL/TLS certificates via Let's Encrypt for all `*.vercel.app` domains and custom domains.
- **Database Connection**: `src/lib/prisma.ts` automatically detects `sslaccept=strict` or `ssl=true` query parameters and configures TLS on the `@prisma/adapter-mariadb` connection factory.

---

## 8. Backup & Rollback Strategy

1. **Database Backups**:
   - DigitalOcean Managed MySQL automatically performs full daily snapshots and maintains a 7-day point-in-time recovery window (PITR).
   - Manual snapshot: Take a snapshot in the cloud console before major updates.
2. **Instant Vercel Rollback**:
   - If an unexpected regression occurs in production, navigate to **Deployments** in the Vercel dashboard and click **Instant Rollback** to redeploy the previous passing build in under 5 seconds.

---

## 9. Domain & DNS Configuration

1. In the Vercel dashboard, navigate to **Settings** → **Domains**.
2. Add your custom domain (e.g. `rahulyadav.com` and `www.rahulyadav.com`).
3. In your DNS registrar (e.g. Cloudflare, Namecheap):
   - For Root Domain (`@`): Add `A` record pointing to `76.76.21.21`.
   - For Subdomain (`www`): Add `CNAME` record pointing to `cname.vercel-dns.com`.
4. Update `NEXT_PUBLIC_SITE_URL="https://rahulyadav.com"` in Vercel Environment Variables.

---

## 10. Post-Deployment Smoke Test Checklist

Once deployed to Vercel, verify:
- [ ] Root route (`/`) loads with cosmic theme and starfield animation.
- [ ] WorkComposer is displayed as **Project #1** in hero and projects catalog.
- [ ] All 7 portfolio project pages load with accurate descriptions.
- [ ] Ambient background music starts upon clicking "Explore Project" on WorkComposer and Space Explorer.
- [ ] Floating music controller allows Play, Pause, Mute, and Volume adjustment.
- [ ] Music stops and cleans up immediately upon navigating back to `/projects` or `/`.
- [ ] Contact form loads within `<Suspense>` boundary and accepts valid message submission.
- [ ] Submitted contact message is stored with status `UNREAD` in production `contact_messages` table.
- [ ] Honeypot anti-spam silently drops bot submissions with HTTP 200 and zero database writes.
- [ ] Duplicate submissions within 60 seconds return HTTP 429.
- [ ] `GET /api/contact` returns HTTP 405 Method Not Allowed.
- [ ] Preserved Space Explorer APIs (`/api/planets`, `/api/galaxies`, `/api/missions`, `/api/astronauts`) return valid JSON envelopes.
