# Shadows — Dentra Design Tokens

## Light Mode Shadows

| Token       | Value                         | Tailwind Class | Usage                             |
| ----------- | ----------------------------- | -------------- | --------------------------------- |
| `shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)`  | `shadow-sm`    | Inputs on focus, small elevations |
| `shadow-md` | `0 4px 6px rgba(0,0,0,0.07)`  | `shadow-md`    | Cards, stat cards                 |
| `shadow-lg` | `0 10px 15px rgba(0,0,0,0.1)` | `shadow-lg`    | Dropdowns, popovers               |
| `shadow-xl` | `0 20px 25px rgba(0,0,0,0.1)` | `shadow-xl`    | Modals, dialogs                   |

## Dark Mode — No Shadows

In dark mode, shadows are invisible against dark backgrounds. Replace all shadows with:

1. **Subtle border** — `border border-[var(--color-border)]`
2. **Surface elevation** — use `--color-surface-raised` for elevated elements

```html
<!-- ✅ CORRECT — works in both modes -->
<div
  class="shadow-md dark:shadow-none dark:border dark:border-[var(--color-border)]
            bg-[var(--color-surface)]"
>
  Card content
</div>

<!-- Modal in dark mode — uses raised surface instead of shadow -->
<div
  class="shadow-xl dark:shadow-none
            bg-[var(--color-surface)] dark:bg-[var(--color-surface-raised)]"
>
  Modal content
</div>
```

## Usage Guide

| Element            | Light Mode                          | Dark Mode                                   |
| ------------------ | ----------------------------------- | ------------------------------------------- |
| **Cards**          | `shadow-md`                         | `border-[var(--color-border)]`              |
| **Modals**         | `shadow-xl`                         | `bg-[var(--color-surface-raised)]` + border |
| **Dropdowns**      | `shadow-lg`                         | `bg-[var(--color-surface-raised)]` + border |
| **Inputs (focus)** | `shadow-sm` + `ring-2 ring-primary` | `ring-2 ring-primary` only                  |
| **Sidebar**        | `shadow-md` (mobile overlay)        | border only                                 |
| **Toasts**         | `shadow-lg`                         | border + raised surface                     |

## Rules

1. **NEVER** use shadows in dark mode — always replace with borders + surface elevation
2. Keep shadows subtle — Dentra's style is clean and flat, not heavy/material
3. Only 4 shadow levels — don't create custom shadow values
4. All cards use `shadow-md` in light mode
5. All modals use `shadow-xl` in light mode
