# Phase 1 — Authentication

**Status:** ✅ Completed  
**Depends on:** Phase 0 (Project Scaffold)

---

## Objectives

Build the complete authentication system — login, JWT tokens, role-based guards, and the login page.

## Steps

### Backend

- [x] Create `AuthModule` with controller, service
- [x] Implement `POST /auth/login` — email + password → access + refresh tokens
- [x] Implement `POST /auth/refresh` — refresh token → new access token
- [x] Implement `POST /auth/logout` — invalidate refresh token
- [x] Create `JwtAuthGuard` (custom guard — validates access token directly, no Passport)
- [ ] Create `JwtRefreshGuard` (custom guard — validates refresh tokens) — ⚠️ Skipped: refresh validation is handled inline in AuthService.refresh()
- [x] Create `RolesGuard`
- [x] Create `@Roles()` decorator
- [x] Create `@CurrentUser()` decorator
- [x] Create `LoginDto` with class-validator
- [x] Password hashing with bcryptjs (salt rounds: 12)
- [x] JWT payload: `{ sub, email, role, clinicId }`

### Frontend

- [x] Create `app/composables/useAuth.ts`
  - [x] `login(email, password)` function
  - [x] `logout()` function
  - [x] `refreshToken()` function
  - [x] Exposes: `user`, `isLoggedIn`, `role`, `clinicId`, `token`
- [x] Create `app/pages/login.vue`
  - [x] Email + password form
  - [x] Error handling display
  - [x] Dark mode support
  - [x] RTL/LTR support
  - [x] i18n strings (AR + EN)
  - [x] Redirect to `/dashboard` on success
- [x] Create `app/middleware/auth.global.ts` — protects dashboard routes
- [x] Guest logic merged into `auth.global.ts` — redirects logged-in from /login
- [x] Create `server/api/auth/login.post.ts` — Nitro proxy to `POST /auth/login`
- [x] Create `server/api/auth/refresh.post.ts` — Nitro proxy to `POST /auth/refresh`
- [x] Create `server/api/auth/logout.post.ts` — Nitro proxy to `POST /auth/logout`
- [x] Update `locales/ar.json` and `locales/en.json` with auth strings

## Testing — Phase 1

### Backend Unit Tests

- [x] AuthService: login with correct credentials → returns tokens
- [x] AuthService: login with wrong password → throws UnauthorizedException
- [x] AuthService: login with non-existent email → throws UnauthorizedException
- [x] AuthService: password is hashed correctly
- [x] AuthService: refresh token generates new access token

### Backend E2E Tests

- [x] POST /auth/login — valid credentials → 200 + tokens
- [x] POST /auth/login — invalid password → 401
- [x] POST /auth/login — missing fields → 400
- [x] POST /auth/refresh — valid refresh token → 200 + new access token
- [x] POST /auth/refresh — invalid refresh token → 401
- [x] GET /patients — no token → 401
- [x] GET /patients — with valid token → 200

### Frontend Tests

- [ ] Login form renders correctly
- [ ] Login form shows validation errors
- [ ] Successful login redirects to /dashboard
- [ ] Auth middleware redirects unauthenticated to /login
- [ ] Guest middleware redirects authenticated from /login

## Completion Criteria

User can login with demo credentials, receive JWT, and access protected routes. Unauthenticated users are redirected to login.

## Notes

- `JwtRefreshGuard` was not created as a separate guard — refresh token validation is done inline in `AuthService.refresh()` using `JwtService.verifyAsync()`. Functionally equivalent.
- `auth.ts` and `guest.ts` middleware were merged into a single `auth.global.ts` global middleware that handles both cases (redirect unauthenticated to /login, redirect authenticated away from /login).
- Backend code reviewed and hardened: added GlobalExceptionFilter, global ThrottlerGuard, MaxLength on DTOs, clinicId scoping on getProfile, typed JwtPayload.role as Role enum.
