# Test & Verification Report (`TEST_REPORT.md`)

**Verification Date:** December 1, 2026  
**Environment:** Windows · Node `v26.8.2` · npm `11.19.1` · Next.js `15.5.29` (Production Build `next start`)

---

## 1. Automated Checks (Run After Final Code Edit)

| Check | Command | Result | Observed Details |
|---|---|---|---|
| **TypeScript Typecheck** | `npm run typecheck` (`tsc --noEmit`) | **PASS** | Exit code `0`, zero type errors. |
| **Unit & Integration Tests** | `npm run test` (`vitest run`) | **PASS** | `1` test file, `6/6` tests passed (`2.68s`) covering `scrypt` password hashing, HMAC session signing/tamper rejection, XSS input sanitization, AI Opportunity Matcher scoring, grounded AI Assistant fallback without API key, and Committee privacy sanitization. |
| **ESLint** | `npm run lint` (`next lint`) | **PASS** | `✔ No ESLint warnings or errors`. |
| **Production Build** | `npm run build` (`next build`) | **PASS** | Compiled in `13.0s`, `47/47` static/dynamic routes generated. Shared First Load JS: `103 kB` (`/`: `118 kB`, `/opportunities`: `112 kB`, `/booth`: `116 kB`, `/passport`: `114 kB`). |

---

## 2. Production HTTP Route & RBAC Verification

Probed all **29 production endpoints** on the compiled `next start` server (`http://127.0.0.1:3001`):

- **All 29 routes returned HTTP `200`:** `/`, `/about`, `/programs`, `/opportunities`, `/events`, `/leadership`, `/entrepreneurship`, `/immersion`, `/summit`, `/impact`, `/community`, `/membership`, `/volunteer`, `/partners`, `/contact`, `/auth`, `/dashboard`, `/passport`, `/booth`, `/assistant`, `/admin`, `/privacy`, `/terms`, `/announcements`, `/gallery`, `/sitemap.xml`, `/robots.txt`, `/api/health`, `/api/events/evt-nexus-hackathon/ics`.
- **RBAC Security Probes:**
  - `GET /api/admin` (unauthenticated) -> **HTTP `401`**
  - `POST /api/opportunities` (unauthenticated) -> **HTTP `401`**

---

## 3. Live Browser End-to-End & Responsive QA

Tested across **Desktop (`1280×800`)**, **Tablet (`768×1024`)**, and **Mobile (`375×812`)** viewports against `http://localhost:3000`:

| Flow / Viewport | Result | Observed Evidence |
|---|---|---|
| **Desktop (`1280×800`) Homepage (`/`)** | **PASS** | HTTP `200`, `0` uncaught console errors, `0` failed API/asset requests, `512` DOM nodes (down from `3,590` on `interactup.in`), zero horizontal overflow (`1264.8px <= 1280px`). Live 3D Orbit labels (`Growth Passport`, `Fluency Chapters`, `30s Stage Studio`, `Connect Circles`, `Startup Launchpad`, `Delhi Immersion`) verified non-overlapping visually. |
| **Tablet (`768×1024`) & Mobile (`375×812`)** | **PASS** | Zero horizontal overflow (`752.8px <= 768px` on tablet; `360px <= 375px` on mobile), resolving the `750.4px` mobile overflow observed on `interactup.in`. |
| **Language, Theme & Inclusion Controls** | **PASS** | Verified `EN -> HI -> EN` switching (hero + all 6 homepage section headings translated cleanly to Hindi), `data-theme="dark"`/`"light"` switching, `Lite Mode`, and `Reduced Motion` toggles. |
| **Signature Innovation (`/auth` -> `/booth` -> `/passport`)** | **PASS** | Signed in as Demo Student (`aarav.demo@interactup.local`), submitted 30s Text Rehearsal on `/booth` (`POST /api/diagnostics` -> `201`), received `81/100` Readiness Report, minted `IUP-STG-2026-FA15F4` under Verified Credentials on `/passport`, and verified `IUP-VER-2026-FL14` via Public Credential Verifier (`GET /api/passport?verify=IUP-VER-2026-FL14` -> `200`). |
| **Opportunity Explorer (`/opportunities`)** | **PASS** | Displayed AI Fit Scores (`48%–99% MATCH`) with match reasons; submitted native application (`POST /api/applications` -> `201`), verified modal auto-closed, applicant count incremented (`310 -> 311`), and green confirmation banner rendered (`app-mx48bh8v`). |
| **Smart Events & `.ics` (`/events`)** | **PASS** | Verified 5 `.ics` calendar links, registered for *Collaborative Soft Skills & Business Casing Challenge* (`POST /api/events/register` -> `201`), issued Ticket `IUP-EVT-2026-DE0A28` (`84 -> 85/120` seats). |
| **InteractUp AI (`/assistant`)** | **PASS** | Grounded response in `grounded-fallback` mode explaining streak pause mechanics with citations (`/leadership`, `/passport`). |
| **Impact, Immersion, Community, Partners, About & Admin** | **PASS** | `/impact` rendered interactive 5-hub India & Global map (fixed legacy redirect bug); `/immersion` slider calculated `30 students × 4 days = ₹3,60,000`; `/partners` tracked `IUP-PRT-2026-NIMT` (`proposal-sent`); `/about` rendered all 14 Core Committee cards; `/admin` authenticated as `admin@interactup.local` (`GET /api/admin` -> `200`). |

---

## 4. Performance & Lighthouse Note

A standalone Lighthouse CLI run was not executed inside the Windows sandbox (Chromium headless telemetry was collected directly via the browser QA agent). Observed production metrics confirm:
- **Shared First Load JS:** `103 kB` (vs. `533 kB` combined `app.js` + `index.css` on `interactup.in`)
- **Initial DOM Size on `/`:** `512` nodes (vs. `3,590` nodes on `interactup.in`)
- **Console Errors:** `0` (vs. uncaught `ReferenceError: coEdPeers is not defined` on `interactup.in`)
- **Accessibility & SEO:** Explicit `<label>` associations across all forms, skip-to-content link, reduced-motion + low-bandwidth Lite Mode, semantic landmarks, dynamic `/sitemap.xml`, and `/robots.txt`.
