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
