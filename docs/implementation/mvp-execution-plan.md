# MVP Execution Plan (AI-Assisted)

This plan assumes one focused implementation session by an AI agent to get a usable MVP running quickly.

## Clarification on timelines
- The earlier phased timeline is a conservative human-team roadmap.
- This document is the AI-accelerated path for rapid delivery.

## Goal for the MVP
Deploy a working mobile-first web app with:
- Week + day schedule view
- Daily priorities page
- Emergency/contacts page (tap-to-call)
- Team page (single consolidated view for 2–4 athletes)

## Stack
- Next.js + TypeScript + Tailwind
- Local JSON seed data (fastest path)
- Optional deployment to Vercel

## Is the sequence rigid?
No. The sequence is guidance, not a hard requirement.

- Prioritize order of outcomes over exact timing.
- If a step finishes early, pull forward the next highest-value step.
- If a step overruns, reduce scope while preserving a usable MVP.

## Sequenced execution plan

### 1) Scaffold foundation
- Create Next.js app and base layout
- Add mobile-first navigation
- Add shared types for day types, time blocks, priorities, contacts, athletes

### 2) Build schedule core
- Build weekly calendar strip
- Build daily timeline component
- Implement day-type badges/colors:
  - Full training
  - Half training/half lay
  - Full comp
  - Half comp/half lay
  - Half comp/half training
  - Travel out
  - Return

### 3) Build priorities page
- Add top-3 priorities by day
- Add must-do flags
- Add coach vs athlete sub-notes

### 4) Build contacts + emergency page
- Add emergency section pinned at top
- Add one-tap call links (`tel:`)
- Add accommodation/medical/transport/event contact groups

### 5) Build team page
- Render 2–4 athlete cards in one view
- Show session windows, notes, and check-ins

### 6) Seed content
- Populate sample Morocco week + travel in/out days
- Populate realistic emergency/contact placeholders

### 7) Polish and deploy
- Mobile pass (small viewport UX)
- Basic QA and bug fixes
- Deploy preview/production

## What this delivers
A functional operational webapp usable immediately by coach + athletes, with room to harden later (auth, offline mode, richer editing).

## What can be added after MVP
- Authentication and role-based editing
- PWA offline caching
- CSV/PDF export
- Calendar import sync
