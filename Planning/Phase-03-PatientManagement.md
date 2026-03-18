# Phase 3 — Patient Management

**Status:** ⬜ Not Started  
**Depends on:** Phase 2 (Layout Shell)

---

## Objectives

Build the complete patient CRUD system — list, create, view profile, edit, archive, search, and QR code generation.

## Steps

### Backend

- [ ] Create `PatientsModule` (module, controller, service)
- [ ] `GET /patients` — list with search (name/phone), filter (status), pagination
- [ ] `POST /patients` — create patient + auto-generate PatientToken + QR code
- [ ] `GET /patients/:id` — full patient profile with visits, appointments, payments
- [ ] `PATCH /patients/:id` — update patient
- [ ] `DELETE /patients/:id` — archive (set status to ARCHIVED)
- [ ] Create `CreatePatientDto` and `UpdatePatientDto`
- [ ] Create `QueryPatientsDto` (search, status, page, limit)
- [ ] All queries scoped to `clinicId`

### Frontend

- [ ] Create `app/composables/usePatients.ts`
- [ ] Create `app/pages/patients/index.vue` — Patient List
  - [ ] Search bar (debounced)
  - [ ] Filter tabs: All | Active | Archived
  - [ ] Add Patient button → opens modal
  - [ ] Patient table with columns: Avatar, Name, Phone, Gender, Last Visit, Status, Actions
  - [ ] Pagination
  - [ ] Empty state
- [ ] Create `app/components/patients/PatientTable.vue`
- [ ] Create `app/components/patients/PatientFormModal.vue`
  - [ ] Fields: Full Name, Phone, Gender (select), Date of Birth, Medical Notes
  - [ ] Works for both Add and Edit
  - [ ] Validation + error display
- [ ] Create `app/components/patients/PatientCard.vue`
- [ ] Create `app/pages/patients/[id].vue` — Patient Profile
  - [ ] Header: avatar, name, phone, age, gender, patient ID
  - [ ] QR code display + download button
  - [ ] Tabs: Overview | Visit History | Appointments | Payments
  - [ ] Share portal link button
- [ ] Update i18n files with all patient strings

## Testing — Phase 3

### Backend Unit Tests

- [ ] PatientsService: findAll scoped to clinicId
- [ ] PatientsService: findAll with search filter
- [ ] PatientsService: findAll with status filter
- [ ] PatientsService: create generates PatientToken
- [ ] PatientsService: findOne returns 404 for wrong clinicId
- [ ] PatientsService: archive sets status to ARCHIVED

### Backend E2E Tests

- [ ] GET /patients — returns list for authenticated clinic
- [ ] GET /patients?search=Ahmed — filters by name
- [ ] POST /patients — creates with valid data → 201
- [ ] POST /patients — invalid data → 400
- [ ] GET /patients/:id — returns profile
- [ ] GET /patients/:id — wrong clinic → 404
- [ ] PATCH /patients/:id — updates correctly
- [ ] DELETE /patients/:id — archives patient

### Frontend Tests

- [ ] Patient list renders from API data
- [ ] Search filters results (debounced)
- [ ] Add patient modal opens, validates, submits
- [ ] Edit patient modal pre-fills data
- [ ] Patient profile displays correctly
- [ ] QR code renders and download works
- [ ] Empty state shows when no patients
- [ ] Dark mode + RTL visual check

## Completion Criteria

Full patient CRUD flow works: create → list → search → view profile → edit → archive. QR code generates on creation.

## Notes

_(Add decisions or issues encountered here)_
