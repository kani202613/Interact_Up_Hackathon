# Deployment & Production Guide (`DEPLOYMENT.md`)

## 1. Prerequisites
- Node.js `>= 20.x` (tested on Node `v26.8.2`, npm `11.19.1`)
- Optional for production managed database: Supabase / PostgreSQL project
- Optional for LLM enhancement: Google Gemini API key (`GEMINI_API_KEY`)

---

## 2. Deploying to Vercel (Recommended)

1. Push the `interactup-nexus` directory to a GitHub repository.
2. Import the repository in [Vercel](https://vercel.com/new) (framework preset: **Next.js**, root directory `./`). `vercel.json` is pre-configured.
3. Configure Environment Variables in Vercel Project Settings (see `.env.example`):
   - `AUTH_SECRET` *(required in production)*: 32+ character random secret for signing HTTP-only session cookies.
   - `NEXT_PUBLIC_SITE_URL`: `https://www.interactup.in`
   - `GEMINI_API_KEY` *(optional)*: Enables live Gemini API responses inside `/api/assistant`. When omitted, InteractUp AI runs using the deterministic grounded knowledge engine (`src/lib/knowledge.ts`).
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `DATABASE_URL` *(optional)*: Connect when switching from local `.data/interactup-db.json` persistence to multi-instance cloud PostgreSQL.
4. Deploy. Vercel automatically serves static assets, Server Components, API Route Handlers, `/sitemap.xml`, `/robots.txt`, and HTTP security headers (`next.config.ts`).

---

## 3. Production Persistence Note (Important)

By default, InteractUp Nexus persists mutations (new accounts, applications, event seats, Growth Passport milestones, Stage Readiness diagnostics, partnerships, and admin updates) to `.data/interactup-db.json` with an in-process async write queue (`src/lib/db.ts`).

- On **single-node / VM / Docker / local Node** deployments (`npm run build && npm start`), persistence survives restarts cleanly.
- On **ephemeral serverless platforms (like Vercel)**, local `.data/` files are ephemeral across cold starts; connect **Supabase PostgreSQL** before production launch so user records persist across serverless invocations.

---

## 4. Verification Commands

```bash
npm run typecheck
npm run test
npm run lint
npm run build
npm run start
```
