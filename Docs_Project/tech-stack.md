# Dentra — Tech Stack & Architecture Decisions

---

## Decision Summary

| Layer              | Chosen Technology                      | Version                        |
| ------------------ | -------------------------------------- | ------------------------------ |
| Frontend Framework | **Nuxt.js 4**                          | 4.4.x (latest stable)          |
| UI & Styling       | **Tailwind CSS v4 + shadcn-vue**       | Tailwind v4 + shadcn-vue 2.4.x |
| Backend Framework  | **NestJS (Node.js)**                   | NestJS 11.x                    |
| Language           | **TypeScript**                         | 5.x strict mode                |
| Database           | **PostgreSQL**                         | 15.x                           |
| ORM                | **Prisma**                             | 7.x                            |
| Authentication     | **JWT + RBAC + Magic Links (Patient)** | —                              |
| File Handling      | **Multer + xlsx (SheetJS)**            | —                              |
| QR Code            | **qrcode (npm)**                       | —                              |
| i18n               | **@nuxtjs/i18n**                       | —                              |
| API Style          | **REST**                               | —                              |
| Hosting — Frontend | **Vercel**                             | —                              |
| Hosting — Backend  | **Railway or Render**                  | —                              |
| Database Hosting   | **Neon (serverless PostgreSQL)**       | —                              |
| Storage            | **Supabase Storage or AWS S3**         | —                              |
| Email (future)     | **Resend or SendGrid**                 | —                              |

---

## What's New in Nuxt 4 (vs Nuxt 3) — Full Deep Dive

Nuxt 4 was officially released on **July 15, 2025**. It is a stability-focused major release
built on the same foundation as Nuxt 3, with no revolutionary rewrite — just thoughtful,
breaking improvements that were tested in production for over a year via `compatibilityVersion: 4`.

The latest version as of writing is **Nuxt 4.4.x**.

---

### 1. New `app/` Directory Structure ⭐ BIGGEST CHANGE

**Nuxt 4 new default project structure:**

```
dentra-frontend/
├─ app/                    ← ALL app code lives here now (new srcDir default)
│  ├─ assets/
│  ├─ components/
│  ├─ composables/
│  ├─ layouts/
│  ├─ middleware/
│  ├─ pages/
│  ├─ plugins/
│  ├─ utils/
│  ├─ app.vue
│  ├─ app.config.ts
│  └─ error.vue
├─ content/                ← outside app/ (root-level)
├─ public/                 ← outside app/ (root-level)
├─ shared/                 ← NEW in Nuxt 4 (shared between app and server)
│  ├─ types/               ← shared TypeScript types
│  └─ utils/               ← shared utility functions
├─ server/                 ← outside app/ (root-level)
│  ├─ api/
│  ├─ middleware/
│  └─ utils/
└─ nuxt.config.ts          ← root level
```

**Why this matters for Dentra:**

- The `~` alias now points to `app/` — so `~/components` = `app/components/`
- Separating `app/` from `server/` gives the IDE full type-context awareness per environment
- File watchers (Chokidar) are much faster — no longer scanning `node_modules/` or `.git/`
- Critical for Windows and Linux dev machines (significant startup speed improvement)
- **`shared/` folder** is brand new — perfect for placing TypeScript types shared between
  the Nuxt frontend and the NestJS backend (e.g., Patient, Visit, Appointment interfaces)

**Nuxt 4 nuxt.config.ts setup:**

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  // No need to set srcDir — app/ is the default in Nuxt 4
  // Just install nuxt@^4.0.0 and create the app/ folder

  future: {
    // Optional: opt into Nuxt 5 behavior early
    compatibilityVersion: 5,
  },

  modules: ["@nuxtjs/i18n", "shadcn-nuxt"],

  // Tailwind CSS v4 — uses @tailwindcss/vite (not @nuxtjs/tailwindcss)
  // Install: pnpm add tailwindcss @tailwindcss/vite -D
  // In app/assets/css/main.css: @import "tailwindcss";
  vite: {
    plugins: [tailwindcss()],
  },

  css: ["~/assets/css/main.css"],

  typescript: {
    strict: true,
  },
});
```

---

### 2. Singleton Data Fetching Layer ⭐ IMPORTANT FOR DENTRA

**The biggest behavioral change in Nuxt 4.**

Multiple components using the same `useAsyncData` or `useFetch` key now **share the same reactive refs** — `data`, `error`, `status`, and `pending`.

**What this means for Dentra:**

```typescript
// ✅ CORRECT in Nuxt 4 — extract shared fetches into a composable

// app/composables/usePatients.ts
export function usePatients() {
  return useAsyncData(
    "patients", // shared key
    () => $fetch("/api/patients"),
    {
      deep: true,
      transform: (patients) => patients, // consistent options — required!
    },
  );
}

// ❌ WRONG in Nuxt 4 — same key with conflicting options
const { data: p1 } = useAsyncData("patients", fetchFn, { deep: false });
const { data: p2 } = useAsyncData("patients", fetchFn, { deep: true }); // WARNING!
```

**Reactive keys for locale/language-dependent fetches (critical for i18n):**

```typescript
// app/composables/usePatientData.ts
// In Nuxt 4, use locale in the key — it auto-refetches when language changes
export function usePatientData(patientId: string) {
  const { locale } = useI18n();

  return useAsyncData(
    computed(() => `patient-${patientId}-${locale.value}`), // reactive key
    () =>
      $fetch(`/api/patients/${patientId}`, {
        headers: { "Accept-Language": locale.value },
      }),
  );
}
```

**Automatic cleanup:** When the last component using a key is unmounted, Nuxt 4
automatically purges that data from memory — prevents memory leaks in SPAs.

**New `getCachedData` context parameter:**

```typescript
useAsyncData("patients", fetchFn, {
  getCachedData: (key, nuxtApp, ctx) => {
    // ctx.cause: 'initial' | 'refresh:hook' | 'refresh:manual' | 'watch'
    if (ctx.cause === "refresh:manual") return undefined; // force refetch
    return cachedData[key]; // use cache otherwise
  },
});
```

**Abort control (Nuxt 4.2+):**

```typescript
// app/composables/usePatients.ts
const { data, refresh } = await useAsyncData(
  "patients",
  (_nuxtApp, { signal }) => $fetch("/api/patients", { signal }), // native AbortController
);
```

---

### 3. New `shared/` Folder ⭐ GREAT FOR DENTRA ARCHITECTURE

Nuxt 4 introduces a `shared/` directory at the root level — auto-imported and shared between
both the Vue app (`app/`) and the Nitro server (`server/`).

**For Dentra, we use `shared/` for TypeScript types shared with the NestJS backend:**

```
shared/
├─ types/
│  ├─ patient.types.ts       ← shared Patient interface
│  ├─ appointment.types.ts   ← shared Appointment + Status enum
│  ├─ visit.types.ts
│  ├─ payment.types.ts
│  └─ auth.types.ts          ← shared JWT payload type
└─ utils/
   ├─ date.utils.ts          ← AR/EN date formatting helpers
   └─ currency.utils.ts      ← payment amount formatting
```

```typescript
// shared/types/patient.types.ts
export interface Patient {
  id: string;
  clinicId: string;
  fullName: string;
  phone: string;
  gender: "MALE" | "FEMALE";
  dateOfBirth: string;
  medicalNotes?: string;
  status: "ACTIVE" | "ARCHIVED";
  createdAt: string;
}
```

These types are auto-imported in both `app/composables/` and `server/api/` without any import statements.

---

### 4. Improved TypeScript Support

Nuxt 4 creates **separate TypeScript project contexts** for:

- `app/` code (Vue components, composables, pages)
- `server/` code (API routes, Nitro server utils)
- `shared/` folder
- Builder/config code

This means:

- Only **one `tsconfig.json`** needed in the project root
- Better IDE autocompletion — IDE knows if you're in a server or client context
- Server-only imports accidentally used in components now show clear errors
- Nuxt 4.2+ shows a **full import trace** when a server import leaks into the client bundle

---

### 5. Faster CLI and Development

| Improvement                     | Details                                                                           |
| ------------------------------- | --------------------------------------------------------------------------------- |
| **Faster cold starts**          | Noticeable dev server startup speed improvement                                   |
| **Node.js compile cache**       | Automatic V8 compile cache reuse across restarts                                  |
| **Native file watching**        | Uses `fs.watch` APIs — fewer system resources                                     |
| **Socket-based communication**  | CLI and Vite dev server communicate via internal sockets instead of network ports |
| **Route generation 28x faster** | Nuxt 4.4 uses `unrouting` (trie data structure) for route changes during dev      |

---

### 6. Normalized Component Names

In Nuxt 4, auto-import names now match Vue DevTools and `<KeepAlive>` names.

```
app/components/patients/PatientCard.vue
→ auto-import name: PatientsPatientCard  ← consistent everywhere
→ KeepAlive name:   PatientsPatientCard  ← same!
→ DevTools name:    PatientsPatientCard  ← same!
```

Previously these could differ, causing `<KeepAlive>` to not work correctly.

---

### 7. `createUseFetch` and `createUseAsyncData` (Nuxt 4.4) ⭐ NEW

Nuxt 4.4 introduced factory functions for creating pre-configured fetch composables.

**Perfect for Dentra's API layer (via Nitro proxy):**

```typescript
// app/composables/useApi.ts

// All requests go to /api/* (same-origin) — Nitro proxies to NestJS backend
export const useApiFetch = createUseFetch((currentOptions) => {
  const { token } = useAuth();

  return {
    ...currentOptions,
    baseURL: "/api",
    headers: {
      ...currentOptions.headers,
      Authorization: token.value ? `Bearer ${token.value}` : undefined,
    },
  };
});

// Client-only fetch (no SSR)
export const useClientFetch = createUseFetch({
  server: false,
});
```

**Usage across the app — clean and consistent:**

```typescript
// app/composables/usePatients.ts
export const usePatients = () => useApiFetch("/patients");

// app/composables/useAppointments.ts
export const useTodayAppointments = () =>
  useApiFetch("/appointments/today", { key: "appointments-today" });
```

---

### 8. `useState` Reset to Default (Nuxt 4.4)

`clearNuxtState` now resets state to its **initial value** instead of `undefined`:

```typescript
// app/composables/useClinicState.ts
const currentPatient = useState("currentPatient", () => null);
currentPatient.value = { id: "123", name: "Ahmed" };

clearNuxtState("currentPatient"); // → resets to null (not undefined)
```

---

### 9. Unhead v2 (Head Management)

Nuxt 4 ships with Unhead v2. Key changes:

- **Removed props:** `vmid`, `hid`, `children`, `body` — no longer valid in `useHead()`
- Tags now sorted via Capo.js by default (better performance, correct tag order)
- Promise input no longer supported in head tags

```typescript
// ✅ Correct Nuxt 4 way
useHead({
  title: "Dentra — Dental Clinic Management",
  meta: [
    { name: "description", content: "Manage your clinic effortlessly" },
    // No vmid or hid needed!
  ],
});
```

---

### 10. Vue Router v5 (Nuxt 4.4)

Nuxt 4.4 upgrades to vue-router v5, removing the dependency on `unplugin-vue-router`.
For most apps this is transparent. If using `unplugin-vue-router` directly, remove it from dependencies.

---

### 11. Layout Props from `definePageMeta` (Nuxt 4.4)

You can now pass props directly to layouts from pages:

```typescript
// app/pages/portal/[token].vue
definePageMeta({
  layout: "portal",
  layoutProps: {
    showLanguageToggle: true,
    showDarkModeToggle: true,
  },
});
```

---

## Nuxt 4 Project Setup for Dentra

### Installation

```bash
# Create new Nuxt 4 project
npx nuxi@latest init dentra-frontend

# Or upgrade from Nuxt 3
npm install nuxt@^4.0.0
# Run migration codemods
npx codemod@0.18.7 nuxt/4/migration-recipe
```

### `nuxt.config.ts` — Full Dentra Config

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  // Nuxt 4: app/ is already the default srcDir
  // No need to set srcDir manually

  modules: ["@nuxtjs/i18n", "shadcn-nuxt"],

  // Tailwind CSS v4 — uses @tailwindcss/vite directly
  vite: {
    plugins: [tailwindcss()],
  },

  css: ["~/assets/css/main.css"],

  // i18n — Bilingual AR + EN with RTL
  i18n: {
    locales: [
      { code: "ar", name: "العربية", dir: "rtl", file: "ar.json" },
      { code: "en", name: "English", dir: "ltr", file: "en.json" },
    ],
    defaultLocale: "ar",
    langDir: "locales/",
    strategy: "prefix_except_default",
    vueI18n: "./i18n.config.ts",
  },

  // shadcn-vue
  shadcn: {
    prefix: "",
    componentDir: "./app/components/ui",
  },

  // TypeScript strict
  typescript: {
    strict: true,
  },

  // Runtime config
  runtimeConfig: {
    // Server-only — backend URL only used by Nitro proxy (never exposed to client)
    apiUrl: process.env.NUXT_API_URL || "http://localhost:4000",
    public: {
      appUrl: process.env.NUXT_PUBLIC_APP_URL || "http://localhost:3000",
    },
  },

  // Devtools
  devtools: { enabled: true },
});
```

---

## Full Folder Structure — Nuxt 4 (Dentra)

```
dentra-frontend/
├─ app/                              ← all app code
│  ├─ assets/
│  │  ├─ css/
│  │  │  ├─ main.css                 ← CSS variables (light/dark tokens)
│  │  │  └─ fonts.css                ← Cairo + Inter font imports
│  │  └─ images/
│  │     └─ logo.svg
│  ├─ components/
│  │  ├─ ui/                         ← shadcn-vue components
│  │  ├─ patients/
│  │  │  ├─ PatientCard.vue
│  │  │  ├─ PatientFormModal.vue
│  │  │  └─ PatientTable.vue
│  │  ├─ appointments/
│  │  │  ├─ AppointmentModal.vue
│  │  │  └─ CalendarView.vue
│  │  ├─ visits/
│  │  │  └─ VisitCard.vue
│  │  ├─ payments/
│  │  │  └─ PaymentFormModal.vue
│  │  ├─ dashboard/
│  │  │  └─ StatCard.vue
│  │  └─ shared/
│  │     ├─ AppSidebar.vue
│  │     ├─ AppTopBar.vue
│  │     ├─ LanguageToggle.vue
│  │     └─ DarkModeToggle.vue
│  ├─ composables/
│  │  ├─ useApi.ts                   ← createUseFetch factory (Nuxt 4.4)
│  │  ├─ useAuth.ts
│  │  ├─ usePatients.ts
│  │  ├─ useVisits.ts
│  │  ├─ useAppointments.ts
│  │  ├─ usePayments.ts
│  │  ├─ useDashboard.ts
│  │  ├─ usePortal.ts
│  │  └─ useTheme.ts
│  ├─ layouts/
│  │  ├─ default.vue                 ← app layout (sidebar + topbar)
│  │  └─ portal.vue                  ← patient portal layout (minimal)
│  ├─ middleware/
│  │  ├─ auth.ts                     ← protects dashboard routes
│  │  └─ guest.ts                    ← redirects logged-in users from /login
│  ├─ pages/
│  │  ├─ login.vue
│  │  ├─ dashboard/
│  │  │  └─ index.vue
│  │  ├─ patients/
│  │  │  ├─ index.vue
│  │  │  ├─ import.vue
│  │  │  └─ [id].vue
│  │  ├─ appointments/
│  │  │  └─ index.vue
│  │  ├─ payments/
│  │  │  └─ index.vue
│  │  ├─ settings/
│  │  │  └─ index.vue
│  │  └─ portal/
│  │     └─ [token].vue              ← public patient portal
│  ├─ plugins/
│  │  └─ theme.client.ts             ← applies saved dark/light preference
│  ├─ utils/
│  │  └─ format.ts                   ← date/currency formatters
│  ├─ app.vue
│  ├─ app.config.ts
│  └─ error.vue
├─ locales/
│  ├─ ar.json                        ← Arabic translations
│  └─ en.json                        ← English translations
├─ public/
│  ├─ favicon.ico
│  └─ logo.png
├─ shared/                           ← Nuxt 4 shared folder (auto-imported)
│  ├─ types/
│  │  ├─ patient.types.ts
│  │  ├─ appointment.types.ts
│  │  ├─ visit.types.ts
│  │  ├─ payment.types.ts
│  │  └─ auth.types.ts
│  └─ utils/
│     ├─ date.utils.ts
│     └─ currency.utils.ts
├─ nuxt.config.ts
├─ i18n.config.ts
├─ tailwind.config.ts          ← optional (Tailwind v4 uses CSS-first config)
└─ tsconfig.json                     ← single tsconfig (Nuxt 4 handles the rest)
```

---

## Key Nuxt 4 Patterns for Dentra

### Data Fetching — `createUseFetch` (Recommended)

```typescript
// app/composables/useApi.ts
export const useApiFetch = createUseFetch((opts) => {
  const config = useRuntimeConfig();
  const { token } = useAuth();
  return {
    ...opts,
    baseURL: config.public.apiUrl,
    headers: {
      ...opts.headers,
      ...(token.value ? { Authorization: `Bearer ${token.value}` } : {}),
    },
  };
});

// app/composables/usePatients.ts
export function usePatients() {
  return useAsyncData("patients", () => useApiFetch("/patients"));
}

// app/composables/usePatient.ts
export function usePatient(id: string) {
  const { locale } = useI18n();
  return useAsyncData(
    computed(() => `patient-${id}-${locale.value}`), // reactive key: auto-refetches on locale change
    () => useApiFetch(`/patients/${id}`),
  );
}
```

### i18n + RTL

```typescript
// i18n.config.ts
export default defineI18nConfig(() => ({
  legacy: false,
  locale: "ar",
  messages: {
    en: {},
    ar: {},
  },
}));
```

```vue
<!-- app/app.vue -->
<script setup>
const { locale } = useI18n();
useHead({
  htmlAttrs: {
    lang: locale,
    dir: computed(() => (locale.value === "ar" ? "rtl" : "ltr")),
  },
});
</script>
```

### Dark Mode Plugin

```typescript
// app/plugins/theme.client.ts
export default defineNuxtPlugin(() => {
  const savedTheme = localStorage.getItem("dentra-theme") || "light";
  document.documentElement.classList.toggle("dark", savedTheme === "dark");
});
```

---

## Backend — NestJS (Unchanged from Nuxt 3 plan)

The NestJS backend remains the same. Nuxt 4 changes are frontend-only.
The `shared/` folder in Nuxt 4 allows placing TypeScript types that can also be
referenced in the NestJS backend by symlinking or copying during build.

---

## Migration Note

Since this is a **new project**, we do NOT need to migrate from Nuxt 3.
We start directly with Nuxt 4 conventions:

- `app/` directory from day one
- `shared/` types folder from day one
- `createUseFetch` API factory from day one (Nuxt 4.4+)
- Single `tsconfig.json` — Nuxt 4 manages sub-configs automatically

---

## Environment Variables

```env
# Frontend (.env)
NUXT_PUBLIC_API_URL=https://api.dentra.app
NUXT_PUBLIC_APP_URL=https://app.dentra.app

# Backend (.env)
DATABASE_URL=postgresql://...
JWT_SECRET=...
JWT_REFRESH_SECRET=...
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
STORAGE_BUCKET_URL=...
APP_URL=https://app.dentra.app
```

---

## Hosting & Infrastructure

| Service      | Provider         | Reason                                             |
| ------------ | ---------------- | -------------------------------------------------- |
| Frontend     | Vercel           | Zero-config Nuxt 4 deployment, edge CDN, free tier |
| Backend API  | Railway          | Easy Node.js deployment, PostgreSQL addon          |
| Database     | Neon             | Serverless Postgres, generous free tier, branching |
| File Storage | Supabase Storage | Free 1GB, simple SDK                               |
| Domain       | Cloudflare       | DNS + SSL + free CDN layer                         |
