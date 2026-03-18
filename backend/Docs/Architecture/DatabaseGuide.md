# Database Guide — Dentra Backend

## Database: PostgreSQL (Neon)

Dentra uses PostgreSQL hosted on **Neon** (serverless). Database access via **Prisma 7 ORM**.

> **Prisma 7 Note:** Generator uses `prisma-client` (not `prisma-client-js`). Supports nested transaction rollbacks via savepoints, LRU query caching, and partial indexes.

## Schema Overview

```
Clinic (1) ──→ (N) User
Clinic (1) ──→ (N) Patient
Patient (1) ──→ (N) Visit
Patient (1) ──→ (N) Appointment
Patient (1) ──→ (N) Payment
Patient (1) ──→ (1) PatientToken
Visit (1) ──→ (0..N) Payment (optional link)
```

## Models

### Clinic

Tenant root. All data is scoped to a clinic.

| Field     | Type     | Notes               |
| --------- | -------- | ------------------- |
| id        | UUID     | Primary key         |
| name      | String   | Clinic display name |
| address   | String?  | Optional            |
| phone     | String?  | Optional            |
| createdAt | DateTime | Auto                |

### User

Clinic staff (Doctor or Secretary).

| Field    | Type        | Notes                  |
| -------- | ----------- | ---------------------- |
| id       | UUID        | Primary key            |
| clinicId | UUID        | FK → Clinic            |
| name     | String      | Full name              |
| email    | String      | Unique, used for login |
| password | String      | bcryptjs hashed        |
| role     | Role (enum) | DOCTOR or SECRETARY    |

### Patient

| Field        | Type      | Notes                        |
| ------------ | --------- | ---------------------------- |
| id           | UUID      | Primary key                  |
| clinicId     | UUID      | FK → Clinic                  |
| fullName     | String    |                              |
| phone        | String    |                              |
| gender       | String    | MALE or FEMALE               |
| dateOfBirth  | DateTime? | Optional                     |
| medicalNotes | String?   | Optional                     |
| status       | String    | ACTIVE (default) or ARCHIVED |
| createdAt    | DateTime  | Auto                         |

### Visit

| Field        | Type      | Notes        |
| ------------ | --------- | ------------ |
| id           | UUID      | Primary key  |
| patientId    | UUID      | FK → Patient |
| diagnosis    | String    |              |
| treatment    | String    |              |
| notes        | String?   | Optional     |
| followUpDate | DateTime? | Optional     |
| cost         | Float     | Default 0    |
| amountPaid   | Float     | Default 0    |
| createdAt    | DateTime  | Auto         |

### Appointment

| Field     | Type              | Notes                           |
| --------- | ----------------- | ------------------------------- |
| id        | UUID              | Primary key                     |
| patientId | UUID              | FK → Patient                    |
| date      | DateTime          |                                 |
| startTime | String            | e.g., "09:00"                   |
| endTime   | String            | e.g., "09:30"                   |
| notes     | String?           | Optional                        |
| status    | AppointmentStatus | SCHEDULED, COMPLETED, CANCELLED |

### Payment

| Field      | Type     | Notes                              |
| ---------- | -------- | ---------------------------------- |
| id         | UUID     | Primary key                        |
| patientId  | UUID     | FK → Patient                       |
| visitId    | String?  | Optional FK → Visit                |
| cost       | Float    | Total treatment cost               |
| amountPaid | Float    | Amount paid so far                 |
| remaining  | Float    | Auto-calculated: cost - amountPaid |
| notes      | String?  | Optional                           |
| date       | DateTime | Auto                               |

### PatientToken

| Field     | Type   | Notes                         |
| --------- | ------ | ----------------------------- |
| id        | UUID   | Primary key                   |
| patientId | UUID   | Unique FK → Patient           |
| token     | String | Unique UUID for portal access |

## Multi-Tenant Rules

1. **Every query MUST include `clinicId`** in the `WHERE` clause
2. **clinicId comes from JWT** — never from request body or params
3. **Never use `findMany()` without clinicId** — this leaks data across tenants
4. The only exception: `PortalService` looks up by `PatientToken.token` (public)

```typescript
// ✅ CORRECT
this.prisma.patient.findMany({ where: { clinicId } });

// ❌ WRONG — returns ALL patients across ALL clinics
this.prisma.patient.findMany();

// ❌ WRONG — trusts client input
this.prisma.patient.findMany({ where: { clinicId: req.body.clinicId } });
```

## Migrations

```bash
# Create new migration after schema change
npx prisma migrate dev --name description-of-change

# Apply migrations in production
npx prisma migrate deploy

# Reset database (development only)
npx prisma migrate reset

# Open Prisma Studio (visual DB browser)
npx prisma studio
```

## Seeding

```bash
# Run seed script
npx prisma db seed
```

Seed creates:

- 1 demo clinic ("Dentra Demo Clinic")
- 1 Doctor (doctor@demo.com / Demo1234!)
- 1 Secretary (secretary@demo.com / Demo1234!)
- 5 sample patients with visits, appointments, and payments
