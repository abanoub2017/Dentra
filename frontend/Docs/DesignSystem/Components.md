# Components — Dentra Design System

## Component Library Overview

Dentra uses **shadcn-vue** as the base component library, extended with custom components for domain-specific UI patterns.

## Base UI Components (shadcn-vue)

All shadcn components live in `app/components/ui/` and are auto-imported.

### Buttons

| Variant         | Class                   | Usage                                       |
| --------------- | ----------------------- | ------------------------------------------- |
| **Primary**     | `variant="default"`     | Main actions: Save, Confirm, Add Patient    |
| **Secondary**   | `variant="secondary"`   | Secondary actions: Cancel, Back             |
| **Destructive** | `variant="destructive"` | Dangerous actions: Delete, Remove           |
| **Ghost**       | `variant="ghost"`       | Subtle actions: sidebar items, icon buttons |
| **Outline**     | `variant="outline"`     | Alternative secondary style                 |

**States:** default, hover, active, disabled, loading

```vue
<Button variant="default" :disabled="isLoading">
  <Loader2 v-if="isLoading" class="me-2 h-4 w-4 animate-spin" />
  {{ $t('common.save') }}
</Button>
```

### Inputs

| Type            | Component                   | Usage                             |
| --------------- | --------------------------- | --------------------------------- |
| **Text**        | `<Input />`                 | Names, emails, phone numbers      |
| **Password**    | `<Input type="password" />` | Login password                    |
| **Search**      | `<Input type="search" />`   | Patient search bar                |
| **Textarea**    | `<Textarea />`              | Diagnosis, notes, medical history |
| **Select**      | `<Select />`                | Gender, role, status              |
| **Date Picker** | `<DatePicker />`            | Appointment date, DOB             |

**States:** default, focus, error, disabled

### Data Display

| Component    | Usage                                       |
| ------------ | ------------------------------------------- |
| `<Table />`  | Patient list, payment history               |
| `<Badge />`  | Status indicators (Active, Scheduled, Paid) |
| `<Avatar />` | Patient initials circle                     |
| `<Card />`   | Dashboard stats, patient cards              |
| `<Tabs />`   | Patient profile sections                    |

### Feedback

| Component      | Usage                                  |
| -------------- | -------------------------------------- |
| `<Toast />`    | Success/error notifications            |
| `<Alert />`    | Warning messages, info banners         |
| `<Dialog />`   | Modals (add patient, book appointment) |
| `<Skeleton />` | Loading placeholders                   |

## Badge Variants (Status System)

```vue
<!-- Appointment Status -->
<Badge variant="default">{{ $t('status.scheduled') }}</Badge>
<!-- Blue -->
<Badge variant="success">{{ $t('status.completed') }}</Badge>
<!-- Green -->
<Badge variant="secondary">{{ $t('status.cancelled') }}</Badge>
<!-- Gray -->

<!-- Patient Status -->
<Badge variant="success">{{ $t('status.active') }}</Badge>
<!-- Green -->
<Badge variant="secondary">{{ $t('status.archived') }}</Badge>
<!-- Gray -->

<!-- Payment Status -->
<Badge variant="success">{{ $t('status.paid') }}</Badge>
<!-- Green -->
<Badge variant="warning">{{ $t('status.partial') }}</Badge>
<!-- Orange -->
<Badge variant="destructive">{{ $t('status.unpaid') }}</Badge>
<!-- Red -->
```

## Empty States

Every list/table must have an empty state when no data exists:

```vue
<div
  v-if="patients.length === 0"
  class="flex flex-col items-center justify-center py-16"
>
  <UsersIcon class="h-12 w-12 text-[var(--color-text-secondary)]" />
  <p class="mt-4 text-lg font-semibold text-[var(--color-text-primary)]">
    {{ $t('patients.emptyTitle') }}
  </p>
  <p class="mt-1 text-sm text-[var(--color-text-secondary)]">
    {{ $t('patients.emptyDescription') }}
  </p>
  <Button class="mt-4" @click="openAddPatient">
    {{ $t('patients.addFirst') }}
  </Button>
</div>
```

## Rules

1. Always use shadcn-vue components as the base — never build from scratch
2. Every component must support dark mode and RTL
3. All text in components must use i18n keys
4. Loading states: use `<Skeleton />` for initial loads, spinner for actions
5. **No `dir="auto"` on inputs** — the global `<html dir>` handles direction; adding `dir="auto"` on individual inputs is unnecessary and can cause inconsistent behavior
6. **Table text alignment** — use `text-start` / `text-end` in `<TableHead>` and `<TableCell>`, never hardcode `text-right` or `text-left`. `text-start` resolves to `right` in RTL (Arabic) and `left` in LTR (English)
7. **Dropdown/Select hover must use primary color** — all interactive list items (`DropdownMenuItem`, `SelectItem`, etc.) must use `focus:bg-primary/10 focus:text-primary` for hover/focus states. Never use `focus:bg-accent` (green) — the accent color is reserved for highlights, not interactive hover states
8. Error states: use `<Alert variant="destructive">` with clear error messages
9. **No physical CSS positioning** — never use `right-*`, `left-*`, `text-left`, `text-right` in any component. Always use logical properties: `end-*`, `start-*`, `text-start`, `text-end`. Example: Dialog close button uses `end-4` not `right-4`
10. **No `dir` overrides on inputs** — never add `dir="ltr"` or `dir="auto"` on inputs or their wrappers. Phone numbers and digits render correctly in RTL naturally. The global `<html dir>` handles everything
11. **No physical padding/margin** — never use `pr-*`, `pl-*`, `mr-*`, `ml-*`. Use logical properties: `pe-*`, `ps-*`, `me-*`, `ms-*`. These auto-adapt to RTL/LTR direction
12. **Zod validation messages must be i18n-translated** — use `computed()` to wrap the schema and `t()` for messages. Never hardcode English strings like `{ message: 'Required' }`
13. **Portal-based components need explicit `dir`** — Select, Popover, and Dialog portals teleport content to `<body>` which may lose the RTL direction. Always bind `:dir` on the content element using locale from `useI18n()`
