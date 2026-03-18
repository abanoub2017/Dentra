# LLM Code Generation Prompt Package

## Dental Clinic Management System — Dentra

---

## HOW TO USE THIS DOCUMENT

This document contains a series of structured prompts to send to an LLM (Claude, GPT-4, Gemini, etc.) to build the Dentra system incrementally. Send each prompt in a **fresh conversation** or as a continuation of the same session. Always start with the **System Prompt** at the top of each conversation.

---

## MASTER SYSTEM PROMPT

_(Add this at the start of every coding conversation)_

```
You are a senior full-stack engineer building a SaaS dental clinic management platform called Dentra.

Tech Stack:
- Frontend: Nuxt.js 4 (Vue 3, TypeScript, Composition API)
- Styling: Tailwind CSS (with dark mode via class strategy) + shadcn-vue
- Backend: NestJS 11 (Node.js, TypeScript)
- Database: PostgreSQL with Prisma 7 ORM
- Auth: JWT (access + refresh tokens), RBAC (Doctor | Secretary | Patient)
- i18n: @nuxtjs/i18n with Arabic (RTL) and English (LTR) support
- QR: qrcode npm library
- Excel Import: multer + xlsx (SheetJS)
- Monorepo structure: /frontend (Nuxt 4) and /backend (NestJS)
- ALL app code lives inside the app/ directory (Nuxt 4 default srcDir)
- Use shared/ folder for TypeScript types shared across contexts
- Use createUseFetch factory (Nuxt 4.4) for the API layer composable
- useAsyncData keys must be unique and consistent per data set
- For i18n-dependent fetches, include locale in the key: `patient-${id}-${locale.value}`

Key requirements:
- ALL UI components must support dark mode (Tailwind dark: variants)
- ALL text must use i18n keys, never hardcoded strings
- ALL layouts must support RTL (Arabic) and LTR (English)
- Arabic font: Cairo or Tajawal | English font: Inter
- Multi-tenant: every DB query must be scoped to clinicId
- TypeScript strict mode throughout
- Clean, production-quality code only

When writing code:
1. Always write complete files, not partial snippets
2. Include TypeScript types for all props, functions, and API responses
3. Include both AR and EN i18n keys for any new text
4. Include dark mode classes for all UI elements
5. Add RTL-aware classes where layout direction matters
```

---

## PROMPT 01 — Project Setup

```
Set up the Dentra monorepo from scratch.

Tasks:
1. Create the root package.json for the monorepo workspace
2. Initialize the Nuxt 4 frontend in /frontend with:
   - TypeScript
   - Tailwind CSS (dark mode: 'class')
   - @nuxtjs/i18n (locales: ar, en — ar is default)
   - shadcn-vue installed
   - Cairo and Inter fonts via Google Fonts in nuxt.config.ts
   - Global CSS variables for light/dark color tokens
3. Initialize the NestJS backend in /backend with:
   - TypeScript strict mode
   - Prisma ORM connected to PostgreSQL
   - @nestjs/jwt for auth (custom AuthGuard, no Passport)
   - multer for file uploads
   - class-validator and class-transformer
4. Create the Prisma schema with all models:
   Clinic, User (with Role enum: DOCTOR | SECRETARY),
   Patient, Visit, Appointment (with Status enum),
   Payment, PatientToken
5. Create /frontend/locales/en.json and ar.json with placeholder keys for:
   nav, auth, dashboard, patients, visits, appointments, payments, portal, settings
6. Create a README.md with setup instructions

Output all files with complete content.
```

---

## PROMPT 02 — Authentication System

```
Build the complete authentication system for Dentra.

Backend tasks (NestJS):
1. AuthModule with:
   - POST /auth/login — email + password → returns accessToken + refreshToken
   - POST /auth/refresh — refreshToken → new accessToken
   - POST /auth/logout — invalidates refresh token
2. Custom JwtAuthGuard (validates access tokens directly, no Passport)
3. RolesGuard — enforces DOCTOR | SECRETARY role on routes
4. @Roles() decorator
5. AuthService with bcryptjs password hashing
6. DTOs: LoginDto with class-validator decorators

Frontend tasks (Nuxt):
1. useAuth composable:
   - login(email, password) function
   - logout() function
   - Stores tokens in httpOnly cookie or localStorage
   - Exposes: user, isLoggedIn, role, clinicId
2. /pages/login.vue:
   - Email + password form
   - Full dark mode support
   - RTL/LTR layout support
   - Arabic and English i18n strings
   - Error handling display
   - Redirect to /dashboard on success
3. Nuxt middleware: auth.ts — redirects unauthenticated users to /login
4. Update en.json and ar.json with all auth-related strings

Output all files completely.
```

---

## PROMPT 03 — Dashboard

```
Build the main dashboard for Dentra (Doctor and Secretary views).

Backend tasks (NestJS):
1. GET /dashboard/stats — returns:
   { totalPatients, todayAppointments, outstandingPayments, newPatientsThisMonth }
   All scoped to authenticated user's clinicId

Frontend tasks (Nuxt):
1. /layouts/app.vue — main app layout with:
   - Left sidebar (RTL: right sidebar) with navigation links
   - Top bar: clinic name, user avatar dropdown, notifications bell, language toggle (AR/EN), dark mode toggle
   - Main content slot
   - Sidebar collapses on mobile
   - Full dark mode support
   - RTL support (sidebar flips side, icons mirror)

2. /pages/dashboard/index.vue:
   - 4 stats cards: Total Patients | Today's Appointments | Outstanding Payments | New This Month
   - Today's Appointments list (time, patient name, status badge)
   - Recent Patients list (name, last visit, status)
   - Quick action buttons: + Add Patient | + Book Appointment
   - Uses useDashboard composable to fetch stats
   - Full dark mode + i18n + RTL

3. useDashboard composable — fetches /dashboard/stats

4. Update en.json and ar.json with all dashboard strings

Output all files completely.
```

---

## PROMPT 04 — Patient Management

```
Build the complete patient management module for Dentra.

Backend tasks (NestJS):
1. PatientsModule with:
   - GET /patients — list all patients for clinic (with search by name/phone, filter by status)
   - POST /patients — create new patient
   - GET /patients/:id — get patient full profile
   - PATCH /patients/:id — update patient
   - DELETE /patients/:id — archive/deactivate patient
   - All routes scoped to clinicId from JWT
2. On patient creation: auto-generate unique patientToken and QR code (base64 PNG)
3. DTOs: CreatePatientDto, UpdatePatientDto with validation

Frontend tasks (Nuxt):
1. /pages/patients/index.vue:
   - Search bar (name or phone)
   - Filter tabs: All | Active | Archived
   - Import from Excel button (opens import flow)
   - Add Patient button → opens modal
   - Table: Avatar (initials) | Name | Phone | Gender | Last Visit | Status badge | Actions (view, edit)
   - Pagination
   - Empty state when no patients
   - Full dark mode + i18n + RTL

2. /components/patients/PatientFormModal.vue:
   - Fields: Full Name | Phone | Gender (select) | Date of Birth | Medical Notes
   - Works for both Add and Edit (prop: patient?)
   - Validation + error display
   - Dark mode + i18n + RTL

3. /pages/patients/[id].vue — Patient Profile:
   - Header: avatar (initials circle), name, phone, age, gender, patient ID, QR code display + download button
   - Tabs: Overview | Visit History | Treatment Plan | Appointments | Payments
   - Each tab loads its data lazily
   - Share portal link button
   - Dark mode + i18n + RTL

4. usePatients composable — all patient API calls

5. Update i18n files with all patient-related strings

Output all files completely.
```

---

## PROMPT 05 — Excel Import

```
Build the Excel patient import feature for Dentra.

Backend tasks (NestJS):
1. ImportModule:
   - POST /import/patients — accepts multipart file upload (.xlsx or .csv)
   - Parses with SheetJS (xlsx library)
   - Validates columns: Full Name (required), Phone (required), Gender, Date of Birth, Medical Notes
   - Returns preview: { valid: Patient[], invalid: { row, errors }[] }
   - POST /import/patients/confirm — takes validated data, batch inserts patients
   - GET /import/template — returns downloadable Excel template file
2. Scoped to authenticated clinicId

Frontend tasks (Nuxt):
1. /pages/patients/import.vue — 3-step wizard:
   Step 1 — Upload:
   - Drag & drop zone + file browser
   - "Download Template" button
   - Accepted formats: .xlsx, .csv
   - File size limit display

   Step 2 — Preview:
   - Table showing parsed patients
   - Green rows = valid | Red rows = invalid with error reason
   - Summary: "X patients will be imported, Y rows have errors"
   - Back button | Proceed button

   Step 3 — Confirm:
   - Import summary
   - Import button
   - After import: success message + "View Patients" button

2. useImport composable

3. Update i18n files with all import strings

Output all files completely.
```

---

## PROMPT 06 — Visits & Treatment

```
Build the visit and treatment recording module for Dentra.

Backend tasks (NestJS):
1. VisitsModule:
   - POST /visits — create new visit for a patient
   - GET /visits/patient/:patientId — list all visits for a patient
   - GET /visits/:id — get single visit
   - PATCH /visits/:id — update visit
2. On visit creation: optionally create a Payment record with cost/paid/remaining
3. DTOs: CreateVisitDto (patientId, diagnosis, treatment, notes, followUpDate, cost, amountPaid)

Frontend tasks (Nuxt):
1. /pages/patients/[id]/visits/new.vue — Add Visit form:
   - Patient name in header (readonly)
   - Date (auto-filled, editable)
   - Diagnosis (textarea)
   - Treatment Performed (textarea)
   - Notes (textarea)
   - Follow-up Date (date picker)
   - Treatment Cost (number)
   - Amount Paid (number)
   - Remaining (auto-calculated, read-only field)
   - Save Visit button | Cancel button
   - Dark mode + i18n + RTL

2. /components/visits/VisitCard.vue:
   - Display a single visit: date, diagnosis, treatment, notes, follow-up date
   - Used in Patient Profile → Visit History tab
   - Expandable/collapsible
   - Dark mode + i18n + RTL

3. useVisits composable

4. Update i18n files

Output all files completely.
```

---

## PROMPT 07 — Appointments Calendar

```
Build the appointment management and calendar module for Dentra.

Backend tasks (NestJS):
1. AppointmentsModule:
   - GET /appointments — list appointments (filter by date range, patient, status)
   - POST /appointments — create appointment
   - PATCH /appointments/:id — update appointment (reschedule, change status)
   - DELETE /appointments/:id — cancel appointment
   - GET /appointments/today — today's appointments for dashboard
2. Status enum: SCHEDULED | COMPLETED | CANCELLED

Frontend tasks (Nuxt):
1. /pages/appointments/index.vue:
   - Month/Week/Day toggle view
   - Calendar grid — show appointments as colored blocks by status
   - Color legend: Scheduled (blue) | Completed (green) | Cancelled (gray)
   - Click on appointment → opens detail panel
   - + Add Appointment button (floating action)
   - Today button to jump to current date
   - Navigation: previous/next period arrows
   - Dark mode + i18n + RTL (calendar layout mirrors in RTL)

2. /components/appointments/AppointmentModal.vue — Add/Edit modal:
   - Patient search (autocomplete by name or phone)
   - Date picker
   - Time picker (start time + end time)
   - Notes textarea
   - Status select (for editing)
   - Save | Cancel buttons
   - Dark mode + i18n + RTL

3. useAppointments composable

4. Update i18n files with all appointment strings

Output all files completely.
```

---

## PROMPT 08 — Payments

```
Build the payment tracking module for Dentra.

Backend tasks (NestJS):
1. PaymentsModule:
   - GET /payments — list all payments for clinic (filter by patient, date range, status)
   - POST /payments — record payment
   - PATCH /payments/:id — update payment
   - GET /payments/summary — { totalBilled, totalCollected, totalOutstanding }
2. Payment fields: patientId, visitId (optional), cost, amountPaid, remaining (auto-calculated), date, notes

Frontend tasks (Nuxt):
1. /pages/payments/index.vue:
   - Summary cards: Total Billed | Total Collected | Total Outstanding
   - Filters: patient search, date range picker
   - Table: Patient | Visit Date | Treatment Cost | Amount Paid | Remaining | Status badge | Date
   - Status: Paid (green) | Partial (orange) | Unpaid (red)
   - Export to Excel button
   - Dark mode + i18n + RTL

2. /components/payments/PaymentFormModal.vue:
   - Patient select
   - Cost input
   - Amount Paid input
   - Remaining (auto-calculated display)
   - Notes textarea
   - Date picker
   - Save | Cancel
   - Dark mode + i18n + RTL

3. usePayments composable

4. Update i18n files

Output all files completely.
```

---

## PROMPT 09 — Patient Portal (Public Page)

```
Build the public patient portal for Dentra — accessible via QR code or secure link, no login required.

Backend tasks (NestJS):
1. PortalModule (public, no auth guard):
   - GET /portal/:token — validates token, returns patient data:
     { patient: { name, id }, visits, upcomingAppointment, payments }
   - Token looked up from PatientToken table
   - Returns 404 if token not found

Frontend tasks (Nuxt):
1. /pages/portal/[token].vue — standalone page (uses different layout: portal-layout):
   - No sidebar, no app navigation
   - Header: Dentra logo + clinic name
   - Language toggle (AR/EN) — visible and working
   - Dark mode toggle — visible and working
   - Patient greeting: "Hello, {patient name}"
   - Tabs (touch-friendly):
     * My Treatment — visit cards (date, diagnosis, treatment, doctor notes)
     * My Appointments — upcoming appointment card (date, time, note)
     * My Payments — table (treatment | cost | paid | remaining | status)
   - Read-only — no edit buttons anywhere
   - Footer: "Powered by Dentra"
   - Handle loading state, error state (invalid/expired token)
   - Full dark mode + i18n + RTL support

2. /layouts/portal.vue — minimal layout for patient portal (no sidebar, no auth)

3. usePortal composable — fetches /portal/:token

4. Update i18n files with all portal strings (patient-facing language, friendly tone)

Output all files completely.
```

---

## PROMPT 10 — Settings & User Management

```
Build the settings page and user management for Dentra.

Backend tasks (NestJS):
1. SettingsModule:
   - GET /settings/clinic — get clinic profile
   - PATCH /settings/clinic — update clinic name, address, phone
   - GET /settings/users — list clinic users (Doctor role only)
   - POST /settings/users — invite/add user to clinic
   - DELETE /settings/users/:id — remove user

Frontend tasks (Nuxt):
1. /pages/settings/index.vue with tabs:
   Tab 1 — Clinic Profile:
   - Clinic name, address, phone inputs
   - Save button

   Tab 2 — Team Members (Doctor only):
   - List of users with role badge
   - Add User button → modal with: name, email, role select (Doctor/Secretary), password
   - Remove user button (with confirm)

   Tab 3 — Preferences:
   - Default Language select (AR / EN)
   - Default Theme select (Light / Dark / System)
   - Save preferences button

   Tab 4 — Account:
   - Change password form: current password | new password | confirm
   - Save button

   Tab 5 — Subscription:
   - Current plan display
   - Upgrade button (placeholder)

2. All tabs: dark mode + i18n + RTL

3. useSettings and useUsers composables

4. Update i18n files

Output all files completely.
```

---

## FINAL INTEGRATION PROMPT

```
The Dentra codebase is complete. Now do the following final integration tasks:

1. Ensure all Nuxt pages use the correct layout:
   - App pages (dashboard, patients, appointments, payments, settings) → app layout
   - Login page → no layout (blank)
   - Patient portal → portal layout

2. Add a global error handler in Nuxt for API errors (401, 403, 404, 500)

3. Add a global loading state composable (useLoading) used across all pages

4. Add Nuxt middleware:
   - auth.ts — protects all /dashboard, /patients, /appointments, /payments, /settings routes
   - guest.ts — redirects logged-in users away from /login

5. Add the following to the NestJS main.ts:
   - Global validation pipe
   - CORS configuration for frontend domain
   - Helmet for security headers
   - Global exception filter with consistent error response format

6. Create a Prisma seed file (prisma/seed.ts) that creates:
   - 1 demo clinic
   - 1 Doctor user (email: doctor@demo.com, password: Demo1234!)
   - 1 Secretary user (email: secretary@demo.com, password: Demo1234!)
   - 5 sample patients with visits, appointments, and payments

7. Update the README.md with:
   - Full setup instructions
   - Demo credentials
   - Environment variable documentation
   - Deployment guide (Vercel + Railway)

Output all files completely.
```
