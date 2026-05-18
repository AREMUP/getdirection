# plan.md — Get Direction Global Portal (Implementation Plan)

## 1) Objectives
- Deliver a premium, conversion-focused study abroad landing page with glassmorphism + navy/emerald design language.
- Implement dynamic content (universities, reviews, destinations, visa checklists) served from MongoDB via FastAPI.
- Capture leads from **Talk to Expert** modal + **Footer callback form**, persist to MongoDB, and expose an **admin leads page** at `/admin/leads`.
- Ensure smooth-scroll navigation, responsive mobile UX, fluid animations (framer-motion), and zero broken states.

## 2) Implementation Steps

### Phase 1 — Core Workflow Validation (No POC needed)
Reason: Level-1 CRUD landing page (no external integrations). Proceed directly to build while testing incrementally.
- Define MongoDB collections + indexes: `leads`, `consult_requests`, `universities`, `reviews`, `destinations`, `visa_checklists`.
- Draft API contracts (request/response) for:
  - Lead capture (both forms)
  - University filtering
  - Admin lead listing
- Decide seed strategy: startup seed idempotently (only if collections empty).

**User stories (Phase 1)**
1. As a developer, I can seed the DB so the UI has real content immediately.
2. As a developer, I can query universities by course/budget/destination.
3. As an admin, I can retrieve all leads and consult requests via API.
4. As a visitor, I can submit a form and receive a success response.
5. As a developer, I can run backend locally with stable routes and no crashes.

### Phase 2 — V1 App Development (Backend + Frontend) + 1st E2E Test

#### A) Design system (design_agent)
- Create a compact design spec: colors (#1e3a8a / #10b981), glass card recipe, button styles, section spacing, typography, motion rules.
- Produce SVG logo (airplane/compass mark) in navy/emerald.

#### B) Backend (FastAPI + Motor)
- Implement models/schemas:
  - `Lead`: name, phone, intake, createdAt, source=`footer`
  - `ConsultRequest`: name, phone, courseInterest, destinationInterest, message, createdAt, source=`modal`
  - `University`: name, destination, courseTypes[], budgetRange, highlights[], ctaLink(optional)
  - `Review`: name, rating, text, universityBadge, photoUrl
  - `Destination`: country, visaSuccessRate, heroImage(optional)
  - `VisaChecklist`: country, documents[]
- Endpoints (MVP):
  - `POST /api/leads`
  - `POST /api/consult-requests`
  - `GET /api/admin/leads` (returns both leads + consult requests or separate endpoints)
  - `GET /api/universities` (filters: courseType, budget, destination)
  - `GET /api/reviews`
  - `GET /api/destinations`
  - `GET /api/visa-checklist/{country}`
  - `POST /api/seed` (optional, dev-only)
- Add basic validation + dedupe protection (optional): index on `{phone, createdAtDay}` or server-side rate limit-lite.

#### C) Frontend (React + Tailwind + shadcn/ui + framer-motion)
- Pages:
  - `/` landing with all 9 sections
  - `/admin/leads` admin table view (no auth in V1)
- Core components:
  - Sticky Navbar with smooth-scroll anchors + pulsating **Talk to Expert Live** button
  - Hero: real student/campus imagery + gradient overlay + floating badges (Free Consulting, Visa Assistance, Exam Coaching)
  - Course & Budget Finder: 3 dropdowns → fetch `/api/universities` → render glass cards + **Check Eligibility** CTA
  - MBBS Focus: Azerbaijan Medical University (AMU) spotlight (WHO-recognized, safety, campus)
  - Destinations grid: hover reveal visa success rate
  - Visa checklist: country tabs → fetch checklist
  - Services: 4–6 cards (career mapping, IELTS/SAT/GMAT, visa/lodging, pre-departure/forex)
  - Reviews: masonry/slider with stock photos + badges + 5-star
  - Footer callback form → `POST /api/leads`
  - Floating WhatsApp widget → wa.me/+918015000900
  - Modal form → `POST /api/consult-requests`
- Add `data-testid` to key actions: talk-to-expert-btn, modal-submit, footer-submit, course-finder-submit, destination-card, visa-tab.

**User stories (Phase 2)**
1. As a visitor, I can instantly understand value via hero + stats + badges.
2. As a student, I can filter universities and see matching results without reloading.
3. As an MBBS aspirant, I can clearly see AMU benefits and credibility.
4. As a user, I can submit Talk-to-Expert and get a success toast.
5. As an admin, I can open `/admin/leads` and see captured submissions.

#### D) Testing (testing_agent_v3)
- E2E: landing loads, smooth-scroll works, dropdown filtering works, both forms persist, admin list displays.
- Fix issues until all Phase-2 user stories pass.

### Phase 3 — Polish + Hardening + 2nd E2E Test
- UX polish:
  - skeleton/loading states for API sections
  - empty states (no universities found)
  - form validation + inline errors
- Motion polish:
  - section reveal animations, hover micro-interactions, stat counters
- Content polish:
  - better seed dataset (700+ messaging, 29 destinations, AMU-heavy MBBS entries)
- Admin improvements:
  - table filters (type: lead vs consult), search by phone, CSV export (optional)

**User stories (Phase 3)**
1. As a user, I see clear loading/empty states so the site never feels broken.
2. As a user, I can correct form errors easily with inline validation.
3. As an admin, I can search/filter leads quickly.
4. As a user, the site feels premium due to consistent motion + glass styling.
5. As a mobile user, all widgets (modal, WhatsApp, dropdowns) are easy to use.

- Run testing_agent_v3 again and fix regressions.

### Phase 4 — Optional Enhancements (after V1 is stable)
- Add lightweight admin auth (basic password/JWT) **only if requested**.
- Admin CRUD for universities/reviews/checklists (create/edit/delete).
- SEO: meta tags, OpenGraph, sitemap, performance optimizations.

## 3) Next Actions
1. Run `design_agent` to generate the UI kit + logo SVG.
2. Implement backend schemas + seed + endpoints.
3. Implement landing page sections + API wiring.
4. Implement `/admin/leads` table.
5. Run 1st E2E test and fix until green.

## 4) Success Criteria
- All 9 landing sections render correctly in light mode with navy/emerald + glassmorphism.
- Course Finder fetches filtered universities from MongoDB and updates UI correctly.
- Visa checklist tabs switch instantly and show correct documents per country.
- Both forms submit successfully, persist to MongoDB, and show success toasts.
- `/admin/leads` reliably lists both footer leads + consult requests.
- Smooth-scroll navigation works; mobile responsive; no console errors.
- WhatsApp floating button opens correct wa.me link.
- E2E tests pass for the core user stories.