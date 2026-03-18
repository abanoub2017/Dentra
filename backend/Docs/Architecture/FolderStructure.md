# Folder Structure — Dentra Backend (NestJS)

## Complete Structure

```
backend/
├── Docs/                              ← Project documentation (you are here)
│   ├── README.md
│   ├── Architecture/
│   ├── API/
│   ├── Tasks/
│   └── Testing/
│
├── src/
│   ├── main.ts                        ← App bootstrap (CORS, validation pipe, Helmet)
│   ├── app.module.ts                  ← Root module
│   │
│   ├── config/                        ← Configuration
│   │   └── configuration.ts           ← Environment config loader
│   │
│   ├── prisma/                        ← Prisma service module
│   │   ├── prisma.module.ts
│   │   └── prisma.service.ts          ← PrismaClient wrapper
│   │
│   ├── auth/                          ← Authentication module
│   │   ├── auth.module.ts
│   │   ├── auth.controller.ts         ← POST /auth/login, /auth/refresh, /auth/logout
│   │   ├── auth.service.ts            ← Login logic, token generation
│   │   ├── strategies/
│   │   │   ├── jwt.strategy.ts        ← Access token strategy
│   │   │   └── jwt-refresh.strategy.ts← Refresh token strategy
│   │   ├── guards/
│   │   │   ├── jwt-auth.guard.ts      ← Protects routes
│   │   │   └── roles.guard.ts         ← RBAC enforcement
│   │   ├── decorators/
│   │   │   ├── roles.decorator.ts     ← @Roles('DOCTOR')
│   │   │   └── current-user.decorator.ts ← @CurrentUser()
│   │   └── dto/
│   │       ├── login.dto.ts
│   │       └── refresh-token.dto.ts
│   │
│   ├── patients/                      ← Patient management module
│   │   ├── patients.module.ts
│   │   ├── patients.controller.ts     ← CRUD endpoints
│   │   ├── patients.service.ts        ← Business logic + QR generation
│   │   └── dto/
│   │       ├── create-patient.dto.ts
│   │       └── update-patient.dto.ts
│   │
│   ├── visits/                        ← Visit & treatment module
│   │   ├── visits.module.ts
│   │   ├── visits.controller.ts
│   │   ├── visits.service.ts
│   │   └── dto/
│   │       └── create-visit.dto.ts
│   │
│   ├── appointments/                  ← Appointment module
│   │   ├── appointments.module.ts
│   │   ├── appointments.controller.ts
│   │   ├── appointments.service.ts
│   │   └── dto/
│   │       ├── create-appointment.dto.ts
│   │       └── update-appointment.dto.ts
│   │
│   ├── payments/                      ← Payment module
│   │   ├── payments.module.ts
│   │   ├── payments.controller.ts
│   │   ├── payments.service.ts
│   │   └── dto/
│   │       ├── create-payment.dto.ts
│   │       └── update-payment.dto.ts
│   │
│   ├── dashboard/                     ← Dashboard stats module
│   │   ├── dashboard.module.ts
│   │   ├── dashboard.controller.ts
│   │   └── dashboard.service.ts
│   │
│   ├── import/                        ← Excel import module
│   │   ├── import.module.ts
│   │   ├── import.controller.ts
│   │   └── import.service.ts
│   │
│   ├── portal/                        ← Public patient portal module
│   │   ├── portal.module.ts
│   │   ├── portal.controller.ts
│   │   └── portal.service.ts
│   │
│   ├── settings/                      ← Settings & user management module
│   │   ├── settings.module.ts
│   │   ├── settings.controller.ts
│   │   └── settings.service.ts
│   │
│   └── common/                        ← Shared utilities
│       ├── filters/
│       │   └── http-exception.filter.ts ← Global error response format
│       ├── interceptors/
│       │   └── transform.interceptor.ts ← Response wrapper
│       └── pipes/
│           └── validation.pipe.ts       ← Global validation
│
├── prisma/
│   ├── schema.prisma                  ← Database schema
│   ├── seed.ts                        ← Demo data seeder
│   └── migrations/                    ← Auto-generated migration files
│
├── test/                              ← E2E tests
│   ├── app.e2e-spec.ts
│   ├── auth.e2e-spec.ts
│   ├── patients.e2e-spec.ts
│   └── jest-e2e.json
│
├── nest-cli.json
├── tsconfig.json
├── tsconfig.build.json
├── package.json
└── .env.example
```

## Key Rules

1. **One module per feature** — patients, visits, appointments, payments, etc.
2. **Controllers handle HTTP only** — parse request, call service, return response
3. **Services contain business logic** — database queries, calculations, validations
4. **DTOs validate input** — every POST/PATCH body has a DTO with class-validator decorators
5. **Prisma module is global** — injected into all services
6. **Common folder** — shared filters, interceptors, pipes used app-wide
