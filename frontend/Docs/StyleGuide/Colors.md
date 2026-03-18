# Colors — Dentra Design Tokens

## Color System

Dentra uses CSS custom properties (variables) with two modes: **Light** and **Dark**. Dark mode is toggled via the `dark` class on `<html>`.

## Color Tokens

| Token                    | Light Mode | Dark Mode | Usage                                   |
| ------------------------ | ---------- | --------- | --------------------------------------- |
| `--color-background`     | `#F5F7FA`  | `#0F1A2E` | Page background                         |
| `--color-surface`        | `#FFFFFF`  | `#1A2A45` | Cards, panels, modals                   |
| `--color-surface-raised` | `#FFFFFF`  | `#223355` | Elevated surfaces (dropdowns, popovers) |
| `--color-primary`        | `#1A6FB5`  | `#3A8FD5` | Primary buttons, active states, links   |
| `--color-primary-dark`   | `#0D3F6E`  | `#1A6FB5` | Primary hover, headers                  |
| `--color-primary-light`  | `#E8F2FB`  | `#1A3A60` | Primary background tints, selected rows |
| `--color-accent`         | `#2ECC9A`  | `#2ECC9A` | Success highlights, mint accents        |
| `--color-text-primary`   | `#2C3E50`  | `#E8EDF5` | Main body text                          |
| `--color-text-secondary` | `#7F8C8D`  | `#8FA3BB` | Muted text, labels, timestamps          |
| `--color-border`         | `#DDE3EC`  | `#2A3F5F` | Input borders, dividers, card borders   |
| `--color-error`          | `#E74C3C`  | `#FF6B6B` | Error states, destructive actions       |
| `--color-success`        | `#27AE60`  | `#2ECC9A` | Success messages, positive badges       |
| `--color-warning`        | `#F39C12`  | `#F5A623` | Warnings, partial payment status        |

## Status Colors

| Status    | Color                      | Usage                                 |
| --------- | -------------------------- | ------------------------------------- |
| Scheduled | `primary` (#1A6FB5)        | Upcoming appointments                 |
| Completed | `success` (#27AE60)        | Completed appointments, paid payments |
| Cancelled | `text-secondary` (#7F8C8D) | Cancelled appointments                |
| Active    | `success` (#27AE60)        | Active patients                       |
| Archived  | `text-secondary` (#7F8C8D) | Archived patients                     |
| Paid      | `success` (#27AE60)        | Fully paid                            |
| Partial   | `warning` (#F39C12)        | Partially paid                        |
| Unpaid    | `error` (#E74C3C)          | Outstanding balance                   |

## CSS Implementation

```css
/* app/assets/css/main.css */

:root {
  --color-background: #f5f7fa;
  --color-surface: #ffffff;
  --color-surface-raised: #ffffff;
  --color-primary: #1a6fb5;
  --color-primary-dark: #0d3f6e;
  --color-primary-light: #e8f2fb;
  --color-accent: #2ecc9a;
  --color-text-primary: #2c3e50;
  --color-text-secondary: #7f8c8d;
  --color-border: #dde3ec;
  --color-error: #e74c3c;
  --color-success: #27ae60;
  --color-warning: #f39c12;
}

.dark {
  --color-background: #0f1a2e;
  --color-surface: #1a2a45;
  --color-surface-raised: #223355;
  --color-primary: #3a8fd5;
  --color-primary-dark: #1a6fb5;
  --color-primary-light: #1a3a60;
  --color-accent: #2ecc9a;
  --color-text-primary: #e8edf5;
  --color-text-secondary: #8fa3bb;
  --color-border: #2a3f5f;
  --color-error: #ff6b6b;
  --color-success: #2ecc9a;
  --color-warning: #f5a623;
}
```

## Tailwind Usage

```html
<!-- Background -->
<div class="bg-[var(--color-background)]">
  <!-- Text -->
  <p class="text-[var(--color-text-primary)]">Main text</p>
  <p class="text-[var(--color-text-secondary)]">Muted text</p>

  <!-- Borders -->
  <div class="border border-[var(--color-border)]">
    <!-- Primary button -->
    <button
      class="bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white"
    ></button>
  </div>
</div>
```

## Rules

1. **NEVER** use hardcoded hex colors in components — always reference CSS variables
2. **NEVER** use `bg-black` or `bg-white` — use `--color-background` and `--color-surface`
3. Dark mode must NOT use pure black (`#000000`) — use navy-based `#0F1A2E`
4. All shadows in dark mode are replaced with subtle borders + elevation
5. The accent mint green (`#2ECC9A`) stays the same in both modes
