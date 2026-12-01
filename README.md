# InteractUp Nexus — Next-Generation Youth Empowerment Ecosystem

> **Reimagine. Build. Compete.**  
> Built for the **InteractUp Nexus National Hackathon (Unstop)** — transforming [`interactup.in`](https://www.interactup.in/) from a static single-page brochure into a full-stack, accessible, verifiable youth leadership, stage readiness, and opportunity discovery platform.

---

## Key Capabilities Implemented

1. **Audit-Driven Architecture (Fixes All P0/P1 Faults on `interactup.in`)**
   - Eliminates the uncaught `ReferenceError: coEdPeers is not defined` runtime crash (`app.js:7581`).
   - Fixes the empty `#forms-portal-container` on initial `/` load and eliminates the `750.4px` horizontal overflow on `375×812` mobile viewports.
   - Replaces unauthenticated `/api/public-data` exposure (which leaked internal `demerits`, `warnings`, and `offerLetterRequests`) with strict role-based access control (`member`, `mentor`, `partner`, `admin`).
   - Fixes broken footer anchors, clipped sidebar labels, non-functional `/impact` route, and the clashing `immersion.html` `<iframe>`.

2. **Signature Innovation: The Voice-to-Passport Readiness Loop**
   - **30-Second Stage Readiness Studio (`/booth`):** Browser-native Web Audio API acoustic waveform visualizer + cadence/filler-word/structure analyzer, plus a zero-mic **Text Rehearsal Mode** fallback. Saves snapshots directly to the database and mints verifiable credentials.
   - **Youth Growth Passport (`/passport`):** Tracks verified InteractUp credentials (`IUP-VER-...`, `IUP-STG-...`) separately from self-reported goals (`SELF-LOG-...`), paired with a public **Credential Verifier** and JSON export.

3. **Core Ecosystem Workflows**
   - **AI Opportunity Explorer (`/opportunities`):** Explainable matching (fit score + "Why it fits you" reasoning), multi-facet search/filters, bookmarking, and native application tracking.
   - **Smart Event Management (`/events`):** Instant ticket confirmation (`IUP-EVT-2026-...`), capacity tracking, and RFC 5545 `.ics` calendar file downloads.
   - **InteractUp AI Pathfinder (`/assistant` & floating widget):** Grounded in verified InteractUp programs and Unstop competition data; uses Gemini API server-side when configured, with a zero-key deterministic grounded fallback.
   - **Unified University Immersion (`/immersion`) & Partner Portal (`/partners`):** Interactive 2–7 day Delhi cohort estimator (`₹3,000/student/day`) and tracked institutional proposals (`IUP-PRT-2026-...`).
   - **Consent-First Community Hub (`/community`):** Opt-in peer/mentor/teammate discovery, 3-question Circle Matchmaker quiz, and safety reporting routed to Admin moderation.
   - **Role-Protected Admin Console (`/admin`):** Live CMS for announcements, opportunities, events, application/partnership reviews, credential verification, and moderation.
   - **Inclusive Experience:** Multilingual UI switcher (`EN`, `हिंदी`, `தமிழ்`, `বাংলা`), Dark/Light theme, Reduced Motion toggle, Lite (low-bandwidth) Mode, and 18px Readable Text toggle.

---

## Quick Start (Local Development)

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

### Instant Demo Accounts (`/auth`)
- **Student Member:** `aarav.demo@interactup.local` / `InteractUp2026!`
- **Mentor:** `mentor.demo@interactup.local` / `InteractUp2026!`
- **Institutional Partner:** `partner.demo@interactup.local` / `InteractUp2026!`
- **National Admin:** `admin@interactup.local` / `AdminNexus2026!`

---

## Documentation Suite

- [Website Audit (`WEBSITE_AUDIT.md`)](./WEBSITE_AUDIT.md)
- [Before-vs-After Feature Comparison (`FEATURE_COMPARISON.md`)](./FEATURE_COMPARISON.md)
- [System Architecture & Database Design (`ARCHITECTURE.md`)](./ARCHITECTURE.md)
- [Signature Innovation Evaluation (`INNOVATION.md`)](./INNOVATION.md)
- [Test & Verification Report (`TEST_REPORT.md`)](./TEST_REPORT.md)
- [Deployment Guide (`DEPLOYMENT.md`)](./DEPLOYMENT.md)
- [Hackathon Judge Evaluation & Pitch (`HACKATHON_PITCH.md`)](./HACKATHON_PITCH.md)
- [3-Minute Live Demo Script (`DEMO_SCRIPT.md`)](./DEMO_SCRIPT.md)
