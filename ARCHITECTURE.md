# System Architecture & Technical Design (`ARCHITECTURE.md`)

## 1. Architectural Overview

InteractUp Nexus uses a **full-stack Next.js App Router (TypeScript)** architecture combining Server Components for fast, SEO-indexed initial rendering with secure API Route Handlers, HTTP-only signed session authentication, and an atomic file-backed persistence layer (with clean PostgreSQL/Supabase migration readiness).

```mermaid
flowchart TD
    U["Youth / Mentor / Partner / Admin Browser"] -->|"HTTPS / Responsive UI"| NX["Next.js 15 App Router"]
    NX -->|"SSR / RSC"| PG["25+ Dedicated Routes (/opportunities, /booth, /passport, /admin, ...)"]
    NX -->|"REST JSON"| API["API Route Handlers (/api/*)"]
    API -->|"Auth & RBAC"| SEC["HMAC-SHA256 HTTP-Only Cookies + crypto.scrypt + Rate Limiter"]
    API -->|"AI Pathfinder"| AI["Server-Side Grounded Engine (Gemini API + Deterministic Fallback)"]
    API -->|"Atomic R/W Mutex"| DB[("Persistent Store .data/interactup-db.json / Supabase PostgreSQL Ready")]
```

---

## 2. User Journey Flow (Voice-to-Passport Loop)

```mermaid
flowchart LR
    V["1. Discover (/ or /opportunities)"] -->|"30s Anxiety Check"| B["2. Stage Readiness Studio (/booth)"]
    B -->|"Web Audio / Text Rehearsal"| D["3. Acoustic & Structure Diagnostic"]
    D -->|"Readiness >= 60"| P["4. Mints IUP-STG Credential in Growth Passport (/passport)"]
    D -->|"AI Fit Explanation"| O["5. Apply to Fluency / 50k Sprint / Summit (/opportunities)"]
    O -->|"Admin Verification"| A["6. Tracked Status & Official IUP-VER Credential (/dashboard & /admin)"]
```

---

## 3. Database & Domain Schema (`src/lib/types.ts`)

```mermaid
erDiagram
    USER ||--o{ APPLICATION : submits
    USER ||--o{ EVENT_REGISTRATION : holds
    USER ||--o{ PASSPORT_MILESTONE : owns
    USER ||--o{ SPEECH_DIAGNOSTIC : records
    OPPORTUNITY ||--o{ APPLICATION : receives
    EVENT ||--o{ EVENT_REGISTRATION : issues
    USER ||--o{ COMMUNITY_REPORT : files
```

### Key Entities & Security Boundaries
- **`users`**: Stores salted `scrypt` `passwordHash`, `role` (`member | mentor | partner | admin`), `publicProfileConsent` (defaults opt-in configurable; community API filters strictly on `publicProfileConsent === true`), `bookmarks`, `savedEvents`, `skills`, `interests`, and `passportCode`. `toPublicUser()` strips `passwordHash` before any serialization.
- **`opportunities` & `applications`**: Native application tracking (`submitted | under-review | accepted | waitlisted`) replacing external Google Forms.
- **`events` & `registrations`**: Seat tracking, confirmation ticket codes (`IUP-EVT-2026-...`), and dynamic RFC 5545 `.ics` export.
- **`milestones` & `diagnostics`**: Strict separation of `verificationStatus: "verified"` (`IUP-VER-...`, `IUP-STG-...`) from `"self-reported"` (`SELF-LOG-...`).
- **`partnerships`**: Institutional proposals and University Immersion estimates with public reference tracking (`IUP-PRT-2026-...`).
- **`reports` & `contacts`**: Community safety reports and contact inquiries accessible only to `admin` role.

---

## 4. Security & Privacy Controls

1. **Zero Secret Exposure**: `AUTH_SECRET`, `GEMINI_API_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` are read exclusively on the server (`src/lib/security.ts`, `src/lib/knowledge.ts`).
2. **Authentication & RBAC**: Password hashing via `crypto.scryptSync` with 16-byte random salt + `crypto.timingSafeEqual`; session tokens signed via HMAC-SHA256 stored in `HttpOnly`, `SameSite=Lax` cookies; `requireRole(["admin"])` guards `/api/admin`, opportunity creation, event creation, and milestone verification.
3. **Input Validation & Rate Limiting**: Sliding-window per-IP rate limiting (`checkRateLimit`) on login, registration, applications, event registration, partnerships, contact, reports, and AI assistant routes; HTML angle-bracket stripping (`sanitizeText`) and email validation (`isValidEmail`).
4. **HTTP Security Headers (`next.config.ts`)**: `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy: microphone=(self)`.

---

## 5. Supabase / PostgreSQL Migration Path

Local development and zero-credential hackathon judging work out-of-the-box via `.data/interactup-db.json` (using an async write queue + atomic rename in `src/lib/db.ts`). To switch to managed Supabase PostgreSQL in production, mirror the entities in `src/lib/types.ts` as Postgres tables with Row-Level Security (RLS) policies enforcing `auth.uid() = user_id` for personal records and `role = 'admin'` for verification mutations, and swap `readDb`/`updateDb` implementations to `@supabase/supabase-js` or Prisma.
