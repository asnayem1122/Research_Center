# Requirements: Official Contact Info, Dhaka Address & Italic Subtitle Styling (Milestone 10 / v2.1)

## Active Milestone Objective
Update the AIRIC web platform with the verified headquarters address (`House: 30 (6th Flr), Road: 1/A, Block -J, Baridhara, Dhaka-1212`), official institutional emails (`airicinstitute@gmail.com`, `innovationcenterbd@gmail.com`), italic and small typography for `Innovation Center BD`, and clean out any residual mock contact details or non-roster personnel references.

---

## Active Requirements (Milestone 10)

### 1. Brand Subtitle Typography (`BRAND_TYPO`)
- [x] **REQ-TYPO-01**: Update `src/components/ui/Logo.tsx` so `Innovation Center BD` displays in Title Case, `italic`, and small font size beneath `AIRIC Institute`.

### 2. Official Address & Emails (`CONTACT_INFO`)
- [x] **REQ-CONTACT-01**: Update `src/pages/public/Contact.tsx` with `House: 30 (6th Flr), Road: 1/A, Block -J, Baridhara, Dhaka-1212` and emails `airicinstitute@gmail.com` and `innovationcenterbd@gmail.com`, removing fake US Cambridge address/phone.
- [x] **REQ-CONTACT-02**: Display the official Dhaka address and both Gmail addresses in `src/components/layout/Footer.tsx`.
- [x] **REQ-CONTACT-03**: Update `src/data/funding.ts`, `src/data/journals.ts`, `src/pages/public/Journals.tsx`, `src/data/opportunities.ts`, and `src/pages/admin/AdminOpportunities.tsx` to replace placeholder `.edu` emails and Cambridge locations with the official Baridhara address and Gmail addresses.

### 3. Mock Residue Cleanup & UI Polish (`CLEANUP`)
- [x] **REQ-CLEAN-01**: Remove `Proprietary Software Systems` subtitle from `Apps & Software` in `src/components/layout/MobileNavDrawer.tsx` to match `DivisionsNavRail.tsx`.
- [x] **REQ-CLEAN-02**: Clean up residual mock personnel names (`Sarah Lin`, `Marcus Vance`, `Elena Rostova`, etc.) from `Navbar.tsx`, `AuthContext.tsx`, `AdminLayout.tsx`, `ResearcherLayout.tsx`, `GlobalSearchModal.tsx`, `VideoCarousel.tsx`, `YoungScientists.tsx`, `Apps.tsx`, and `Projects.tsx`.
- [x] **REQ-CLEAN-03**: Conditionally render `fundingAmount` in `Home.tsx` and `ProjectDetail.tsx` so projects without a grant dollar figure don't show an empty label.

### 4. Verification & Netlify Deployment (`DEPLOY`)
- [x] **REQ-DEPLOY-03**: Execute `npm run build` (`tsc && vite build`) with zero errors (Netlify live re-deployment requires fresh authentication/session).
