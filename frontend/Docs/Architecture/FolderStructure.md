# Folder Structure — Dentra Frontend (Nuxt 4)

## Complete Structure

```
frontend/
├── Docs/                              ← Project documentation (you are here)
│   ├── README.md
│   ├── StyleGuide/
│   ├── DesignSystem/
│   ├── Architecture/
│   ├── Tasks/
│   └── Components/
│
├── app/                               ← ALL app code (Nuxt 4 srcDir)
│   ├── assets/
│   │   ├── css/
│   │   │   ├── main.css               ← CSS variables (light/dark tokens)
│   │   │   └── fonts.css              ← Cairo + Inter font imports
│   │   └── images/
│   │       └── logo.svg
│   │
│   ├── components/
│   │   ├── ui/                        ← shadcn-vue base components
│   │   │   ├── button/
│   │   │   ├── input/
│   │   │   ├── card/
│   │   │   ├── dialog/
│   │   │   ├── table/
│   │   │   ├── badge/
│   │   │   ├── avatar/
│   │   │   ├── tabs/
│   │   │   ├── toast/
│   │   │   ├── select/
│   │   │   ├── skeleton/
│   │   │   └── alert-dialog/
│   │   │
│   │   ├── shared/                    ← App-wide shared components
│   │   │   ├── AppSidebar.vue
│   │   │   ├── AppTopBar.vue
│   │   │   ├── LanguageToggle.vue
│   │   │   ├── DarkModeToggle.vue
│   │   │   └── EmptyState.vue
│   │   │
│   │   ├── patients/                  ← Patient module components
│   │   │   ├── PatientCard.vue
│   │   │   ├── PatientFormModal.vue
│   │   │   └── PatientTable.vue
│   │   │
│   │   ├── appointments/              ← Appointment module components
│   │   │   ├── AppointmentModal.vue
│   │   │   └── CalendarView.vue
│   │   │
│   │   ├── visits/                    ← Visit module components
│   │   │   └── VisitCard.vue
│   │   │
│   │   ├── payments/                  ← Payment module components
│   │   │   └── PaymentFormModal.vue
│   │   │
│   │   └── dashboard/                 ← Dashboard module components
│   │       └── StatCard.vue
│   │
│   ├── composables/                   ← Reusable logic (auto-imported)
│   │   ├── useApi.ts                  ← createUseFetch factory
│   │   ├── useAuth.ts                 ← Login, logout, token management
│   │   ├── usePatients.ts             ← Patient CRUD operations
│   │   ├── useVisits.ts               ← Visit operations
│   │   ├── useAppointments.ts         ← Appointment operations
│   │   ├── usePayments.ts             ← Payment operations
│   │   ├── useDashboard.ts            ← Dashboard stats
│   │   ├── usePortal.ts               ← Patient portal data
│   │   └── useTheme.ts                ← Dark/light mode toggle
│   │
│   ├── layouts/
│   │   ├── default.vue                ← App layout (sidebar + topbar)
│   │   └── portal.vue                 ← Patient portal layout (minimal)
│   │
│   ├── middleware/
│   │   ├── auth.ts                    ← Protects app routes
│   │   └── guest.ts                   ← Redirects logged-in from /login
│   │
│   ├── pages/
│   │   ├── login.vue                  ← Login page (no layout)
│   │   ├── dashboard/
│   │   │   └── index.vue              ← Main dashboard
│   │   ├── patients/
│   │   │   ├── index.vue              ← Patient list
│   │   │   ├── import.vue             ← Excel import wizard
│   │   │   └── [id].vue               ← Patient profile
│   │   ├── appointments/
│   │   │   └── index.vue              ← Calendar view
│   │   ├── payments/
│   │   │   └── index.vue              ← Payments overview
│   │   ├── settings/
│   │   │   └── index.vue              ← Settings (tabs)
│   │   └── portal/
│   │       └── [token].vue            ← Public patient portal
│   │
│   ├── plugins/
│   │   └── theme.client.ts            ← Applies saved theme on load
│   │
│   ├── utils/
│   │   └── format.ts                  ← Date/currency formatters
│   │
│   ├── app.vue                        ← Root component
│   ├── app.config.ts                  ← App configuration
│   └── error.vue                      ← Global error page
│
├── server/                            ← Nitro server (API proxy to NestJS backend)
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login.post.ts          ← POST /api/auth/login → BE /auth/login
│   │   │   ├── refresh.post.ts        ← POST /api/auth/refresh → BE /auth/refresh
│   │   │   └── logout.post.ts         ← POST /api/auth/logout → BE /auth/logout
│   │   ├── patients/
│   │   │   ├── index.get.ts           ← GET /api/patients → BE /patients
│   │   │   ├── index.post.ts          ← POST /api/patients → BE /patients
│   │   │   ├── [id].get.ts            ← GET /api/patients/:id → BE /patients/:id
│   │   │   ├── [id].patch.ts          ← PATCH /api/patients/:id → BE /patients/:id
│   │   │   ├── [id].delete.ts         ← DELETE /api/patients/:id → BE /patients/:id
│   │   │   └── import.post.ts         ← POST /api/patients/import → BE /patients/import
│   │   ├── visits/
│   │   │   ├── index.post.ts          ← POST /api/visits → BE /visits
│   │   │   └── [...].ts               ← Other visit endpoints
│   │   ├── appointments/
│   │   │   └── [...].ts               ← Appointment endpoints
│   │   ├── payments/
│   │   │   └── [...].ts               ← Payment endpoints
│   │   ├── dashboard/
│   │   │   └── index.get.ts           ← GET /api/dashboard → BE /dashboard
│   │   └── portal/
│   │       └── [token].get.ts         ← GET /api/portal/:token → BE /portal/:token (public)
│   ├── middleware/
│   │   └── proxy-auth.ts              ← Forwards Authorization header to backend
│   └── utils/
│       └── proxy.ts                   ← Shared helper: builds backend URL, forwards headers
│
├── shared/                            ← Shared between app/ and server/ (Nuxt 4)
│   ├── types/
│   │   ├── patient.types.ts
│   │   ├── appointment.types.ts
│   │   ├── visit.types.ts
│   │   ├── payment.types.ts
│   │   └── auth.types.ts
│   └── utils/
│       ├── date.utils.ts
│       └── currency.utils.ts
│
├── locales/                           ← i18n translation files
│   ├── ar.json                        ← Arabic strings
│   └── en.json                        ← English strings
│
├── public/                            ← Static assets
│   ├── favicon.ico
│   └── logo.png
│
├── nuxt.config.ts                     ← Nuxt configuration
├── i18n.config.ts                     ← i18n configuration
├── tailwind.config.ts                 ← Optional (Tailwind v4 uses CSS-first config via @theme)
├── tsconfig.json                      ← Single tsconfig (Nuxt 4 manages sub-configs)
├── package.json
└── .env.example
```

## Key Rules

1. **`app/`** = all Vue code. The `~` alias points here.
2. **`server/`** = Nitro API proxy layer. All frontend API calls go to `/api/*` which Nitro forwards to the NestJS backend. This keeps the backend URL server-side only (no CORS, no exposed backend URL to the client).
3. **`shared/`** = types and utils used by both app and server contexts.
4. **`locales/`** = outside app/ (i18n module loads from root).
5. **Components** are organized by domain module, not by type.
6. **One composable per module** — `usePatients`, `useVisits`, etc.
7. **Pages map to routes** — `/patients/index.vue` → `/patients`, `/patients/[id].vue` → `/patients/:id`.
