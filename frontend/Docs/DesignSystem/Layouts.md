# Layouts — Dentra Design System

## Layout Types

Dentra has **2 layouts** that serve different purposes:

### 1. Default Layout (`app/layouts/default.vue`)

Used for all authenticated app pages (dashboard, patients, appointments, payments, settings).

```
┌──────────────────────────────────────────────────┐
│  Top Bar (clinic name, user menu, lang, theme)   │
├──────────┬───────────────────────────────────────┤
│          │                                       │
│ Sidebar  │          Main Content                 │
│  (nav)   │            <slot />                   │
│          │                                       │
│          │                                       │
│          │                                       │
└──────────┴───────────────────────────────────────┘
```

**Sidebar:**

- Width: 256px expanded, 64px collapsed
- Position: LEFT in LTR, RIGHT in RTL
- Collapses to drawer/overlay on mobile (< 768px)
- Navigation items: Dashboard, Patients, Appointments, Payments, Settings
- Each item: icon + label (label hidden when collapsed)

**Top Bar:**

- Height: 64px
- Contains: clinic name, notification bell, language toggle (AR/EN), dark mode toggle, user avatar dropdown
- Sticky (fixed to top)

### 2. Portal Layout (`app/layouts/portal.vue`)

Used for the public patient portal page only. Minimal, no sidebar, no authentication.

```
┌──────────────────────────────────────────────────┐
│  Header (Dentra logo, clinic name, lang, theme)  │
├──────────────────────────────────────────────────┤
│                                                  │
│              Main Content                        │
│               <slot />                           │
│                                                  │
│                                                  │
├──────────────────────────────────────────────────┤
│           Footer (Powered by Dentra)             │
└──────────────────────────────────────────────────┘
```

### 3. No Layout (Login Page)

The login page uses no layout wrapper — it's a standalone fullscreen page.

## Page Structure Pattern

Every page inside the default layout follows this structure:

```vue
<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-xl font-semibold text-[var(--color-text-primary)]">
          {{ $t("patients.title") }}
        </h1>
        <p class="mt-1 text-sm text-[var(--color-text-secondary)]">
          {{ $t("patients.subtitle") }}
        </p>
      </div>
      <Button @click="openAdd">
        <PlusIcon class="me-2 h-4 w-4" />
        {{ $t("patients.add") }}
      </Button>
    </div>

    <!-- Filters / Search -->
    <div class="flex items-center gap-4">
      <!-- search, filters -->
    </div>

    <!-- Main Content (table, cards, etc.) -->
    <Card>
      <!-- content -->
    </Card>
  </div>
</template>
```

## RTL Layout Behavior

| Element                 | LTR       | RTL                  |
| ----------------------- | --------- | -------------------- |
| Sidebar                 | Left side | Right side           |
| Text alignment          | Left      | Right                |
| Icons (arrows/chevrons) | Default   | Flipped horizontally |
| Breadcrumb separators   | `>`       | `<`                  |
| Close button (modal)    | Top-right | Top-left             |
| Back button arrow       | `←`       | `→`                  |

## Responsive Breakpoints

| Breakpoint | Width  | Behavior                         |
| ---------- | ------ | -------------------------------- |
| `sm`       | 640px  | —                                |
| `md`       | 768px  | Sidebar becomes overlay drawer   |
| `lg`       | 1024px | Sidebar visible, content adjusts |
| `xl`       | 1280px | Full layout                      |
| `2xl`      | 1536px | Max content width                |

## Rules

1. All app pages use the `default` layout — never create custom layouts for app pages
2. Portal pages use the `portal` layout — standalone, no auth
3. Login page uses no layout
4. Page content max-width: constrained to prevent ultra-wide stretching
5. Sidebar state (expanded/collapsed) persists in localStorage
