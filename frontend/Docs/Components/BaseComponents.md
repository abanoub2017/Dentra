# Base Components — Dentra Frontend

## Overview

Base components are the **shadcn-vue** primitives installed in `app/components/ui/`. These are the building blocks for all domain components.

## Installed Components

| Component        | Import                                    | Usage                              |
| ---------------- | ----------------------------------------- | ---------------------------------- |
| **Button**       | `<Button>`                                | All clickable actions              |
| **Input**        | `<Input>`                                 | Text inputs, search fields         |
| **Textarea**     | `<Textarea>`                              | Multi-line text (notes, diagnosis) |
| **Select**       | `<Select>`                                | Dropdowns (gender, role, status)   |
| **Card**         | `<Card>`, `<CardHeader>`, `<CardContent>` | Content containers                 |
| **Dialog**       | `<Dialog>`, `<DialogContent>`             | Modals and forms                   |
| **AlertDialog**  | `<AlertDialog>`                           | Confirmation dialogs               |
| **Table**        | `<Table>`, `<TableHeader>`, `<TableRow>`  | Data tables                        |
| **Badge**        | `<Badge>`                                 | Status indicators                  |
| **Avatar**       | `<Avatar>`, `<AvatarFallback>`            | Patient initials                   |
| **Tabs**         | `<Tabs>`, `<TabsList>`, `<TabsTrigger>`   | Profile sections                   |
| **Toast**        | `useToast()`                              | Notifications                      |
| **Skeleton**     | `<Skeleton>`                              | Loading placeholders               |
| **DropdownMenu** | `<DropdownMenu>`                          | User menu, action menus            |
| **Sheet**        | `<Sheet>`                                 | Mobile sidebar drawer              |
| **Separator**    | `<Separator>`                             | Dividers                           |
| **Label**        | `<Label>`                                 | Form labels                        |
| **Switch**       | `<Switch>`                                | Toggles (dark mode)                |

## Installation

```bash
# shadcn-vue add components as needed
npx shadcn-vue@latest add button
npx shadcn-vue@latest add input
npx shadcn-vue@latest add card
npx shadcn-vue@latest add dialog
npx shadcn-vue@latest add table
npx shadcn-vue@latest add badge
npx shadcn-vue@latest add avatar
npx shadcn-vue@latest add tabs
npx shadcn-vue@latest add toast
npx shadcn-vue@latest add skeleton
npx shadcn-vue@latest add dropdown-menu
npx shadcn-vue@latest add sheet
npx shadcn-vue@latest add alert-dialog
npx shadcn-vue@latest add select
npx shadcn-vue@latest add label
npx shadcn-vue@latest add switch
npx shadcn-vue@latest add separator
```

## Customization

shadcn-vue components live in `app/components/ui/` and CAN be customized:

- Modify the Tailwind classes in the component files
- Add CSS variable references for dark mode support
- Ensure all text is replaceable with i18n

## Rules

1. **Install via CLI** — always use `npx shadcn-vue@latest add [component]`
2. **Don't duplicate** — check if a base component already handles your use case
3. **Extend, don't rewrite** — wrap shadcn components in domain components if needed
4. **All base components auto-import** — no manual import statements needed
5. **No `dir="auto"` on inputs** — never add `dir="auto"` to `<Input>` or `<Textarea>`. The global `<html dir>` (set by `@nuxtjs/i18n`) handles text direction automatically
6. **Table alignment must use `text-start`** — `<TableHead>` and `<TableCell>` must use `text-start` (not `text-right` or `text-left`) so alignment auto-adapts to RTL (Arabic → right) and LTR (English → left)
7. **Dropdown/Select hover uses primary color** — hover/focus state on `DropdownMenuItem`, `SelectItem`, and similar must use `focus:bg-primary/10 focus:text-primary`. Never use `focus:bg-accent` (green) for interactive items
8. **Never use physical positioning (`right-*`, `left-*`, `text-left`, `text-right`)** — always use logical properties: `end-*`, `start-*`, `text-start`, `text-end`. These auto-adapt to RTL (Arabic) and LTR (English). Applies to all components including Dialog close buttons, icon positioning, etc.
9. **No `dir` overrides on inputs or wrappers** — never add `dir="ltr"` or `dir="auto"` on inputs or their wrappers. Phone numbers and digits render correctly in RTL naturally. The global `<html dir>` handles everything
10. **Never use physical padding/margin (`pr-*`, `pl-*`, `mr-*`, `ml-*`)** — always use logical equivalents: `pe-*`, `ps-*`, `me-*`, `ms-*`. This applies to all components including dropdown items, select items, labels, etc.
11. **Zod validation messages must use i18n** — never hardcode validation messages like `{ message: 'Required' }`. Use `t()` from `useI18n()` and wrap the schema in `computed()` so messages react to locale changes: `computed(() => toTypedSchema(z.object({ field: z.string().min(1, { message: t('errors.requiredFields') }) })))`
12. **Portal-based components must pass `dir` explicitly** — components that use portals (Select, Popover, Dialog) teleport content outside the app tree, which can lose the RTL `dir` attribute. Always bind `:dir` on the portal content element using `useI18n()` locale to compute the correct direction
