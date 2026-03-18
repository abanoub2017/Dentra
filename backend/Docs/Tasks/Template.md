# Task Template — Dentra Backend

## Before Starting Any New Task

Read this checklist before writing a single line of code.

---

## Pre-Development Checklist

- [ ] **Read the feature spec** — `Docs/Tasks/FeatureSpecific/[FeatureName].md`
- [ ] **Check Prisma schema** — does the model exist? Need a migration?
- [ ] **Check existing modules** — can you extend an existing service?
- [ ] **Identify endpoints** — list all routes needed with methods and roles
- [ ] **Identify DTOs** — list all input DTOs with their fields and validations

## Development Checklist

### Architecture

- [ ] Module created/updated in correct folder (`src/[module]/`)
- [ ] Controller handles HTTP only (no business logic)
- [ ] Service contains all business logic
- [ ] DTOs created with class-validator decorators
- [ ] Module registered in `app.module.ts`

### Multi-Tenant Security

- [ ] ALL queries include `clinicId` in WHERE clause
- [ ] clinicId extracted from JWT (not from request body)
- [ ] Resource not found checks include clinicId
- [ ] No data leaks across tenants

### Authentication & Authorization

- [ ] `@UseGuards(JwtAuthGuard)` on controller or individual routes
- [ ] `@Roles()` decorator with correct roles
- [ ] `@CurrentUser()` used to extract user context
- [ ] Public routes (portal) explicitly have NO guard

### Validation

- [ ] All body inputs have DTOs with validation decorators
- [ ] Custom error messages on all validators
- [ ] `@MaxLength` on string fields
- [ ] `@Min(0)` on numeric fields
- [ ] UUID validation on ID parameters

### Error Handling

- [ ] Uses NestJS exception classes (NotFoundException, etc.)
- [ ] User-friendly error messages
- [ ] No internal details exposed in errors
- [ ] All "not found" checks include clinicId

### TypeScript

- [ ] All parameters and returns typed
- [ ] No `any` types
- [ ] Strict mode passes with no errors

### Testing

- [ ] Unit tests for service methods
- [ ] E2E tests for controller endpoints
- [ ] Test with correct and incorrect roles
- [ ] Test multi-tenant isolation (Clinic A can't see Clinic B data)
- [ ] Test validation (invalid input returns 400)

## Post-Development

- [ ] Run all tests — `npm run test` and `npm run test:e2e`
- [ ] Run Prisma migration if schema changed
- [ ] Update Planning phase status
- [ ] Document decisions in the task file
