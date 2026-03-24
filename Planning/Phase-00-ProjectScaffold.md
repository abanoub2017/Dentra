# Phase 0 — Project Scaffold

**Status:** ✅ Completed  
**Depends on:** Nothing (first phase)

---

## Objectives

Set up the monorepo, install dependencies, configure both projects, create the database schema, and verify everything runs.

## Steps

### Backend

- [x] Initialize NestJS project in `/backend`
- [x] Install dependencies: Prisma 7, bcryptjs, @nestjs/jwt, @nestjs/config, @nestjs/throttler, class-validator, class-transformer, multer, xlsx, qrcode
- [x] Configure TypeScript strict mode
- [x] Create `PrismaModule` + `PrismaService`
- [x] Write `prisma/schema.prisma` with all models (Clinic, User, Patient, Visit, Appointment, Payment, PatientToken)
- [x] Run `prisma migrate dev --name init`
- [x] Create `prisma/seed.ts` (demo clinic, doctor, secretary, 5 patients)
- [x] Run `prisma db seed`
- [x] Configure `main.ts`: CORS, global validation pipe, Helmet
- [x] Create `.env.example`
- [x] Verify: `npm run start:dev` starts on port 4000

### Frontend

- [x] Initialize Nuxt 4 project in `/frontend`
- [x] Install dependencies: @nuxtjs/i18n, tailwindcss, @tailwindcss/vite, shadcn-nuxt
- [x] Configure `nuxt.config.ts` (i18n, Tailwind CSS v4 via @tailwindcss/vite, shadcn, runtimeConfig)
- [x] Create `app/` directory structure
- [x] Create `shared/types/` with all type interfaces
- [x] Create `shared/utils/` (date, currency)
- [x] Create `app/assets/css/main.css` with CSS variables (light/dark tokens)
- [x] Create `locales/ar.json` and `locales/en.json` with placeholder keys
- [x] Create `i18n.config.ts`
- [x] Configure Tailwind CSS v4 in `app/assets/css/main.css` (`@import "tailwindcss"` + `@theme`)
- [x] Install shadcn-vue base components (button, input, card, etc.)
- [x] Create `.env.example`
- [x] Create `server/utils/proxy.ts` — shared helper to forward requests to NestJS backend
- [x] Configure `runtimeConfig.apiUrl` (server-only) for backend URL
- [x] Verify: `npm run dev` starts on port 3000

### Monorepo

- [x] Create root `package.json` with npm workspaces
- [x] Create root `.gitignore`
- [x] Verify: frontend can reach backend API via Nitro proxy (`/api/*` → NestJS)

## Testing — Phase 0

- [x] Backend starts without errors
- [x] Frontend starts without errors
- [x] Prisma Studio opens (`npx prisma studio`)
- [x] Seed data visible in database
- [x] Frontend `$fetch('/api/health')` can reach backend `/health` via Nitro proxy
- [x] TypeScript compiles with no errors (both projects)

## Completion Criteria

Both servers start, database has seed data, frontend can call backend. All TypeScript compiles clean.

## Notes

_(Add decisions or issues encountered here)_
