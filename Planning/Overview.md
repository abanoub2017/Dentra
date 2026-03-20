# Dentra — Project Planning Overview

## Status Legend

| Symbol | Meaning     |
| ------ | ----------- |
| ⬜     | Not Started |
| 🔵     | In Progress |
| ✅     | Completed   |
| 🧪     | Testing     |
| 🚫     | Blocked     |

## Phase Summary

| Phase | Name               | Status | FE  | BE  | Tests |
| ----- | ------------------ | ------ | --- | --- | ----- |
| 0     | Project Scaffold   | ✅     | ✅  | ✅  | ✅    |
| 1     | Authentication     | ✅     | ✅  | ✅  | ✅    |
| 2     | Layout Shell       | ✅     | ✅  | —   | ⬜    |
| 3     | Patient Management | 🔵     | ⬜  | ✅  | ⬜    |
| 4     | Visits & Payments  | ⬜     | ⬜  | ⬜  | ⬜    |
| 5     | Appointments       | ⬜     | ⬜  | ⬜  | ⬜    |
| 6     | Dashboard          | ⬜     | ⬜  | ⬜  | ⬜    |
| 7     | Excel Import       | ⬜     | ⬜  | ⬜  | ⬜    |
| 8     | Patient Portal     | ⬜     | ⬜  | ⬜  | ⬜    |
| 9     | Settings           | ⬜     | ⬜  | ⬜  | ⬜    |
| 10    | Polish & Deploy    | ⬜     | ⬜  | ⬜  | ⬜    |

## How to Update This File

After completing any phase step:

1. Change the status symbol in the table above
2. Update the individual phase file in `Planning/`
3. Note any blockers or deviations

## Build Order

```
Phase 0 (Scaffold) → Phase 1 (Auth) → Phase 2 (Layout) → Phase 3 (Patients)
→ Phase 4 (Visits/Payments) → Phase 5 (Appointments) → Phase 6 (Dashboard)
→ Phase 7 (Excel Import) → Phase 8 (Portal) → Phase 9 (Settings)
→ Phase 10 (Polish & Deploy)
```

Each phase depends on the previous one. Do not skip phases.
