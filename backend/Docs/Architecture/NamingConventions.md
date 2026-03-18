# Naming Conventions — Dentra Backend (NestJS)

## Files & Folders

| Type             | Convention                            | Example                               |
| ---------------- | ------------------------------------- | ------------------------------------- |
| **Modules**      | `kebab-case.module.ts`                | `patients.module.ts`                  |
| **Controllers**  | `kebab-case.controller.ts`            | `patients.controller.ts`              |
| **Services**     | `kebab-case.service.ts`               | `patients.service.ts`                 |
| **DTOs**         | `kebab-case.dto.ts`                   | `create-patient.dto.ts`               |
| **Guards**       | `kebab-case.guard.ts`                 | `jwt-auth.guard.ts`, `roles.guard.ts` |
| **Strategies**   | `kebab-case.strategy.ts`              | `jwt.strategy.ts`                     |
| **Decorators**   | `kebab-case.decorator.ts`             | `roles.decorator.ts`                  |
| **Filters**      | `kebab-case.filter.ts`                | `http-exception.filter.ts`            |
| **Interceptors** | `kebab-case.interceptor.ts`           | `transform.interceptor.ts`            |
| **Pipes**        | `kebab-case.pipe.ts`                  | `validation.pipe.ts`                  |
| **Test files**   | `kebab-case.spec.ts` / `.e2e-spec.ts` | `patients.service.spec.ts`            |
| **Folders**      | `kebab-case`                          | `patients/`, `auth/`, `common/`       |

## TypeScript

| Type                  | Convention                           | Example                                      |
| --------------------- | ------------------------------------ | -------------------------------------------- |
| **Classes**           | `PascalCase`                         | `PatientsService`, `JwtAuthGuard`            |
| **Interfaces**        | `PascalCase`                         | `JwtPayload`, `PaginatedResponse<T>`         |
| **DTOs**              | `PascalCase`                         | `CreatePatientDto`, `UpdatePatientDto`       |
| **Enums**             | `PascalCase` (values: `UPPER_SNAKE`) | `Role.DOCTOR`, `AppointmentStatus.SCHEDULED` |
| **Variables**         | `camelCase`                          | `patientList`, `clinicId`                    |
| **Constants**         | `UPPER_SNAKE_CASE`                   | `JWT_EXPIRES_IN`, `MAX_FILE_SIZE`            |
| **Functions/Methods** | `camelCase`                          | `findAll()`, `createPatient()`               |
| **Decorators**        | `PascalCase`                         | `@Roles()`, `@CurrentUser()`                 |

## REST API Endpoints

| Convention        | Example                                   |
| ----------------- | ----------------------------------------- |
| **Resource name** | Plural noun: `/patients`, `/appointments` |
| **List**          | `GET /patients`                           |
| **Get one**       | `GET /patients/:id`                       |
| **Create**        | `POST /patients`                          |
| **Update**        | `PATCH /patients/:id`                     |
| **Delete**        | `DELETE /patients/:id`                    |
| **Sub-resource**  | `GET /visits/patient/:patientId`          |
| **Action**        | `POST /import/patients/confirm`           |
| **Dashboard**     | `GET /dashboard/stats`                    |

## Prisma Schema

| Type                | Convention                    | Example                             |
| ------------------- | ----------------------------- | ----------------------------------- |
| **Model name**      | `PascalCase` (singular)       | `Patient`, `Visit`, `Appointment`   |
| **Field name**      | `camelCase`                   | `fullName`, `clinicId`, `createdAt` |
| **Enum name**       | `PascalCase`                  | `Role`, `AppointmentStatus`         |
| **Enum value**      | `UPPER_SNAKE_CASE`            | `DOCTOR`, `SCHEDULED`, `CANCELLED`  |
| **Relation fields** | `camelCase` (singular/plural) | `clinic`, `patients`, `visits`      |
| **Foreign key**     | `camelCase` + `Id`            | `clinicId`, `patientId`, `visitId`  |

## DTO Naming

| Action           | DTO Name           |
| ---------------- | ------------------ |
| Create resource  | `CreatePatientDto` |
| Update resource  | `UpdatePatientDto` |
| Query parameters | `QueryPatientsDto` |
| Login            | `LoginDto`         |
| Refresh token    | `RefreshTokenDto`  |

## Service Method Names

| Action         | Method Name                 |
| -------------- | --------------------------- |
| List all       | `findAll(clinicId)`         |
| Find one       | `findOne(clinicId, id)`     |
| Create         | `create(clinicId, dto)`     |
| Update         | `update(clinicId, id, dto)` |
| Delete/Archive | `remove(clinicId, id)`      |
| Aggregate      | `getStats(clinicId)`        |

## Rules

1. Always `clinicId` as the first parameter in service methods
2. DTOs always end with `Dto`
3. Controllers match their route path: `@Controller('patients')` → `patients.controller.ts`
4. One file per class — no multi-class files
5. Test files sit next to the file they test: `patients.service.ts` → `patients.service.spec.ts`
