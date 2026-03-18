# Dentra Frontend — Documentation Hub

## Overview

Dentra is a dental clinic management SaaS platform built with **Nuxt 4** (Vue 3, TypeScript, Composition API). The frontend provides a bilingual (Arabic RTL + English LTR), dark-mode-enabled interface for clinic staff and a public patient portal.

## Tech Stack

| Technology        | Purpose                                               |
| ----------------- | ----------------------------------------------------- |
| **Nuxt 4**        | Frontend framework (SSR, file-based routing)          |
| **Vue 3**         | Composition API, `<script setup>`                     |
| **TypeScript**    | Strict mode throughout                                |
| **Tailwind CSS**  | Utility-first styling, dark mode via `class` strategy |
| **shadcn-vue**    | UI component library (headless, customizable)         |
| **@nuxtjs/i18n**  | Internationalization — Arabic (default) + English     |
| **Cairo / Inter** | Arabic / English fonts                                |

## Setup Instructions

```bash
# From the monorepo root
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Edit NUXT_PUBLIC_API_URL to point to your backend

# Run development server
npm run dev
# Frontend runs on http://localhost:3000

# Build for production
npm run build

# Preview production build
npm run preview
```

## Environment Variables

```env
NUXT_PUBLIC_API_URL=http://localhost:4000    # Backend API URL
NUXT_PUBLIC_APP_URL=http://localhost:3000    # Frontend URL
```

## Development Workflow

### Before starting any feature:

1. **Read the task file** in `Docs/Tasks/FeatureSpecific/[FeatureName].md`
2. **Review the design system** — Colors, Typography, Spacing
3. **Check the component architecture** — reuse existing components first
4. **Follow naming conventions** — see `Architecture/NamingConventions.md`
5. **Use i18n keys** — never hardcode text strings
6. **Support dark mode** — every element must have `dark:` variants
7. **Support RTL** — use logical properties (`ms-`, `me-`, `ps-`, `pe-`) instead of `ml-`, `mr-`
8. **Write tests** — unit test composables, component tests for UI

### Key Nuxt 4 Conventions

- All app code lives in `app/` directory (`~` alias → `app/`)
- Shared types live in `shared/types/`
- Use `createUseFetch` factory for API calls (see `Architecture/APIIntegrationGuide.md`)
- `useAsyncData` keys must be unique per dataset
- Include locale in keys for i18n-dependent fetches

## Documentation Index

| Folder          | Contents                                                                |
| --------------- | ----------------------------------------------------------------------- |
| `StyleGuide/`   | Design tokens — colors, typography, spacing, borders, shadows           |
| `DesignSystem/` | Component patterns, layouts, interaction patterns                       |
| `Architecture/` | Folder structure, component architecture, naming rules, API integration |
| `Tasks/`        | Task template + feature-specific task files                             |
| `Components/`   | Base component specs, reusable component rules                          |
