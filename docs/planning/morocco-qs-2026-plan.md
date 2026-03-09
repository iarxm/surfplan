# SurfPlan Morocco 2026 — Web App Build Plan

> Note: This is a conservative **human-team planning document** (with a phased delivery roadmap).
> For an AI-accelerated build path, see `docs/implementation/mvp-execution-plan.md`.

## 1) Purpose and Users
Build a lightweight, mobile-first web app that helps a **small team (2–4 athletes + coaches)** coordinate the full event lifecycle for the WSL QS Morocco trip in March 2026.

### Core outcomes
- See the **weekly → daily schedule** at a glance.
- Quickly access **critical contacts and emergency information**.
- Align on **daily priorities** (what matters most today).
- Keep athlete-specific notes visible without complex filtering (small team = one consolidated view works).

### Primary user groups
- Head coach (you): planning, logistics, fast decision-making.
- Athletes/coaches: daily timing, location, readiness, communication.

---

## 2) Product Scope (MVP)

### Required pages
1. **Schedule** (weekly + daily views)
   - Week overview (training, comp, lay, travel blocks).
   - Day detail timeline with exact times, locations, and owners.
   - Day-type templates:
     - Full training
     - Half training / half lay
     - Full competition
     - Half competition / half lay
     - Half competition / half training
     - Travel out (home → Morocco)
     - Return travel (Morocco → home)

2. **Daily Priorities**
   - Top 3 priorities per day.
   - Role-based sub-priorities (coach / athlete).
   - “Must happen” vs “nice to have”.

3. **Emergency + Key Contacts**
   - Local emergency numbers.
   - Team contacts.
   - Event contacts (WSL/QS relevant).
   - Accommodation, transport, medical contacts.
   - “Tap to call” links for mobile.

4. **Team View (single consolidated board)**
   - One page listing all 2–4 athletes with:
     - Heat windows / session timing
     - Equipment notes
     - Recovery and check-in reminders
     - Special considerations

### Nice-to-have (if time)
- Offline support (PWA caching for poor connectivity).
- WhatsApp deep links.
- PDF export of day plans.

---

## 3) Information Architecture
- `/` Dashboard (today snapshot)
- `/schedule` Week view + day timeline
- `/priorities` Daily priorities and intent
- `/team` Consolidated athlete cards
- `/contacts` Emergency + key contacts
- `/templates` Reusable day-type templates (admin/edit mode)

Navigation should be fixed bottom-nav on mobile and top-nav on desktop.

---

## 4) Data Model (simple and practical)
Use a lightweight backend (Supabase/Firebase/JSON CMS) with the following entities:

- **User**: id, name, role (coach/athlete/support), phone, whatsapp
- **AthleteProfile**: userId, stance, equipment notes, medical flags, coach notes
- **EventDay**: date, dayType, status (planned/live/done), weather summary, notes
- **TimeBlock**: eventDayId, start, end, title, type (training/comp/lay/travel/recovery), location, owner
- **PriorityItem**: eventDayId, rank (1–3), text, audience (all/coach/athletes), mustDo (bool)
- **Contact**: category (emergency/event/logistics/medical/team), name, phone, altPhone, address, notes
- **TravelLeg**: date, direction (outbound/return), flight/ferry, transfer, pickup info, documents checklist

Because team size is small, default to **one-team view**, with optional athlete tags.

---

## 5) UX Requirements
- Mobile-first: most usage likely on phones beachside.
- “Today first” design: opening screen must immediately answer:
  - What’s next?
  - Where do we need to be?
  - Who needs to act?
- Fast emergency access:
  - Sticky “Emergency” button globally.
  - Big touch targets for phone links.
- Visual coding by day type (colors/icons):
  - Training, comp, lay, travel.

---

## 6) Proposed Tech Stack
- **Frontend**: Next.js + TypeScript + Tailwind.
- **Data/Auth**: Supabase (Postgres + row-level auth) or Firebase if faster for your team.
- **Hosting**: Vercel.
- **Optional PWA**: next-pwa for offline schedule/contact access.

Reason: fast build, easy deployment, mobile-friendly, and low overhead for a small operational app.

---

## 7) Build Timeline (Phased Plan)

## Phase 1 — Foundation
- Confirm requirements and final page list.
- Define day-type templates.
- Create wireframes for dashboard, schedule, contacts.
- Set up repo, deployment pipeline, and database schema.

## Phase 2 — Core Build
- Implement navigation and layout.
- Build Schedule page (week + day timeline).
- Build Daily Priorities page.
- Seed initial Morocco event dates and templates.

## Phase 3 — Operations Layer
- Build Contacts/Emergency page with tap-to-call.
- Build Team consolidated page.
- Add quick-edit flows for coach updates.
- Add role-based visibility (if needed).

## Phase 4 — Hardening & Field Readiness
- Mobile QA (iOS + Android).
- Offline/low connectivity checks.
- Data validation with real event scenarios.
- Run live simulation of 3 day types + travel day.
- Final content lock + backup PDF exports.

---

## 8) Daily Operational Timeline (Event Usage)

### Daily rhythm (template)
- **06:30–07:00** Conditions + forecast check.
- **07:00–07:15** Publish day plan updates.
- **07:15–07:30** Athlete/coaches acknowledgement check.
- **Midday** Update priorities after heats/sessions.
- **Evening** Debrief + set next-day draft.

### Day-type timeline examples

#### A) Full Training Day
- Morning: warm-up, technical session, video review.
- Midday: food/recovery.
- Afternoon: second session or land drill.
- Evening: debrief + tomorrow priorities.

#### B) Half Training / Half Lay
- Training block aligned to best conditions.
- Remaining time reserved for recovery/admin/transport.

#### C) Full Competition Day
- Heat windows, reporting times, warm-ups.
- Priority stack: readiness, punctuality, energy management.

#### D) Half Competition / Half Training
- Competition takes precedence.
- Training block becomes tactical/top-up only.

#### E) Travel Outbound Day
- Document checklist, departure windows, pickup contacts.
- Arrival protocol (SIM, transport, accommodation check-in).

#### F) Return Day
- Pack-out checklist.
- Transfer timing and contingencies.
- Post-event debrief placeholder.

---

## 9) Priority Framework (for the dedicated priorities page)
Each day should display:

1. **Performance Priority** (e.g., heat execution, wave selection).
2. **Logistics Priority** (e.g., transfer timing, accreditation).
3. **Recovery/Wellbeing Priority** (e.g., sleep, hydration, physio).

Add a compact “non-negotiables” list:
- Report/check-in deadlines
- Equipment readiness
- Nutrition/hydration target
- Safety/emergency reminder

---

## 10) Emergency Readiness Checklist
- Verify local emergency numbers and nearest hospital.
- Store accommodation address in English + local format.
- Include insurance + passport backup instructions.
- Save 24/7 emergency transport option.
- Maintain one-tap contact list for all team members.

---

## 11) Content You Should Gather Before Build
- Final athlete roster (2–4 names + phones + role).
- Event date range and probable heat windows.
- Accommodation details and transport vendors.
- Medical and emergency contacts.
- Training priorities and coaching focus by week.

---

## 12) Definition of Done (MVP)
The app is ready when:
- A full March 2026 event calendar is populated.
- Every day has timeline + top priorities.
- Contacts page supports one-tap emergency calling.
- Coach can edit daily plan in under 5 minutes.
- Athletes can confirm "understood" daily plan quickly.

---

## 13) Immediate Next Steps (This Week)
1. Approve this scope and day-type templates.
2. Choose stack: Supabase or Firebase.
3. Draft the first 14 days of Morocco schedules in a spreadsheet.
4. Start UI wireframes and lock navigation.
5. Build MVP pages in the order: Dashboard → Schedule → Priorities → Contacts → Team.
