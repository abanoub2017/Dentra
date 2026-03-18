# Phase 1 — Authentication

**Status:** ⬜ Not Started  
**Depends on:** Phase 0 (Project Scaffold)

---

## Objectives

Build the complete authentication system — login, JWT tokens, role-based guards, and the login page.

## Steps

### Backend

- [ ] Create `AuthModule` with controller, service
- [ ] Implement `POST /auth/login` — email + password → access + refresh tokens
- [ ] Implement `POST /auth/refresh` — refresh token → new access token
- [ ] Implement `POST /auth/logout` — invalidate refresh token
- [ ] Create `JwtAuthGuard` (custom guard — validates access token directly, no Passport)
- [ ] Create `JwtRefreshGuard` (custom guard — validates refresh tokens)
- [ ] Create `RolesGuard`
- [ ] Create `@Roles()` decorator
- [ ] Create `@CurrentUser()` decorator
- [ ] Create `LoginDto` with class-validator
- [ ] Password hashing with bcryptjs (salt rounds: 12)
- [ ] JWT payload: `{ sub, email, role, clinicId }`

### Frontend

- [ ] Create `app/composables/useAuth.ts`
  - [ ] `login(email, password)` function
  - [ ] `logout()` function
  - [ ] `refreshToken()` function
  - [ ] Exposes: `user`, `isLoggedIn`, `role`, `clinicId`, `token`
- [ ] Create `app/pages/login.vue`
  - [ ] Email + password form
  - [ ] Error handling display
  - [ ] Dark mode support
  - [ ] RTL/LTR support
  - [ ] i18n strings (AR + EN)
  - [ ] Redirect to `/dashboard` on success
- [ ] Create `app/middleware/auth.ts` — protects dashboard routes
- [ ] Create `app/middleware/guest.ts` — redirects logged-in from /login
- [ ] Create `server/api/auth/login.post.ts` — Nitro proxy to `POST /auth/login`
- [ ] Create `server/api/auth/refresh.post.ts` — Nitro proxy to `POST /auth/refresh`
- [ ] Create `server/api/auth/logout.post.ts` — Nitro proxy to `POST /auth/logout`
- [ ] Update `locales/ar.json` and `locales/en.json` with auth strings

## Testing — Phase 1

### Backend Unit Tests

- [ ] AuthService: login with correct credentials → returns tokens
- [ ] AuthService: login with wrong password → throws UnauthorizedException
- [ ] AuthService: login with non-existent email → throws UnauthorizedException
- [ ] AuthService: password is hashed correctly
- [ ] AuthService: refresh token generates new access token

### Backend E2E Tests

- [ ] POST /auth/login — valid credentials → 200 + tokens
- [ ] POST /auth/login — invalid password → 401
- [ ] POST /auth/login — missing fields → 400
- [ ] POST /auth/refresh — valid refresh token → 200 + new access token
- [ ] POST /auth/refresh — invalid refresh token → 401
- [ ] GET /patients — no token → 401
- [ ] GET /patients — with valid token → 200

### Frontend Tests

- [ ] Login form renders correctly
- [ ] Login form shows validation errors
- [ ] Successful login redirects to /dashboard
- [ ] Auth middleware redirects unauthenticated to /login
- [ ] Guest middleware redirects authenticated from /login

## Completion Criteria

User can login with demo credentials, receive JWT, and access protected routes. Unauthenticated users are redirected to login.

## Notes

_(Add decisions or issues encountered here)_
