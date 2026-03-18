# Spacing — Dentra Design Tokens

## Spacing Scale

Based on a **4px base unit**. Use Tailwind's built-in spacing utilities.

| Token      | Value | Tailwind Class           | Usage                                        |
| ---------- | ----- | ------------------------ | -------------------------------------------- |
| `space-1`  | 4px   | `p-1`, `m-1`, `gap-1`    | Tight spacing (icon padding, badge internal) |
| `space-2`  | 8px   | `p-2`, `m-2`, `gap-2`    | Small gaps (between inline elements)         |
| `space-3`  | 12px  | `p-3`, `m-3`, `gap-3`    | Input internal padding                       |
| `space-4`  | 16px  | `p-4`, `m-4`, `gap-4`    | Card padding, section gaps                   |
| `space-5`  | 20px  | `p-5`, `m-5`, `gap-5`    | Medium section spacing                       |
| `space-6`  | 24px  | `p-6`, `m-6`, `gap-6`    | Card body padding, form field gaps           |
| `space-8`  | 32px  | `p-8`, `m-8`, `gap-8`    | Section separation                           |
| `space-10` | 40px  | `p-10`, `m-10`, `gap-10` | Page-level padding                           |
| `space-12` | 48px  | `p-12`, `m-12`, `gap-12` | Large section padding                        |
| `space-16` | 64px  | `p-16`, `m-16`, `gap-16` | Hero/feature sections                        |

## Common Patterns

| Element             | Padding                   | Gap                           |
| ------------------- | ------------------------- | ----------------------------- |
| **Page container**  | `px-6 py-8` (24px / 32px) | —                             |
| **Card**            | `p-6` (24px)              | —                             |
| **Modal body**      | `p-6` (24px)              | —                             |
| **Form fields**     | —                         | `gap-4` (16px) between fields |
| **Input**           | `px-3 py-2` (12px / 8px)  | —                             |
| **Button**          | `px-4 py-2` (16px / 8px)  | `gap-2` (icon + text)         |
| **Table cell**      | `px-4 py-3` (16px / 12px) | —                             |
| **Sidebar item**    | `px-3 py-2` (12px / 8px)  | —                             |
| **Stats cards row** | —                         | `gap-4` or `gap-6`            |
| **Tabs**            | —                         | `gap-1` between tabs          |

## RTL Spacing

**Critical:** Use Tailwind's logical properties for directional spacing:

```html
<!-- ✅ CORRECT — works in both LTR and RTL -->
<div class="ms-4">
  <!-- margin-inline-start: 16px -->
  <div class="me-4">
    <!-- margin-inline-end: 16px -->
    <div class="ps-3">
      <!-- padding-inline-start: 12px -->
      <div class="pe-3">
        <!-- padding-inline-end: 12px -->

        <!-- ❌ WRONG — breaks in RTL -->
        <div class="ml-4">
          <!-- always left, wrong in RTL -->
          <div class="mr-4"><!-- always right, wrong in RTL --></div>
        </div>
      </div>
    </div>
  </div>
</div>
```

## Rules

1. **Always** use the spacing scale — no arbitrary values like `p-[7px]`
2. **Always** use `ms-`/`me-`/`ps-`/`pe-` instead of `ml-`/`mr-`/`pl-`/`pr-`
3. Use `gap-` for flex/grid gaps instead of margins on children
4. Consistent padding: cards = `p-6`, inputs = `px-3 py-2`, buttons = `px-4 py-2`
