# Naming Conventions — Dentra Frontend

## Files & Folders

| Type            | Convention                             | Example                                   |
| --------------- | -------------------------------------- | ----------------------------------------- |
| **Pages**       | `kebab-case` or `index.vue`            | `patients/index.vue`, `patients/[id].vue` |
| **Components**  | `PascalCase.vue`                       | `PatientCard.vue`, `AppSidebar.vue`       |
| **Composables** | `camelCase.ts` with `use` prefix       | `usePatients.ts`, `useAuth.ts`            |
| **Types**       | `kebab-case.types.ts`                  | `patient.types.ts`, `auth.types.ts`       |
| **Utils**       | `kebab-case.utils.ts`                  | `date.utils.ts`, `currency.utils.ts`      |
| **Middleware**  | `kebab-case.ts`                        | `auth.ts`, `guest.ts`                     |
| **Plugins**     | `kebab-case.client.ts` or `.server.ts` | `theme.client.ts`                         |
| **Locales**     | `lang-code.json`                       | `ar.json`, `en.json`                      |
| **Folders**     | `kebab-case`                           | `patients/`, `style-guide/`               |

## TypeScript

| Type            | Convention                           | Example                                |
| --------------- | ------------------------------------ | -------------------------------------- |
| **Interfaces**  | `PascalCase`                         | `Patient`, `CreatePatientDto`          |
| **Types**       | `PascalCase`                         | `AppointmentStatus`, `UserRole`        |
| **Enums**       | `PascalCase` (values: `UPPER_SNAKE`) | `Role.DOCTOR`, `Status.SCHEDULED`      |
| **Variables**   | `camelCase`                          | `patientList`, `isLoading`             |
| **Constants**   | `UPPER_SNAKE_CASE`                   | `MAX_FILE_SIZE`, `API_TIMEOUT`         |
| **Functions**   | `camelCase`                          | `formatDate()`, `calculateRemaining()` |
| **Composables** | `camelCase` with `use` prefix        | `usePatients()`, `useAuth()`           |

## Component Names (Nuxt 4 Auto-Import)

Nuxt 4 generates component names based on folder + file path:

```
app/components/ui/Button.vue             → Button
app/components/shared/AppSidebar.vue     → SharedAppSidebar
app/components/patients/PatientCard.vue  → PatientsPatientCard
app/components/dashboard/StatCard.vue    → DashboardStatCard
```

Use these full names explicitly in templates for clarity:

```vue
<!-- ✅ Clear -->
<PatientsPatientCard :patient="patient" />
<DashboardStatCard :stat="stat" />

<!-- Also fine — Nuxt resolves both -->
<PatientCard :patient="patient" />
```

## i18n Keys

Flat, dot-separated, descriptive:

```json
{
  "nav.dashboard": "Dashboard",
  "nav.patients": "Patients",
  "patients.title": "Patient List",
  "patients.add": "Add Patient",
  "patients.emptyTitle": "No patients yet",
  "patients.form.fullName": "Full Name",
  "patients.form.phone": "Phone Number",
  "common.save": "Save",
  "common.cancel": "Cancel",
  "common.delete": "Delete",
  "status.active": "Active",
  "status.archived": "Archived"
}
```

**Structure:** `module.section.key`

## CSS Classes

- Use Tailwind utilities — no custom CSS class names unless unavoidable
- CSS variables: `--color-[token-name]` (e.g., `--color-primary`, `--color-text-secondary`)

## API Endpoints (Frontend Perspective)

Composable functions mirror the API:

| Composable                       | Method | Endpoint        |
| -------------------------------- | ------ | --------------- |
| `usePatients().getAll()`         | GET    | `/patients`     |
| `usePatients().create(data)`     | POST   | `/patients`     |
| `usePatients().getById(id)`      | GET    | `/patients/:id` |
| `usePatients().update(id, data)` | PATCH  | `/patients/:id` |
| `usePatients().remove(id)`       | DELETE | `/patients/:id` |

## Rules

1. Be consistent — if you name one file `PatientCard.vue`, don't name another `payment-form.vue`
2. Composables always start with `use`
3. Types always end with `.types.ts`
4. Never abbreviate in file names — `PatientFormModal.vue`, not `PatFormMdl.vue`
5. i18n keys are always lowercase and dot-separated
