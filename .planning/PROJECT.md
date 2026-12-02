# Project: AIRIC Web Platform

## Vision & Objective
Build a world-class, ultra-responsive web platform for AIRIC (Advanced Intelligence Research, Innovation & Commercialization Institute) that works fluently and flawlessly across desktop, tablet, and mobile devices:
1. **Desktop (>= 1024px)**: Single-page, full-viewport (`100vh`) dashboard with non-blocking navbar, 10-division left navigation rail, center hero stage, and interactive bottom-right video carousel with zero outer scroll.
2. **Mobile & Tablet (< 1024px)**: Clean, high-performance, fluid natural vertical scroll layout with unified hamburger navigation integrating the 10 Divisions and Institutional Hubs, zero UI breakage, touch-optimized ergonomics, and fast lightweight rendering.

---

## Current Milestone: v2.1 Official Contact Info, Dhaka Address & Italic Subtitle Styling

**Goal:** Update the entire AIRIC platform with the official institutional emails (`airicinstitute@gmail.com`, `innovationcenterbd@gmail.com`) and Dhaka headquarters address (`House: 30 (6th Flr), Road: 1/A, Block -J, Baridhara, Dhaka-1212`), style the `Innovation Center BD` brand subtitle in italic and small typography, and purge remaining stale contact/mock person leftovers across components and portals.

**Target features:**
1. **Logo Subtitle Typography**: Format `Innovation Center BD` in italic, Title Case, and small font size beneath `AIRIC Institute` in `src/components/ui/Logo.tsx`.
2. **Official Contact Info & Headquarters Address**: Update `Contact.tsx`, `Footer.tsx`, `funding.ts`, `journals.ts`, and `opportunities.ts` with `airicinstitute@gmail.com`, `innovationcenterbd@gmail.com`, and `House: 30 (6th Flr), Road: 1/A, Block -J, Baridhara, Dhaka-1212`.
3. **Final Mock Cleanup**: Remove remaining stale placeholder names/emails (`Sarah Lin`, `Marcus Vance`, `Elena Rostova`, `Cambridge, MA`) from `Navbar.tsx`, `AuthContext.tsx`, `AdminLayout.tsx`, `ResearcherLayout.tsx`, `Journals.tsx`, `YoungScientists.tsx`, `GlobalSearchModal.tsx`, `Apps.tsx`, `Projects.tsx`, `MobileNavDrawer.tsx`.
4. **Verification & Live Deployment**: Build cleanly (`tsc && vite build`), verify locally, and deploy to Netlify.

---

## Completed Milestones
1. **AIRIC Full-Viewport Single-Page Experience** (Phases 1-5 completed 2026-11-16).
2. **Navbar Non-Blocking & Hero Viewport Alignment** (Phases 6-8 completed 2026-11-16).
3. **Mobile & Multi-Device Fluency** (Phases 9-12 completed 2026-11-19).
4. **Experts Directory Roster Alignment** (Phases 13-14 completed 2026-11-20).
5. **Appoint Mashkurul Alam Ohi as Scientist** (Phases 15-16 completed 2026-11-20).
6. **Appoint Mehadi Talha as AI Engineer** (Phases 17-18 completed 2026-11-20).
7. **Appoint MD. Ahnaf Shahryar Nayem as Software Engineer** (Phases 19-20 completed 2026-11-20).
8. **Add Innovation Center Under Brand Text** (Phases 21-22 completed 2026-11-28).
9. **Global Left Menubar, Real Projects Integration & Mock Cleanup** (Phases 23-25 completed 2026-11-28).

---

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state
