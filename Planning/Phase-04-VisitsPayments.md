# Phase 4 — Visits & Payments

**Status:** 🔵 In Progress
**Depends on:** Phase 3 (Patient Management)

---

## Objectives

Build the visit/treatment recording system and payment tracking. Visits optionally create payment records.

## Steps

### Backend

- [x] Create `VisitsModule` (module, controller, service)
- [x] `POST /visits` — create visit + optional auto-create Payment
- [x] `GET /visits/patient/:patientId` — list visits for patient
- [x] `GET /visits/:id` — single visit
- [x] `PATCH /visits/:id` — update visit
- [x] Create `CreateVisitDto` (patientId, diagnosis, treatment, notes, followUpDate, cost, amountPaid)
- [x] Auto-calculate `remaining = cost - amountPaid` in Payment
- [x] Create `PaymentsModule` (module, controller, service)
- [x] `GET /payments` — list payments (filter by patient, date range, status)
- [x] `POST /payments` — record payment
- [x] `PATCH /payments/:id` — update payment
- [x] `GET /payments/summary` — { totalBilled, totalCollected, totalOutstanding }
- [x] All queries scoped to clinicId

### Frontend

- [ ] Create `app/composables/useVisits.ts`
- [ ] Create `app/composables/usePayments.ts`
- [ ] Create add visit form (integrated into patient profile)
  - [ ] Patient name in header (readonly)
  - [ ] Date, Diagnosis, Treatment, Notes, Follow-up Date
  - [ ] Cost, Amount Paid, Remaining (auto-calculated)
- [ ] Create `app/components/visits/VisitCard.vue`
  - [ ] Expandable/collapsible
  - [ ] Shows: date, diagnosis, treatment, notes, follow-up
- [ ] Wire Visit History tab in Patient Profile
- [ ] Create `app/pages/payments/index.vue`
  - [ ] Summary cards: Total Billed | Total Collected | Total Outstanding
  - [ ] Filters: patient search, date range
  - [ ] Table: Patient, Visit Date, Cost, Paid, Remaining, Status badge
  - [ ] Status badges: Paid (green) | Partial (orange) | Unpaid (red)
- [ ] Create `app/components/payments/PaymentFormModal.vue`
- [ ] Wire Payments tab in Patient Profile
- [ ] Update i18n files

## Testing — Phase 4

### Backend Unit Tests

- [ ] VisitsService: create visit scoped to clinicId
- [ ] VisitsService: create visit auto-creates payment when cost > 0
- [ ] VisitsService: remaining = cost - amountPaid
- [ ] PaymentsService: summary calculates correctly
- [ ] PaymentsService: findAll scoped to clinicId

### Backend E2E Tests

- [ ] POST /visits — creates with valid data
- [ ] POST /visits — invalid data → 400
- [ ] GET /visits/patient/:id — returns visits
- [ ] GET /payments — returns payments
- [ ] GET /payments/summary — returns correct totals
- [ ] POST /payments — records payment

### Frontend Tests

- [ ] Add visit form validates and submits
- [ ] Remaining auto-calculates (cost - paid)
- [ ] Visit cards render in patient profile
- [ ] Payments page shows summary cards
- [ ] Payment status badges show correct colors
- [ ] Dark mode + RTL visual check

## Completion Criteria

Doctor can record visits with costs. Payments auto-track remaining balance. Payment overview shows correct totals.

## Notes

- `Visit` and `Payment` models have no direct `clinicId` — multi-tenant scoping is done via `patient: { clinicId }` in all Prisma queries
- Auto-payment is created when `cost > 0` on visit creation; linked via `visitId`
- On visit `PATCH`, the linked payment is synced if `cost` or `amountPaid` changes
- Payment status (PAID / PARTIAL / UNPAID) is a computed concept — derived from `remaining` and `amountPaid` fields, not stored as an enum
- `GET /payments/summary` route is declared before `GET /payments/:id` (no `:id` route exists here, but kept as a convention to avoid future conflicts)
- `amountPaid > cost` guard added in both `VisitsService` and `PaymentsService`
