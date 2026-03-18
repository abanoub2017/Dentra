# Phase 7 — Excel Import

**Status:** ⬜ Not Started  
**Depends on:** Phase 3 (Patient Management)

---

## Objectives

Build the Excel patient import feature — upload, validate, preview, and batch import.

## Steps

### Backend

- [ ] Create `ImportModule` (module, controller, service)
- [ ] `POST /import/patients` — accepts multipart .xlsx/.csv upload
  - [ ] Parse with SheetJS (xlsx library)
  - [ ] Validate columns: Full Name (required), Phone (required), Gender, Date of Birth, Medical Notes
  - [ ] Return: `{ valid: Patient[], invalid: { row, errors }[] }`
- [ ] `POST /import/patients/confirm` — batch insert validated patients
  - [ ] Auto-generate PatientToken + QR for each
- [ ] `GET /import/template` — download Excel template file
- [ ] File size limit: 5MB
- [ ] Scoped to authenticated clinicId

### Frontend

- [ ] Create `app/composables/useImport.ts`
- [ ] Create `app/pages/patients/import.vue` — 3-step wizard
  - [ ] **Step 1 — Upload:**
    - [ ] Drag & drop zone + file browser
    - [ ] "Download Template" button
    - [ ] Accepted: .xlsx, .csv
    - [ ] File size limit display
  - [ ] **Step 2 — Preview:**
    - [ ] Table: parsed patients
    - [ ] Green rows = valid, Red rows = invalid with error reason
    - [ ] Summary: "X patients will be imported, Y rows have errors"
    - [ ] Back button, Proceed button
  - [ ] **Step 3 — Confirm:**
    - [ ] Import summary
    - [ ] Import button with spinner
    - [ ] Success: "X patients imported" + "View Patients" button
- [ ] Step indicator component (1 → 2 → 3)
- [ ] Update i18n files with import strings

## Testing — Phase 7

### Backend Unit Tests

- [ ] ImportService: parse valid .xlsx returns correct patients
- [ ] ImportService: parse .csv works
- [ ] ImportService: missing required columns rejected
- [ ] ImportService: invalid rows flagged with errors
- [ ] ImportService: confirm batch creates patients with tokens
- [ ] ImportService: template file generates correctly

### Backend E2E Tests

- [ ] POST /import/patients — valid file → 200 + preview
- [ ] POST /import/patients — invalid file type → 400
- [ ] POST /import/patients — file too large → 400
- [ ] POST /import/patients/confirm — creates patients
- [ ] GET /import/template — returns .xlsx file

### Frontend Tests

- [ ] Drag & drop accepts valid files
- [ ] Rejects non-.xlsx/.csv files
- [ ] Preview table shows valid/invalid rows
- [ ] Confirm step creates patients
- [ ] Step navigation works (forward/back)
- [ ] Dark mode + RTL visual check

## Completion Criteria

Upload an Excel file, see a validated preview, confirm import, patients appear in the patient list.

## Notes

_(Add decisions or issues encountered here)_
