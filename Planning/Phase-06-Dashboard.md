# Phase 6 — Dashboard

**Status:** ⬜ Not Started  
**Depends on:** Phase 5 (Appointments)

---

## Objectives

Build the main dashboard with stats cards, today's appointments, recent patients, and quick actions.

## Steps

### Backend

- [ ] Create `DashboardModule` (module, controller, service)
- [ ] `GET /dashboard/stats` — returns aggregated data:
  - [ ] `totalPatients` (active count)
  - [ ] `todayAppointments` (count + list)
  - [ ] `outstandingPayments` (total remaining sum)
  - [ ] `newPatientsThisMonth` (count)
  - [ ] `recentPatients` (last 5 created)
- [ ] All queries scoped to clinicId

### Frontend

- [ ] Create `app/composables/useDashboard.ts`
- [ ] Update `app/pages/dashboard/index.vue`
  - [ ] 4 stats cards: Total Patients, Today's Appointments, Outstanding Payments, New This Month
  - [ ] Today's Appointments list (time, patient name, status badge)
  - [ ] Recent Patients list (name, last visit date, status)
  - [ ] Quick action buttons: + Add Patient, + Book Appointment
- [ ] Create `app/components/dashboard/StatCard.vue`
  - [ ] Icon, label, value, optional trend indicator
  - [ ] Dark mode + RTL support
- [ ] Update i18n files with dashboard strings

## Testing — Phase 6

### Backend Unit Tests

- [ ] DashboardService: stats scoped to clinicId
- [ ] DashboardService: totalPatients counts only ACTIVE
- [ ] DashboardService: todayAppointments returns today only
- [ ] DashboardService: outstandingPayments sums remaining correctly
- [ ] DashboardService: newPatientsThisMonth counts current month

### Backend E2E Tests

- [ ] GET /dashboard/stats — returns correct structure
- [ ] GET /dashboard/stats — values match real data
- [ ] GET /dashboard/stats — without auth → 401

### Frontend Tests

- [ ] Stats cards render with correct values
- [ ] Today's appointments list shows correct data
- [ ] Recent patients list shows correct data
- [ ] Quick action buttons navigate correctly
- [ ] Empty state when no data
- [ ] Dark mode + RTL visual check

## Completion Criteria

Dashboard shows real stats from the database. Quick actions work. All numbers are accurate.

## Notes

_(Add decisions or issues encountered here)_
