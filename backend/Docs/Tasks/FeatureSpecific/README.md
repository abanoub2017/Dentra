# Feature-Specific Task Files — Backend

This folder contains individual task documentation files for each backend feature.

## Naming Convention

Each file follows: `FeatureName.md`

## Files Created as Features Are Built

| File                   | Phase   | Status      |
| ---------------------- | ------- | ----------- |
| `ProjectSetup.md`      | Phase 0 | Not Started |
| `Authentication.md`    | Phase 1 | Not Started |
| `PatientManagement.md` | Phase 3 | Not Started |
| `VisitsAndPayments.md` | Phase 4 | Not Started |
| `Appointments.md`      | Phase 5 | Not Started |
| `Dashboard.md`         | Phase 6 | Not Started |
| `ExcelImport.md`       | Phase 7 | Not Started |
| `PatientPortal.md`     | Phase 8 | Not Started |
| `Settings.md`          | Phase 9 | Not Started |

## Template

Each feature file should include:

```markdown
# [Feature Name] — Backend

## Scope

Endpoints and business logic included.

## Endpoints Created

| Method | Path | Roles | Description |

## DTOs Created

List of DTOs with their fields.

## Prisma Schema Changes

New models, fields, or migrations.

## Service Methods

List of service methods with signatures.

## Testing Summary

Unit tests and e2e tests written and results.

## Decisions & Notes

Architectural decisions or deviations.
```
