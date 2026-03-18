# API Integration Guide — Dentra Frontend

## API Layer Architecture

```
Page / Component
  → Composable (usePatients, useAuth, etc.)
    → useApiFetch (createUseFetch factory)
      → $fetch to /api/* (same-origin)
        → Nitro server/api/ proxy routes
          → NestJS Backend API (server-side only, never exposed to client)
```

> **Why Nitro proxy?** The NestJS backend URL is only known server-side. All client requests hit `/api/*` on the same domain — Nitro forwards them to the backend. No CORS needed, no backend URL exposed to the browser.

## The API Factory — `useApiFetch`

Nuxt 4.4's `createUseFetch` creates a pre-configured fetch composable:

```typescript
// app/composables/useApi.ts
export const useApiFetch = createUseFetch((opts) => {
  const { token } = useAuth();

  return {
    ...opts,
    baseURL: "/api",
    headers: {
      ...opts.headers,
      ...(token.value ? { Authorization: `Bearer ${token.value}` } : {}),
    },
  };
});
```

**What it does automatically:**

- Uses `/api` as `baseURL` — all requests go to Nitro proxy (same-origin)
- Nitro `server/api/` routes forward requests to the NestJS backend using the server-only `NUXT_API_URL` env var
- Attaches JWT `Authorization` header if user is logged in
- No CORS issues — same-origin requests. Backend URL never reaches the browser

## Composable Pattern

Each module has one composable that wraps all API calls:

```typescript
// app/composables/usePatients.ts
export function usePatients() {
  // List — uses useAsyncData for SSR + caching
  const getAll = (search?: string) => {
    return useAsyncData("patients", () =>
      useApiFetch("/patients", { params: { search } }),
    );
  };

  // Single patient — locale-reactive key
  const getById = (id: string) => {
    const { locale } = useI18n();
    return useAsyncData(
      computed(() => `patient-${id}-${locale.value}`),
      () => useApiFetch(`/patients/${id}`),
    );
  };

  // Create — no useAsyncData (one-time action)
  const create = (data: CreatePatientDto) => {
    return useApiFetch("/patients", { method: "POST", body: data });
  };

  // Update
  const update = (id: string, data: UpdatePatientDto) => {
    return useApiFetch(`/patients/${id}`, { method: "PATCH", body: data });
  };

  // Delete
  const remove = (id: string) => {
    return useApiFetch(`/patients/${id}`, { method: "DELETE" });
  };

  return { getAll, getById, create, update, remove };
}
```

## Data Fetching Rules

### Use `useAsyncData` for:

- Page-level data (patient list, dashboard stats)
- Data that benefits from SSR caching
- Data that should survive page navigation

### Use raw `useApiFetch` for:

- Mutations (POST, PATCH, DELETE)
- One-time actions (login, import confirm)
- Data that doesn't need caching

### Keys must be unique:

```typescript
// ✅ Correct — unique keys
useAsyncData("patients", fetchFn);
useAsyncData("patient-123", fetchFn);
useAsyncData("dashboard-stats", fetchFn);

// ❌ Wrong — duplicate keys share data (Nuxt 4 singleton behavior)
useAsyncData("data", fetchPatientsF);
useAsyncData("data", fetchAppointmentsFn); // CONFLICTS!
```

### Locale-reactive keys for i18n:

```typescript
// When backend returns locale-specific data
const { locale } = useI18n();
useAsyncData(
  computed(() => `patient-${id}-${locale.value}`),
  () =>
    useApiFetch(`/patients/${id}`, {
      headers: { "Accept-Language": locale.value },
    }),
);
```

## Error Handling

```typescript
// In composables — let errors bubble up
const create = async (data: CreatePatientDto) => {
  return useApiFetch("/patients", { method: "POST", body: data });
};

// In pages — handle errors
const { error } = await usePatients().getAll();
if (error.value) {
  // Show error toast
}

// For mutations
try {
  await usePatients().create(formData);
  toast.success(t("patients.created"));
} catch (err) {
  toast.error(t("errors.createFailed"));
}
```

## API Response Format (Expected from Backend)

```typescript
// Success
{ data: T, message?: string }

// Error
{ statusCode: number, message: string, errors?: Record<string, string[]> }

// Paginated
{ data: T[], meta: { total: number, page: number, limit: number, totalPages: number } }
```

## Rules

1. **One composable per module** — never call `useApiFetch` directly in components
2. **Keys must be unique** — use descriptive names: `patients`, `patient-${id}`, `dashboard-stats`
3. **Include locale in key** when data varies by language
4. **Mutations don't use useAsyncData** — use raw `useApiFetch`
5. **Handle errors in pages** — composables return raw responses
6. **Never store tokens in code** — `useAuth` manages token lifecycle
