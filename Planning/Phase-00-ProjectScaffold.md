# Phase 0 — Project Scaffold

**Status:** ⬜ Not Started  
**Depends on:** Nothing (first phase)

---

## Objectives

Set up the monorepo, install dependencies, configure both projects, create the database schema, and verify everything runs.

## Steps

### Backend

- [ ] Initialize NestJS project in `/backend`
- [ ] Install dependencies: Prisma 7, bcryptjs, @nestjs/jwt, @nestjs/config, @nestjs/throttler, class-validator, class-transformer, multer, xlsx, qrcode
- [ ] Configure TypeScript strict mode
- [ ] Create `PrismaModule` + `PrismaService`
- [ ] Write `prisma/schema.prisma` with all models (Clinic, User, Patient, Visit, Appointment, Payment, PatientToken)
- [ ] Run `prisma migrate dev --name init`
- [ ] Create `prisma/seed.ts` (demo clinic, doctor, secretary, 5 patients)
- [ ] Run `prisma db seed`
- [ ] Configure `main.ts`: CORS, global validation pipe, Helmet
- [ ] Create `.env.example`
- [ ] Verify: `npm run start:dev` starts on port 4000

### Frontend

- [ ] Initialize Nuxt 4 project in `/frontend`
- [ ] Install dependencies: @nuxtjs/i18n, tailwindcss, @tailwindcss/vite, shadcn-nuxt
- [ ] Configure `nuxt.config.ts` (i18n, Tailwind CSS v4 via @tailwindcss/vite, shadcn, runtimeConfig)
- [ ] Create `app/` directory structure
- [ ] Create `shared/types/` with all type interfaces
- [ ] Create `shared/utils/` (date, currency)
- [ ] Create `app/assets/css/main.css` with CSS variables (light/dark tokens)
- [ ] Create `locales/ar.json` and `locales/en.json` with placeholder keys
- [ ] Create `i18n.config.ts`
- [ ] Configure Tailwind CSS v4 in `app/assets/css/main.css` (`@import "tailwindcss"` + `@theme`)
- [ ] Install shadcn-vue base components (button, input, card, etc.)
- [ ] Create `.env.example`
- [ ] Create `server/utils/proxy.ts` — shared helper to forward requests to NestJS backend
- [ ] Configure `runtimeConfig.apiUrl` (server-only) for backend URL
- [ ] Verify: `npm run dev` starts on port 3000

### Monorepo

- [ ] Create root `package.json` with npm workspaces
- [ ] Create root `.gitignore`
- [ ] Verify: frontend can reach backend API via Nitro proxy (`/api/*` → NestJS)

## Testing — Phase 0

- [ ] Backend starts without errors
- [ ] Frontend starts without errors
- [ ] Prisma Studio opens (`npx prisma studio`)
- [ ] Seed data visible in database
- [ ] Frontend `$fetch('/api/health')` can reach backend `/health` via Nitro proxy
- [ ] TypeScript compiles with no errors (both projects)

## Completion Criteria

Both servers start, database has seed data, frontend can call backend. All TypeScript compiles clean.

## Notes

_(Add decisions or issues encountered here)_
