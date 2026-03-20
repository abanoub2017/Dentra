# Phase 2 — Layout Shell

**Status:** ✅ Completed  
**Depends on:** Phase 1 (Authentication)

---

## Objectives

Build the main app layout (sidebar + topbar) and the portal layout. All pages will live inside these layouts.

## Steps

### Frontend Only (No Backend Work)

- [x] Create `app/layouts/default.vue`
  - [x] Left sidebar (flips to right in RTL)
  - [x] Navigation links: Dashboard, Patients, Appointments, Payments, Settings
  - [x] Sidebar collapses on mobile (< 768px) → drawer/overlay
  - [x] Sidebar expand/collapse toggle
  - [x] Sidebar state persists in localStorage
- [x] Create `app/components/shared/AppSidebar.vue`
  - [x] Navigation items with icons
  - [x] Active item highlighting
  - [x] Collapsed mode (icon only)
- [x] Create `app/components/shared/AppTopBar.vue`
  - [x] Clinic name display
  - [x] User avatar dropdown (profile, logout)
  - [x] Notification bell (placeholder)
- [x] Create `app/components/shared/LanguageToggle.vue`
  - [x] Switches between AR and EN
  - [x] Updates `dir="rtl"` / `dir="ltr"` on HTML
  - [x] Persists language preference
- [x] Create `app/components/shared/DarkModeToggle.vue`
  - [x] Toggles `dark` class on HTML
  - [x] Persists in localStorage
- [x] Create `app/plugins/theme.client.ts`
  - [x] Applies saved theme preference on page load
- [x] Create `app/layouts/portal.vue`
  - [x] Minimal: header (logo + clinic name), content slot, footer
  - [x] Language toggle
  - [x] Dark mode toggle
  - [x] No sidebar, no auth
- [x] Update `app/app.vue`
  - [x] Set `dir` and `lang` attributes based on locale
- [x] Create placeholder pages for navigation:
  - [x] `app/pages/dashboard/index.vue` (placeholder)
  - [x] `app/pages/patients/index.vue` (placeholder)
  - [x] `app/pages/appointments/index.vue` (placeholder)
  - [x] `app/pages/payments/index.vue` (placeholder)
  - [x] `app/pages/settings/index.vue` (placeholder)
- [x] Update i18n files with navigation strings

## Testing — Phase 2

### Visual Tests (Manual)

- [x] Sidebar renders on left (LTR) and right (RTL)
- [x] Sidebar collapses and expands
- [x] Sidebar becomes drawer on mobile
- [x] Active nav item highlights correctly
- [x] Dark mode toggle works (light ↔ dark)
- [x] Language toggle works (AR ↔ EN)
- [x] Layout persists theme and language on refresh
- [x] RTL: all icons, arrows, and spacing flip correctly
- [x] Portal layout renders without sidebar
- [x] All placeholder pages accessible via navigation

### Component Tests

- [ ] LanguageToggle: switches locale and persists
- [ ] DarkModeToggle: toggles class and persists
- [ ] AppSidebar: renders navigation items, highlights active
- [ ] AppTopBar: shows clinic name, user menu opens

## Completion Criteria

Navigating between placeholder pages works. Sidebar, topbar, dark mode, and language toggle all function correctly in both LTR and RTL.

## Notes

- Frontend reviewed and hardened: CSS color tokens (blue primary per StyleGuide), Google Fonts via head links, dark mode FOUC fix (inline head script), login page redesign, `dir="auto"` on inputs.
- Sidebar uses `useLocalePath()` for all navigation links (i18n-aware routing).
- TopBar dropdown: click-outside listener, route watcher to auto-close, aria-expanded/haspopup, role="menu"/"menuitem".
- All interactive elements have `cursor-pointer` and accessible hover states (`hover:bg-muted`).
- Portal layout exists but no portal-specific pages yet (will come in Phase 8).
