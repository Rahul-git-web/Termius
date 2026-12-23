# DigitalOcean Managed MySQL Setup & Security Guide

**Project**: Rahul Yadav — Full Stack Developer Portfolio
**Target Architecture**: Vercel Serverless (Frontend & API) + DigitalOcean Managed MySQL (Database)
**Database Engine**: MySQL 8.0 or 8.4 LTS
**ORM / Driver**: Prisma 7.10.1 with `@prisma/adapter-mariadb`

---

## 1. DigitalOcean Managed MySQL Cluster Creation

1. Log in to your [DigitalOcean Control Panel](https://cloud.digitalocean.com).
2. Click **Create** (top right) → **Databases**.
3. Configure database settings:
   - **Database Engine**: Select **MySQL 8** (or 8.4 LTS if available).
   - **Datacenter Region**: Choose a region geographically close to your primary audience and Vercel edge region (e.g. `BLR1` Bangalore, `FRA1` Frankfurt, or `NYC3` New York).
   - **Cluster Configuration**: Select **Basic Nodes** (1 vCPU, 1 GB RAM, 10 GB Storage). This plan supports ~25–50 concurrent connections, sufficient for portfolio traffic.
   - **Cluster Name**: Set to `rahul-yadav-portfolio-db`.
4. Click **Create Database Cluster**. Provisioning typically takes 3–5 minutes.

---

## 2. Recommended MySQL Engine Settings

Under your database cluster's **Settings** tab:

| Setting | Recommended Value | Explanation |
| :--- | :--- | :--- |
| **Character Set** | `utf8mb4` | Supports full Unicode, international names, and modern emojis. |
| **Collation** | `utf8mb4_unicode_ci` | Consistent sorting and comparison matching Prisma schema migrations. |
| **SQL Mode** | Default (includes `STRICT_TRANS_TABLES`, `NO_ENGINE_SUBSTITUTION`) | Enforces data integrity on inserts and updates. |
| **Connection Timeout** | Default (`interactive_timeout: 28800`, `wait_timeout: 28800`) | Managed by DigitalOcean. Idle connections are cleanly recycled. |

---

## 3. Strict TLS & CA Certificate Setup

DigitalOcean Managed MySQL **mandates TLS/SSL** for all external public connections. The database leaf certificate is signed by DigitalOcean's internal cluster Certificate Authority.

### Step 3.1: Download Cluster CA Certificate
1. In the DigitalOcean cluster dashboard under **Overview** → **Connection Details**:
2. Set the connection mode dropdown to **Public Network**.
3. Click **Download CA Certificate** to save `ca-certificate.crt`.

### Step 3.2: Configure CA Validation
Strict server certificate validation is mandatory (`rejectUnauthorized: true`). **Never disable certificate validation or use `rejectUnauthorized: false`.**

You have two secure options to supply the CA certificate:

#### Option A: Environment Variable (Recommended for Vercel)
Open `ca-certificate.crt` in a text editor, copy the raw PEM string, and set it as an environment variable in Vercel:

```bash
DATABASE_CA_CERT="-----BEGIN CERTIFICATE-----\nMIID...[CERTIFICATE DATA]...==\n-----END CERTIFICATE-----"
```
[src/lib/prisma.ts](file:///C:/Users/ashis/OneDrive/Desktop/drought/space-explorer/src/lib/prisma.ts) will automatically detect `DATABASE_CA_CERT` and attach it to the MariaDB driver adapter with `rejectUnauthorized: true`.

#### Option B: Node.js Extra CA Flag
If running via a container or server, supply the certificate path to Node.js:
```bash
NODE_EXTRA_CA_CERTS="/path/to/ca-certificate.crt"
```

---

## 4. Trusted Network & Access Configuration

1. In the cluster **Settings** tab under **Trusted Sources**:
   - DigitalOcean allows restricting incoming traffic to specific droplet IPs, Kubernetes clusters, or external IP addresses.
2. **Important for Vercel Serverless Functions**:
   - Vercel's serverless functions execute on dynamic, pooled IP ranges across AWS regions without static IP addresses (unless using Vercel Secure Compute).
   - If you add a single static IP under Trusted Sources, Vercel functions will be **blocked** from reaching MySQL.
   - **Recommended Security Baseline**:
     1. Leave **Trusted Sources** open to external traffic on the cluster's public port (e.g. `25060`).
     2. Require strict **TLS encrypted connections** (`sslaccept=strict`).
     3. Enforce a strong 32+ character random password for the application user.
     4. Do not use the `doadmin` superuser for application runtime.

---

## 5. Database User & Permissions Setup

1. Under the **Users & Databases** tab:
2. **Create Database**:
   - Database Name: `space_explorer`
3. **Create Dedicated Application User**:
   - Username: `space_explorer_app`
   - Password: Click **Generate Password** (save securely).
4. DigitalOcean automatically grants `space_explorer_app` full operational permissions (`SELECT, INSERT, UPDATE, DELETE, CREATE, DROP, INDEX, ALTER, REFERENCES`) on `space_explorer`.
5. **Security Rule**: Never configure your application to use the administrative `doadmin` user in Vercel.

---

## 6. Environment Variable Configuration

Format your production `DATABASE_URL` using the connection details from DigitalOcean:

```bash
# Production Connection String (Public Network + Strict SSL)
DATABASE_URL="mysql://space_explorer_app:YOUR_STRONG_PASSWORD@your-cluster-do-user-xxxxxx.b.db.ondigitalocean.com:25060/space_explorer?sslaccept=strict"

# Cluster CA Certificate (Optional if system root trust is used; required for DO private CA)
DATABASE_CA_CERT="-----BEGIN CERTIFICATE-----\nMIID...==\n-----END CERTIFICATE-----"

# Next.js Session Secret (Min 32 characters)
AUTH_SECRET="your-secure-random-32-character-secret"

# Canonical Production URL (Configure once your custom domain is active)
NEXT_PUBLIC_SITE_URL="https://your-custom-domain.com"
NEXT_PUBLIC_APP_URL="https://your-custom-domain.com"
```

---

## 7. Migration Safety Checklist (Non-Destructive)

Before executing migrations on the cloud database, complete this checklist:

- [ ] Target database name confirmed as `space_explorer` (not a system or shared database).
- [ ] DigitalOcean cluster has automated daily backups active.
- [ ] Manual pre-migration snapshot taken in the DigitalOcean console.
- [ ] Migration SQL files reviewed:
  - `prisma/migrations/20261123114500_init/migration.sql` (Creates 7 tables with foreign keys)
  - `prisma/migrations/20261123153000_add_contact_messages/migration.sql` (Creates contact_messages table)
  - Zero `DROP TABLE`, `DROP COLUMN`, or `TRUNCATE` statements exist.
- [ ] Execute migration using non-destructive deploy command:
  ```bash
  # Execute only when authorized:
  npx prisma migrate deploy
  ```
- [ ] Verify migration status:
  ```bash
  npx prisma migrate status
  # Output must show: "Database schema is up to date! 2 migrations found"
  ```

---

## 8. Data Seeding Checklist (Idempotent)

Once tables are verified, populate the verified static cosmic datasets:

- [ ] Confirm `prisma/seed.ts` is configured with `upsert` operations (idempotent).
- [ ] Confirm no user accounts or test credentials are in `prisma/seed.ts` (none exist).
- [ ] Confirm `contact_messages` table is untouched by the seed script.
- [ ] Run seed script:
  ```bash
  # Execute only when authorized:
  npm run db:seed
  ```
- [ ] Verify final counts in database:
  - Planets: 8
  - Galaxies: 8
  - Space Missions: 12
  - Astronaut Profiles: 10
  - Astronaut Missions: 13

---

## 9. Backup & Recovery Procedure

### Automated Backups
- DigitalOcean automatically captures full daily cluster snapshots.
- Point-in-time recovery (PITR) is available up to 7 days into the past.

### Creating an On-Demand Backup
1. In DigitalOcean, navigate to your cluster → **Settings**.
2. Under **Backups**, click **Restore from Backup** or create an on-demand snapshot.

### Disaster Recovery Procedure
If schema corruption occurs during maintenance:
1. Go to cluster **Settings** → **Backups**.
2. Select **Restore to a new cluster** specifying the exact timestamp prior to maintenance.
3. Once the restored cluster is active, update the `DATABASE_URL` in Vercel to point to the restored cluster host.
4. Redeploy Vercel with zero code changes.

---

## 10. Vercel Integration Checklist

- [ ] Environment variables configured in Vercel Dashboard (Production & Preview).
- [ ] `connectionLimit: 2` serverless adaptive pool verified in `src/lib/prisma.ts`.
- [ ] `postinstall: "prisma generate"` verified in `package.json`.
- [ ] Static prerendering independence confirmed (73 pages build without live database).
- [ ] WorkComposer verified as Project #1 in all views.
- [ ] All 7 portfolio projects verified.
- [ ] Background music ambient soundscapes and floating controls verified.
- [ ] Contact API `POST /api/contact` validated with honeypot and duplicate detection.
- [ ] `GET /api/contact` returns HTTP 405 Method Not Allowed.
