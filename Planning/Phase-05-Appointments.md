# Phase 5 — Appointments

**Status:** ⬜ Not Started  
**Depends on:** Phase 4 (Visits & Payments)

---

## Objectives

Build the appointment calendar system with month/week/day views and status management.

## Steps

### Backend

- [ ] Create `AppointmentsModule` (module, controller, service)
- [ ] `GET /appointments` — list with filter by date range, patient, status
- [ ] `POST /appointments` — create appointment
- [ ] `PATCH /appointments/:id` — update (reschedule, change status)
- [ ] `DELETE /appointments/:id` — cancel appointment
- [ ] `GET /appointments/today` — today's appointments for dashboard
- [ ] Create `CreateAppointmentDto`, `UpdateAppointmentDto`
- [ ] Status enum: SCHEDULED | COMPLETED | CANCELLED
- [ ] All queries scoped to clinicId

### Frontend

- [ ] Create `app/composables/useAppointments.ts`
- [ ] Create `app/pages/appointments/index.vue`
  - [ ] Month / Week / Day view toggle
  - [ ] Calendar grid with appointment blocks
  - [ ] Color by status: Scheduled (blue), Completed (green), Cancelled (gray)
  - [ ] Navigation arrows (prev/next period)
  - [ ] Today button
  - [ ] Click appointment → detail panel
  - [ ] - Add Appointment button
- [ ] Create `app/components/appointments/CalendarView.vue`
- [ ] Create `app/components/appointments/AppointmentModal.vue`
  - [ ] Patient search (autocomplete)
  - [ ] Date picker, Time picker (start + end)
  - [ ] Notes textarea
  - [ ] Status select (for editing)
- [ ] Wire Appointments tab in Patient Profile
- [ ] Update i18n files

## Testing — Phase 5

### Backend Unit Tests

- [ ] AppointmentsService: create scoped to clinicId
- [ ] AppointmentsService: findAll filter by date range
- [ ] AppointmentsService: findAll filter by status
- [ ] AppointmentsService: today returns only today's appointments
- [ ] AppointmentsService: status transitions (SCHEDULED → COMPLETED)

### Backend E2E Tests

- [ ] POST /appointments — valid data → 201
- [ ] GET /appointments?date=2025-01-15 — filtered results
- [ ] GET /appointments/today — returns today only
- [ ] PATCH /appointments/:id — status change
- [ ] DELETE /appointments/:id — cancels

### Frontend Tests

- [ ] Calendar renders with appointment blocks
- [ ] View toggles between month/week/day
- [ ] Add appointment modal validates and submits
- [ ] Status colors display correctly
- [ ] Navigation arrows change period
- [ ] RTL: calendar mirrors correctly
- [ ] Dark mode visual check

## Completion Criteria

Calendar view shows appointments. Can create, reschedule, complete, and cancel appointments. Today's appointments return correctly for dashboard.

## Notes

_(Add decisions or issues encountered here)_
