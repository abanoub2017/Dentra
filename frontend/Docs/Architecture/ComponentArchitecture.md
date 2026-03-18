# Component Architecture — Dentra Frontend

## Component Hierarchy

```
Pages (route-level)
  └── Layouts (default, portal)
        └── Domain Components (PatientTable, VisitCard)
              └── Base UI Components (Button, Input, Card — shadcn-vue)
```

## Component Categories

### 1. Base UI Components (`app/components/ui/`)

- **Source:** shadcn-vue (installed via CLI)
- **Purpose:** Atomic, unstyled primitives — Button, Input, Card, Dialog, Table, Badge
- **Rules:**
  - Never modify shadcn components directly — extend via wrapper if needed
  - These are auto-imported by Nuxt

### 2. Shared Components (`app/components/shared/`)

- **Purpose:** App-wide components used across multiple pages
- **Examples:** AppSidebar, AppTopBar, LanguageToggle, DarkModeToggle, EmptyState
- **Rules:**
  - Must work in any context (any page, any layout)
  - Must support dark mode + RTL
  - Must use i18n keys

### 3. Domain Components (`app/components/[module]/`)

- **Purpose:** Components specific to a feature module
- **Examples:** PatientCard, PatientFormModal, CalendarView, VisitCard
- **Rules:**
  - Scoped to their module — `patients/PatientCard.vue` is only used in patient pages
  - Can import shared components and base UI components
  - Must NOT import from other domain modules directly

### 4. Pages (`app/pages/`)

- **Purpose:** Route-level components, minimal logic
- **Rules:**
  - Pages are primarily composition layers — they assemble domain components
  - Data fetching happens in composables, consumed in pages
  - Keep template logic minimal — delegate to child components

## Component Template Pattern

```vue
<!-- app/components/patients/PatientCard.vue -->
<script setup lang="ts">
import type { Patient } from "~/shared/types/patient.types";

interface Props {
  patient: Patient;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  (e: "edit", id: string): void;
  (e: "view", id: string): void;
}>();
</script>

<template>
  <Card class="cursor-pointer" @click="emit('view', patient.id)">
    <CardHeader class="flex flex-row items-center gap-4">
      <Avatar>
        <AvatarFallback>{{ patient.fullName.slice(0, 2) }}</AvatarFallback>
      </Avatar>
      <div>
        <CardTitle class="text-base">{{ patient.fullName }}</CardTitle>
        <CardDescription>{{ patient.phone }}</CardDescription>
      </div>
      <Badge
        class="ms-auto"
        :variant="patient.status === 'ACTIVE' ? 'success' : 'secondary'"
      >
        {{ $t(`status.${patient.status.toLowerCase()}`) }}
      </Badge>
    </CardHeader>
  </Card>
</template>
```

## Data Flow

```
Page
  → calls composable (usePatients)
    → composable calls useApiFetch (API layer)
      → returns reactive data
  → passes data as props to domain components
  → domain components emit events back to page
  → page calls composable methods (create, update, delete)
```

## Rules

1. **Props down, events up** — never mutate props, always emit
2. **One composable per module** — all API logic for patients in `usePatients`
3. **No cross-module imports** — PatientCard must not import AppointmentModal
4. **Keep pages thin** — pages compose components, not implement UI details
5. **Type all props** — use TypeScript interfaces, no `any`
6. **Name components with module prefix** — `PatientsPatientCard` (auto by Nuxt 4)
