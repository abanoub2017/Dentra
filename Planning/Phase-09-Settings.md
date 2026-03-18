# Phase 9 — Settings

**Status:** ⬜ Not Started  
**Depends on:** Phase 1 (Authentication)

---

## Objectives

Build the settings page — clinic profile, team management, preferences, and password change.

## Steps

### Backend

- [ ] Create `SettingsModule` (module, controller, service)
- [ ] `GET /settings/clinic` — get clinic profile (Doctor only)
- [ ] `PATCH /settings/clinic` — update clinic name, address, phone (Doctor only)
- [ ] `GET /settings/users` — list clinic users (Doctor only)
- [ ] `POST /settings/users` — add user to clinic (Doctor only)
  - [ ] Hash password with bcrypt
  - [ ] Validate unique email
- [ ] `DELETE /settings/users/:id` — remove user (Doctor only)
- [ ] `PATCH /settings/password` — change own password (any role)

### Frontend

- [ ] Create `app/composables/useSettings.ts`
- [ ] Update `app/pages/settings/index.vue` with tabs:
  - [ ] **Tab 1 — Clinic Profile** (Doctor only)
    - [ ] Clinic name, address, phone inputs
    - [ ] Save button
  - [ ] **Tab 2 — Team Members** (Doctor only)
    - [ ] List of users with role badge
    - [ ] Add User button → modal (name, email, role, password)
    - [ ] Remove user with confirm dialog
  - [ ] **Tab 3 — Preferences**
    - [ ] Default language (AR / EN)
    - [ ] Default theme (Light / Dark / System)
    - [ ] Save button
  - [ ] **Tab 4 — Account**
    - [ ] Change password: current, new, confirm
    - [ ] Save button
  - [ ] **Tab 5 — Subscription** (placeholder)
    - [ ] Current plan display
    - [ ] Upgrade button (placeholder)
- [ ] Update i18n files with settings strings

## Testing — Phase 9

### Backend Unit Tests

- [ ] SettingsService: getClinic scoped to clinicId
- [ ] SettingsService: updateClinic updates correctly
- [ ] SettingsService: addUser hashes password
- [ ] SettingsService: addUser rejects duplicate email
- [ ] SettingsService: removeUser deletes correctly
- [ ] SettingsService: changePassword validates current password

### Backend E2E Tests

- [ ] GET /settings/clinic — Doctor → 200
- [ ] GET /settings/clinic — Secretary → 403
- [ ] PATCH /settings/clinic — updates clinic
- [ ] GET /settings/users — list users
- [ ] POST /settings/users — creates user
- [ ] POST /settings/users — duplicate email → 409
- [ ] DELETE /settings/users/:id — removes user
- [ ] PATCH /settings/password — changes password

### Frontend Tests

- [ ] Clinic profile form loads and saves
- [ ] Team members list renders
- [ ] Add user modal validates and submits
- [ ] Remove user confirmation dialog works
- [ ] Password change validates (current + new match)
- [ ] Secretary cannot see Doctor-only tabs
- [ ] Dark mode + RTL visual check

## Completion Criteria

Doctor can manage clinic profile and team. Any user can change their password. Preferences save and apply.

## Notes

_(Add decisions or issues encountered here)_
