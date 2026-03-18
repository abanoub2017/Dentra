# Phase 2 — Layout Shell

**Status:** ⬜ Not Started  
**Depends on:** Phase 1 (Authentication)

---

## Objectives

Build the main app layout (sidebar + topbar) and the portal layout. All pages will live inside these layouts.

## Steps

### Frontend Only (No Backend Work)

- [ ] Create `app/layouts/default.vue`
  - [ ] Left sidebar (flips to right in RTL)
  - [ ] Navigation links: Dashboard, Patients, Appointments, Payments, Settings
  - [ ] Sidebar collapses on mobile (< 768px) → drawer/overlay
  - [ ] Sidebar expand/collapse toggle
  - [ ] Sidebar state persists in localStorage
- [ ] Create `app/components/shared/AppSidebar.vue`
  - [ ] Navigation items with icons
  - [ ] Active item highlighting
  - [ ] Collapsed mode (icon only)
- [ ] Create `app/components/shared/AppTopBar.vue`
  - [ ] Clinic name display
  - [ ] User avatar dropdown (profile, logout)
  - [ ] Notification bell (placeholder)
- [ ] Create `app/components/shared/LanguageToggle.vue`
  - [ ] Switches between AR and EN
  - [ ] Updates `dir="rtl"` / `dir="ltr"` on HTML
  - [ ] Persists language preference
- [ ] Create `app/components/shared/DarkModeToggle.vue`
  - [ ] Toggles `dark` class on HTML
  - [ ] Persists in localStorage
- [ ] Create `app/plugins/theme.client.ts`
  - [ ] Applies saved theme preference on page load
- [ ] Create `app/layouts/portal.vue`
  - [ ] Minimal: header (logo + clinic name), content slot, footer
  - [ ] Language toggle
  - [ ] Dark mode toggle
  - [ ] No sidebar, no auth
- [ ] Update `app/app.vue`
  - [ ] Set `dir` and `lang` attributes based on locale
- [ ] Create placeholder pages for navigation:
  - [ ] `app/pages/dashboard/index.vue` (placeholder)
  - [ ] `app/pages/patients/index.vue` (placeholder)
  - [ ] `app/pages/appointments/index.vue` (placeholder)
  - [ ] `app/pages/payments/index.vue` (placeholder)
  - [ ] `app/pages/settings/index.vue` (placeholder)
- [ ] Update i18n files with navigation strings

## Testing — Phase 2

### Visual Tests (Manual)

- [ ] Sidebar renders on left (LTR) and right (RTL)
- [ ] Sidebar collapses and expands
- [ ] Sidebar becomes drawer on mobile
- [ ] Active nav item highlights correctly
- [ ] Dark mode toggle works (light ↔ dark)
- [ ] Language toggle works (AR ↔ EN)
- [ ] Layout persists theme and language on refresh
- [ ] RTL: all icons, arrows, and spacing flip correctly
- [ ] Portal layout renders without sidebar
- [ ] All placeholder pages accessible via navigation

### Component Tests

- [ ] LanguageToggle: switches locale and persists
- [ ] DarkModeToggle: toggles class and persists
- [ ] AppSidebar: renders navigation items, highlights active
- [ ] AppTopBar: shows clinic name, user menu opens

## Completion Criteria

Navigating between placeholder pages works. Sidebar, topbar, dark mode, and language toggle all function correctly in both LTR and RTL.

## Notes

_(Add decisions or issues encountered here)_
