# Dentra Backend — Documentation Hub

## Overview

Dentra backend is built with **NestJS 11** (Node.js, TypeScript strict mode). It provides a REST API for the Nuxt 4 frontend, handling authentication, multi-tenant data access, business logic, and file processing.

## Tech Stack

| Technology            | Purpose                                       |
| --------------------- | --------------------------------------------- |
| **NestJS 11**         | Backend framework (modular, TypeScript-first) |
| **TypeScript 5**      | Strict mode, full type coverage               |
| **Prisma 7**          | ORM — type-safe database access               |
| **PostgreSQL 15**     | Primary database (hosted on Neon)             |
| **@nestjs/jwt**       | JWT access + refresh token generation         |
| **@nestjs/config**    | Environment configuration                     |
| **@nestjs/throttler** | Rate limiting                                 |
| **bcryptjs**          | Password hashing (pure JS, no native deps)    |
| **class-validator**   | DTO validation                                |
| **class-transformer** | DTO transformation                            |
| **multer**            | File upload handling                          |
| **xlsx (SheetJS)**    | Excel file parsing                            |
| **qrcode**            | QR code generation                            |

## Setup Instructions

```bash
# From the monorepo root
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Edit DATABASE_URL, JWT_SECRET, etc.

# Run database migrations
npx prisma migrate dev

# Seed demo data
npx prisma db seed

# Run development server
npm run start:dev
# Backend runs on http://localhost:4000

# Run production build
npm run build
npm run start:prod
```

## Environment Variables

```env
DATABASE_URL=postgresql://user:password@host:5432/dentra?schema=public
JWT_SECRET=your-jwt-secret-min-32-chars
JWT_REFRESH_SECRET=your-refresh-secret-min-32-chars
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
APP_URL=http://localhost:3000
PORT=4000
```

## Development Workflow

### Before starting any feature:

1. **Read the task file** in `Docs/Tasks/FeatureSpecific/[FeatureName].md`
2. **Review the module architecture** — controllers, services, DTOs
3. **Check Prisma schema** — does the model exist? Need migration?
4. **Follow naming conventions** — see `Architecture/NamingConventions.md`
5. **Write validation DTOs** — every input must be validated
6. **Scope to clinicId** — every query must filter by clinic
7. **Write tests** — unit tests for services, e2e tests for controllers

### Key NestJS Conventions

- One module per feature (PatientsModule, VisitsModule, etc.)
- Controllers handle HTTP — no business logic
- Services contain all business logic
- DTOs validate all incoming data
- Guards protect routes (auth + roles)
- All database queries scoped to `clinicId`

## Documentation Index

| Folder          | Contents                                                                  |
| --------------- | ------------------------------------------------------------------------- |
| `Architecture/` | Folder structure, module architecture, naming conventions, database guide |
| `API/`          | Endpoint guide, auth guide, validation guide, error handling              |
| `Tasks/`        | Task template + feature-specific task files                               |
| `Testing/`      | Testing strategy, unit tests guide, e2e tests guide                       |
