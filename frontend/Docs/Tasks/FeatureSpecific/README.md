# Feature-Specific Task Files

This folder contains individual task documentation files for each feature being built.

## Naming Convention

Each file follows: `FeatureName.md`

## Files Created as Features Are Built

| File                   | Phase    | Status      |
| ---------------------- | -------- | ----------- |
| `ProjectSetup.md`      | Phase 0  | Not Started |
| `Authentication.md`    | Phase 1  | Not Started |
| `LayoutShell.md`       | Phase 2  | Not Started |
| `PatientManagement.md` | Phase 3  | Not Started |
| `VisitsAndPayments.md` | Phase 4  | Not Started |
| `Appointments.md`      | Phase 5  | Not Started |
| `Dashboard.md`         | Phase 6  | Not Started |
| `ExcelImport.md`       | Phase 7  | Not Started |
| `PatientPortal.md`     | Phase 8  | Not Started |
| `Settings.md`          | Phase 9  | Not Started |
| `PolishAndDeploy.md`   | Phase 10 | Not Started |

## Template

Each feature file follows the structure defined in `../Template.md` plus:

```markdown
# [Feature Name]

## Scope

What this feature includes and excludes.

## Components Created

List of new components with their paths.

## Composables Created/Updated

List of composables affected.

## i18n Keys Added

Summary of new translation keys.

## API Endpoints Used

List of backend endpoints this feature relies on.

## Decisions & Notes

Any architectural decisions or deviations from the plan.

## Testing Summary

What was tested and results.
```
