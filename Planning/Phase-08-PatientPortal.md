# Phase 8 — Patient Portal

**Status:** ⬜ Not Started  
**Depends on:** Phase 4 (Visits & Payments)

---

## Objectives

Build the public patient portal — accessible via QR code or link, no login required.

## Steps

### Backend

- [ ] Create `PortalModule` (module, controller, service)
- [ ] `GET /portal/:token` — **public, no auth guard**
  - [ ] Lookup PatientToken by token
  - [ ] Return: patient info, visits, upcoming appointment, payments
  - [ ] Return 404 if token not found
- [ ] No clinicId needed (token is unique globally)

### Frontend

- [ ] Create `app/composables/usePortal.ts`
- [ ] Create `app/layouts/portal.vue` — minimal layout
  - [ ] Header: Dentra logo + clinic name
  - [ ] Language toggle (AR/EN)
  - [ ] Dark mode toggle
  - [ ] Footer: "Powered by Dentra"
  - [ ] No sidebar, no auth
- [ ] Create `app/pages/portal/[token].vue`
  - [ ] Patient greeting: "Hello, {name}"
  - [ ] Tabs (touch-friendly):
    - [ ] **My Treatment** — visit cards (date, diagnosis, treatment, notes)
    - [ ] **My Appointments** — upcoming appointment card
    - [ ] **My Payments** — table (cost, paid, remaining, status)
  - [ ] Read-only — no edit buttons
  - [ ] Loading state (skeleton)
  - [ ] Error state (invalid/expired token)
- [ ] Update i18n files with portal strings (patient-friendly tone)

## Testing — Phase 8

### Backend Unit Tests

- [ ] PortalService: valid token returns patient data
- [ ] PortalService: invalid token throws NotFoundException
- [ ] PortalService: returns visits, appointments, payments

### Backend E2E Tests

- [ ] GET /portal/:token — valid → 200 + patient data
- [ ] GET /portal/:token — invalid → 404
- [ ] GET /portal/:token — no auth required (public)

### Frontend Tests

- [ ] Portal page renders with patient data
- [ ] Tabs switch correctly
- [ ] Visit cards display correctly
- [ ] Payment table shows correct statuses
- [ ] Error state shows for invalid token
- [ ] Loading skeleton appears during fetch
- [ ] No edit buttons visible (read-only)
- [ ] Dark mode + RTL visual check
- [ ] Works on mobile (touch-friendly tabs)

## Completion Criteria

Scanning a QR code or opening a portal link shows the patient their treatment history, appointments, and payments. No login needed.

## Notes

_(Add decisions or issues encountered here)_
