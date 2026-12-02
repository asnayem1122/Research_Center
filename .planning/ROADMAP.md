# Roadmap: AIRIC Web Platform

## Milestone 1: AIRIC Full-Viewport Single-Page Experience (Completed)
- [x] Phase 1: Header Brand Refinement & Full Navigation Bar
- [x] Phase 2: 10-Division Left Navigation Rail with Subtitles & Hover Flyouts
- [x] Phase 3: Central Hero Stage with Full Institutional Typography
- [x] Phase 4: Bottom-Right Studio Video Carousel Module
- [x] Phase 5: Full-Viewport Integration, Zero-Scroll Shell & Verification

---

## Milestone 2: Navbar Non-Blocking & Hero Viewport Alignment (Completed)
- [x] Phase 6: Navbar Flow Architecture & Logo Brand Cleanliness
- [x] Phase 7: Hero & Studio Video Carousel Viewport Proportions Tuning
- [x] Phase 8: Verification & Visual Polish

---

## Milestone 3: Mobile & Multi-Device Fluency (Completed)
- [x] Phase 9: Unified Mobile Navigation & Touch Drawer
- [x] Phase 10: Responsive Home Stage & Fluid Scroll Architecture
- [x] Phase 11: Video Carousel Mobile Adaptations & Touch Controls
- [x] Phase 12: Multi-Device Systematic Verification & Build Validation

---

## Milestone 4: Experts Directory Roster Alignment (Completed)
- [x] Phase 13: Experts Directory Data & Personnel Alignment
- [x] Phase 14: Experts Page UI Refinement & System Verification

---

## Milestone 5: Appoint Mashkurul Alam Ohi as Scientist (Completed)
- [x] Phase 15: Scientist Data Modeling & Publications Integration
- [x] Phase 16: Experts Directory UI Integration & Verification

---

## Milestone 6: Appoint Mehadi Talha as AI Engineer (Completed)

### Phase 17: AI Engineer Data Modeling & Portrait Asset Integration
- [x] Save uploaded portrait to `public/mehadi-talha.jpg` and `src/assets/mehadi-talha.jpg`.
- [x] Add Mehadi Talha into `src/data/researchers.ts` with contact email `mehaditalha62@gmail.com`, phone `+8801521745815`, and role `AI Engineer`.
- **Requirements**: REQ-ENG-01, REQ-ENG-02

### Phase 18: Experts Directory UI Integration & Verification
- [x] Connect Mehadi Talha to `/experts` under Leadership & Research Faculty in the AI Engineer category.
- [x] Verify category filter pills, statistics counters (4 total appointed specialists), and responsive cards.
- [x] Verify production build with `npm run build`.
- **Requirements**: REQ-ENG-03, REQ-ENG-04, REQ-ENG-05, REQ-ENG-06

---

## Milestone 9: Global Left Menubar, Real Projects Integration & Mock Cleanup (Completed)

### Phase 23: Global Layout & Homepage Hero Indicator Cleanup
- [x] Integrate `DivisionsNavRail` into `Layout.tsx` for all public routes with responsive styling.
- [x] Remove the 3-indicator checkmark element from `Home.tsx`.
- **Requirements**: REQ-LAYOUT-01, REQ-LAYOUT-02, REQ-HOMEPAGE-01

### Phase 24: Real 14 Projects & Faculty Data Integration
- [x] Add Prof. Dr. S.M. Jahangir Alam into `researchers.ts`.
- [x] Replace `projects.ts` entries with the 14 verified projects, team members, supervisors, and contacts.
- [x] Purge mock publications from `publications.ts` (retaining Ohi's verified paper).
- [x] Clean up mock research areas in `researchAreas.ts`.
- **Requirements**: REQ-DATA-01, REQ-DATA-02, REQ-DATA-03, REQ-DATA-04

### Phase 25: Build Verification & Netlify Production Deployment
- [x] Run `npm run build` and verify clean TypeScript compilation.
- [x] Deploy live to Netlify and verify public accessibility.
- **Requirements**: REQ-DEPLOY-01, REQ-DEPLOY-02

---

## Milestone 10: Official Contact Info, Dhaka Address & Italic Subtitle Styling (Built & Verified)

### Phase 26: Brand Typography & Official Contact/Footer Integration
- [x] Format `Innovation Center BD` in italic and small sizing in `Logo.tsx`.
- [x] Update `Contact.tsx` and `Footer.tsx` with Dhaka-1212 Baridhara address and official Gmail addresses.
- **Requirements**: REQ-TYPO-01, REQ-CONTACT-01, REQ-CONTACT-02

### Phase 27: Site-Wide Data Consistency & Mock Residue Cleanup
- [x] Replace stale Cambridge locations, `.edu` emails, and residual mock names across data/layout files.
- [x] Guard `fundingAmount` display in `Home.tsx` and `ProjectDetail.tsx`; clean `MobileNavDrawer.tsx` Apps subtitle.
- **Requirements**: REQ-CONTACT-03, REQ-CLEAN-01, REQ-CLEAN-02, REQ-CLEAN-03

### Phase 28: Build Verification & Live Netlify Deployment
- [x] Verify TypeScript compilation and Vite production bundle (`npm run build`).
- [ ] Deploy live to Netlify (blocked on expired Netlify MCP proxy token / missing `NETLIFY_AUTH_TOKEN` in CLI).
- **Requirements**: REQ-DEPLOY-03
