# Reusable Components Rules — Dentra Frontend

## When to Create a Reusable Component

Create a component when:

1. The same UI pattern appears in **2+ places**
2. The element has **its own state or logic** (not just styling)
3. It represents a **domain concept** (PatientCard, VisitCard, StatCard)

Do NOT create a component for:

1. One-time layouts or sections (just inline in the page)
2. Pure styling wrappers (use Tailwind classes directly)
3. Thin wrappers around a single shadcn component with no additional logic

## Component Structure Rules

### Props

```typescript
// ✅ Always use TypeScript interfaces
interface Props {
  patient: Patient;
  showActions?: boolean;
}
const props = withDefaults(defineProps<Props>(), {
  showActions: true,
});
```

### Events

```typescript
// ✅ Always type emitted events
const emit = defineEmits<{
  (e: "edit", id: string): void;
  (e: "delete", id: string): void;
  (e: "select", patient: Patient): void;
}>();
```

### Slots

```vue
<!-- Use named slots for customization points -->
<Card>
  <CardHeader>
    <slot name="header" />
  </CardHeader>
  <CardContent>
    <slot />
  </CardContent>
  <CardFooter v-if="$slots.footer">
    <slot name="footer" />
  </CardFooter>
</Card>
```

## Component Checklist

Every reusable component must:

- [ ] Accept typed props (no `any`)
- [ ] Emit typed events (no `$emit('x', any)`)
- [ ] Support dark mode (use CSS variables)
- [ ] Support RTL (use logical properties: `ms-`, `me-`)
- [ ] Use i18n for all displayed text
- [ ] Handle loading state if it fetches data
- [ ] Handle empty/null props gracefully
- [ ] Be self-contained — no global side effects

## Naming Rules

| Location                   | Name Pattern                   | Example                |
| -------------------------- | ------------------------------ | ---------------------- |
| `components/ui/`           | `ComponentName.vue`            | `Button.vue`           |
| `components/shared/`       | `AppComponentName.vue`         | `AppSidebar.vue`       |
| `components/patients/`     | `PatientComponentName.vue`     | `PatientCard.vue`      |
| `components/visits/`       | `VisitComponentName.vue`       | `VisitCard.vue`        |
| `components/appointments/` | `AppointmentComponentName.vue` | `AppointmentModal.vue` |
| `components/payments/`     | `PaymentComponentName.vue`     | `PaymentFormModal.vue` |
| `components/dashboard/`    | `DashboardComponentName.vue`   | `StatCard.vue`         |

## Import Rules

- Components in `app/components/` are **auto-imported** by Nuxt — no manual imports
- shadcn-vue components in `ui/` are auto-imported
- Types must be explicitly imported from `shared/types/`

## Do Not

1. ❌ Put API calls inside components — use composables
2. ❌ Access `localStorage` inside components — use composables or plugins
3. ❌ Use `document` or `window` without `onMounted` or `<ClientOnly>`
4. ❌ Hardcode colors, spacing, or text
5. ❌ Create "god components" that do everything — split by responsibility
6. ❌ Use `dir="auto"` on `<Input>` or `<Textarea>` — the `<html dir>` attribute (set by i18n) handles directionality globally
7. ❌ Use hardcoded `text-right` or `text-left` for alignment — use `text-start` / `text-end` which auto-adapt to RTL/LTR
8. ❌ Use physical positioning like `right-*` or `left-*` — use logical `end-*` / `start-*` instead (e.g. close buttons, icons)
9. ❌ Add `dir="ltr"` or `dir="auto"` on inputs or wrappers — phone numbers and digits render correctly in RTL naturally; the global `<html dir>` handles direction
10. ❌ Use physical padding/margin (`pr-*`, `pl-*`, `mr-*`, `ml-*`) — use logical `pe-*`, `ps-*`, `me-*`, `ms-*` instead
11. ❌ Hardcode Zod validation messages in English — always use `t()` from `useI18n()` and wrap the schema in `computed()` for reactivity
12. ❌ Forget to pass `dir` on portal-based components (Select, Popover, Dialog) — portal content teleports outside the app tree and can lose RTL; always bind `:dir` explicitly
