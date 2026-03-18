# Task Template — Dentra Frontend

## Before Starting Any New Task

Read this checklist before writing a single line of code.

---

## Pre-Development Checklist

- [ ] **Read the feature spec** — `Docs/Tasks/FeatureSpecific/[FeatureName].md`
- [ ] **Review related design** — check Figma or design system docs for this screen
- [ ] **Check existing components** — can you reuse PatientCard, StatCard, etc.?
- [ ] **Check existing composables** — does the API integration already exist?
- [ ] **Identify i18n keys** — list ALL text strings this feature introduces

## Development Checklist

### Architecture

- [ ] Component is in the correct folder (`components/[module]/`)
- [ ] Composable exists or created in `composables/`
- [ ] Shared types added/updated in `shared/types/`
- [ ] Page route is correct and matches navigation

### Design System Compliance

- [ ] Uses colors from CSS variables only (no hardcoded hex)
- [ ] Uses typography from the type scale (no arbitrary sizes)
- [ ] Uses spacing from the scale (no arbitrary px values)
- [ ] Uses border radius from tokens (sm/md/lg/full)
- [ ] Shadows follow light/dark rules

### Dark Mode

- [ ] All backgrounds use `--color-background` or `--color-surface`
- [ ] All text uses `--color-text-primary` or `--color-text-secondary`
- [ ] Shadows replaced with borders in dark mode
- [ ] Tested visually in dark mode — no invisible/unreadable elements

### RTL / i18n

- [ ] All text uses `$t('key')` — no hardcoded strings
- [ ] `ar.json` and `en.json` updated with new keys
- [ ] Uses `ms-`/`me-` instead of `ml-`/`mr-` for spacing
- [ ] Directional icons flip in RTL (arrows, chevrons)
- [ ] Tested visually in Arabic (RTL) mode

### Responsiveness

- [ ] Works at 1440px (desktop)
- [ ] Works at 768px (tablet — sidebar collapses)
- [ ] Works at 375px (mobile)

### States

- [ ] Loading state (Skeleton or spinner)
- [ ] Empty state (no data message + action)
- [ ] Error state (error message + retry)
- [ ] Success feedback (toast notification)

### TypeScript

- [ ] All props have TypeScript interfaces
- [ ] All function parameters and returns are typed
- [ ] No `any` types
- [ ] Strict mode passes with no errors

### Testing

- [ ] Unit tests for composable logic
- [ ] Component tests for UI behavior
- [ ] Tested dark mode + light mode
- [ ] Tested Arabic + English
- [ ] Tested with real API data

## Post-Development

- [ ] Self-review diff — check for hardcoded strings, missing dark mode, etc.
- [ ] Update Planning phase status if applicable
- [ ] Document any decisions or deviations in the task file
