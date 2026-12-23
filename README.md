# Rahul Yadav — Full Stack Developer Portfolio

> Modern, high-performance developer portfolio showcasing full-stack web applications, component-driven responsive interfaces, production REST APIs, relational database architecture, and ambient background music.

---

## 1. Project Overview

This portfolio is an enterprise-grade showcase engineered with **Next.js 16**, **React 19**, **TypeScript 5**, and **Tailwind CSS v4**, backed by **MySQL 8.4 LTS** through **Prisma ORM 7** (`@prisma/adapter-mariadb`) and secured with **Upstash Redis** distributed rate limiting.

### Key Portfolio Highlights
* **WorkComposer Positioned as Project #1**: Premier productivity application showcased prominently.
* **All 7 Projects Fully Documented**: Comprehensive specifications, problem breakdowns, architectural highlights, and tech stacks.
* **Kanha Ji Krishna Flute Background Music**: Peaceful ambient Indian bamboo flute instrumental playing continuously across all pages via a lightweight singleton manager and minimal floating toggle icon.
* **Hardened Contact Form System**: Fully integrated with MySQL storage, Honeypot bot protection (silent HTTP 200 discard), 60-second duplicate submission rejection (HTTP 429), strict Zod schema validation (HTTP 400), and distributed abuse protection (HTTP 503 fail-closed).
* **Responsive Cosmic Design System**: Deep space aesthetic with starfield canvas, glassmorphic UI components, and fluid responsiveness across Mobile (375px), Tablet (768px), and Desktop (1440px).

---

## 2. Featured Portfolio Projects

### 1. WorkComposer (Project #1 — Featured)
* **Category:** Full Stack / Web Application
* **Description:** A modern web application focused on organizing work and improving daily productivity through an intuitive structured interface.
* **Accent Color:** Indigo

### 2. Space Explorer
* **Category:** Full Stack / Relational Database Platform
* **Technologies:** Next.js 16, React 19, TypeScript, Tailwind CSS v4, MySQL 8.4, Prisma ORM 7, REST APIs
* **Description:** Astronomical exploration platform featuring interactive solar system planetary metrics, deep space galaxy catalogs, historical mission timelines, astronaut directories, and production REST APIs with strict input whitelisting.
* **Accent Color:** Cyan

### 3. HeyGen / Video AI Tools
* **Category:** AI & Integration
* **Technologies:** React, Next.js, TypeScript, Video AI APIs, Tailwind CSS
* **Description:** AI-driven video synthesis workflows and synthetic avatar generation interface connecting generative media APIs with interactive frontend dashboard controls, asynchronous polling progress bars, and media previews.
* **Accent Color:** Purple

### 4. Butterfly World
* **Category:** Frontend / Interactive Realm
* **Technologies:** React, Next.js, TypeScript, Tailwind CSS, CSS Animations, HTML5 Canvas
* **Description:** Interactive fantasy web experience featuring dynamic day/night atmospheric lighting transitions, narrative character interaction states, and 60fps canvas particle systems.
* **Accent Color:** Emerald

### 5. Notes App
* **Category:** Frontend / Productivity
* **Technologies:** React, TypeScript, Tailwind CSS, LocalStorage API, Lucide Icons
* **Description:** Fast, offline-first note-taking application featuring category tagging, pin-to-top prioritization, instant real-time keyword search, and browser LocalStorage synchronization.
* **Accent Color:** Indigo

### 6. Notepad App
* **Category:** Web App / Scratchpad Editor
* **Technologies:** JavaScript, React, TypeScript, Tailwind CSS, LocalStorage API
* **Description:** Distraction-free browser text editor with real-time word counting, character metrics, continuous LocalStorage autosave, and client-side multi-format file export (.txt, .md).
* **Accent Color:** Cyan

### 7. Sahayak AI
* **Category:** AI & Integration / Assistant
* **Technologies:** Next.js, React, TypeScript, Tailwind CSS
* **Description:** Intelligent virtual assistant web application featuring conversational interaction, prompt templates for everyday workflows, multilingual text processing, and clean markdown rendering.
* **Accent Color:** Purple

---

## 3. Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend Framework** | [Next.js 16.4.6](https://nextjs.org/) (App Router, Webpack build, Partial Prerendering) |
| **UI Library** | [React 19.3.0](https://react.dev/) (React Server Components, Suspense boundaries) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) (Strict mode, full type-safety) |
| **Runtime Target** | [Node.js 22 LTS / 24 LTS](https://nodejs.org/) (`>= 22.0.0`) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) (CSS variables, glassmorphic tokens) |
| **Icons & Media** | [Lucide React](https://lucide.dev/), HTML5 Audio API, Canvas particle engine |
| **Database & ORM** | [MySQL 8.4 LTS](https://www.mysql.com/) via [Prisma ORM 7.10.1](https://www.prisma.io/) (`@prisma/adapter-mariadb`) |
| **Distributed Rate Limiting** | [Upstash Redis REST](https://upstash.com/) (`@upstash/ratelimit` & `@upstash/redis`) |
| **Data Validation** | [Zod 4.6.7](https://zod.dev/) (Request payload validation and error reporting) |
| **Deployment Target** | [Vercel Serverless Platform](https://vercel.com/) |

---

## 4. Background Music System

The portfolio includes an ambient Krishna flute background music system designed for minimal visual intrusion and optimal visitor experience:

* **Audio Track**: *Relaxing Krishna Flute Music (Deep Sleep / Meditation Music)* (`/audio/krishna-flute.mp3`).
* **License**: Pixabay Content License (Free for commercial and personal website use; see [`docs/AUDIO_LICENSE.md`](./docs/AUDIO_LICENSE.md)).
* **Single Instance (Singleton)**: A persistent `HTMLAudioElement` maintained across the entire session.
* **Continuous Playback**: The music plays continuously across all page routes (`/`, `/about`, `/projects/*`, `/experience`, `/contact`) without restarting on internal Next.js client-side navigation.
* **Autoplay & Fallback**: Automatically attempts playback upon site entry; seamlessly falls back to the user's first click or touch interaction if the browser's autoplay policy prevents unmuted sound.
* **Default Settings**: Volume preset to **25%** (`0.25`) with continuous loop enabled (`loop = true`).
* **Minimal Floating Toggle Icon**:
  * Fixed circular button at bottom-right corner (`fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40`).
  * **Music ON**: Music note icon, soft purple glow (`shadow-[0_0_20px_rgba(168,85,247,0.45)]`), and gentle pulse animation.
  * **Music OFF**: Muted speaker icon, neutral slate style, no animation.
  * User preference is persisted in `localStorage` (`portfolio_music_enabled`).
  * Audio stops cleanly when the visitor navigates away or closes the tab.

---

## 5. Local Installation & Development

### Prerequisites
* **Node.js**: `>= 22.0.0` (LTS recommended)
* **npm**: `>= 10.0.0`
* **MySQL**: Local MySQL 8.0/8.4 instance running on `localhost:3306`

### 1. Clone & Install Dependencies
```bash
# Clone the repository
git clone <REPOSITORY_URL>
cd space-explorer

# Install dependencies (runs postinstall prisma generate automatically)
npm install
```

### 2. Environment Configuration
Create a local `.env.local` file by copying the template:
```bash
cp .env.example .env.local
```

Configure your local database credentials in `.env.local`:
```env
DATABASE_URL="mysql://space_explorer_app:local_password@localhost:3306/space_explorer"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NODE_ENV="development"
```

### 3. Database Migration & Seeding
```bash
# Verify connection to local MySQL server
npm run db:verify

# Apply migrations non-destructively
npx prisma migrate deploy

# Seed initial datasets
npm run db:seed

# Verify Prisma schema and records
npm run prisma:verify
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 6. Production Build & Verification

```bash
# 1. Validate Prisma schema integrity
npx prisma validate

# 2. Check local database connection
npm run db:verify

# 3. Run ESLint code quality checks
npm run lint

# 4. Compile optimized production Webpack build (73/73 pages)
npm run build

# 5. Run contact API security & rate limiting test suite
node scripts/test-contact-security.mjs

# 6. Run contact system functional & database verification
node scripts/test-contact-system.mjs

# 7. Run route integrity test across all portfolio and API endpoints
node scripts/test-portfolio-routes.mjs

# 8. Run real browser audio verification via Chrome DevTools Protocol (CDP)
node scripts/test-audio-experience.mjs
```

---

## 7. Environment Variables Reference

| Variable | Scope | Required | Purpose |
| :--- | :--- | :---: | :--- |
| `DATABASE_URL` | Server-only secret | **YES** | MySQL connection string (`mysql://user:pass@host:port/db?sslaccept=strict`). |
| `DATABASE_CA_CERT` | Server-only secret | **YES (Cloud)** | DigitalOcean Managed MySQL CA certificate string for TLS validation. |
| `DATABASE_REQUIRE_CA` | Server-only config | Optional | Terminates connection if CA cert is missing when `"true"`. |
| `UPSTASH_REDIS_REST_URL` | Server-only secret | **YES (Prod)** | Upstash Redis REST URL for distributed sliding-window rate limiting. |
| `UPSTASH_REDIS_REST_TOKEN` | Server-only secret | **YES (Prod)** | Upstash Redis REST API authorization token. |
| `NEXT_PUBLIC_SITE_URL` | Public config | **YES (Prod)** | Canonical domain (`https://rahulyadav.dev`) for OpenGraph and SEO metadata. |

---

## 8. Deployment Status

* **Local Development**: **COMPLETE** (All pages, APIs, database, and background audio verified on `http://localhost:3000`).
* **GitHub Readiness**: **READY** (Clean Git working tree, zero secrets staged, engines locked to Node.js `>= 22.0.0`).
* **Cloud Deployment Readiness**: **READY FOR PROVISIONING** (Pre-deployment blueprints documented in `docs/`).

For cloud deployment documentation:
* [`docs/AUDIO_LICENSE.md`](./docs/AUDIO_LICENSE.md) — Background audio licensing details
* [`docs/PHASE_6A_DEPLOYMENT_READINESS.md`](./docs/PHASE_6A_DEPLOYMENT_READINESS.md) — Node.js & runtime audit
* [`docs/VERCEL_DEPLOYMENT_PLAN.md`](./docs/VERCEL_DEPLOYMENT_PLAN.md) — Vercel serverless deployment guide
* [`docs/DIGITALOCEAN_MYSQL_SETUP.md`](./docs/DIGITALOCEAN_MYSQL_SETUP.md) — Managed cloud database setup
* [`docs/FINAL_PROJECT_HANDOVER.md`](./docs/FINAL_PROJECT_HANDOVER.md) — Full handover report

---

## License

Private repository. All rights reserved &copy; Rahul Yadav.
