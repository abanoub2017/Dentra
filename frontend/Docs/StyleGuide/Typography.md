# Typography — Dentra Design Tokens

## Font Families

| Language          | Font  | Fallback              | Source       |
| ----------------- | ----- | --------------------- | ------------ |
| **English (LTR)** | Inter | system-ui, sans-serif | Google Fonts |
| **Arabic (RTL)**  | Cairo | Tajawal, sans-serif   | Google Fonts |

The font automatically switches based on the active locale via `@nuxtjs/i18n`.

## Type Scale

| Style Name       | Size             | Weight         | Line Height | Usage                          |
| ---------------- | ---------------- | -------------- | ----------- | ------------------------------ |
| `display-large`  | 32px (2rem)      | 700 (Bold)     | 40px        | Hero headings, welcome screens |
| `display-medium` | 24px (1.5rem)    | 700 (Bold)     | 32px        | Page titles                    |
| `heading-h1`     | 20px (1.25rem)   | 600 (SemiBold) | 28px        | Section titles                 |
| `heading-h2`     | 18px (1.125rem)  | 600 (SemiBold) | 26px        | Card titles, modal headers     |
| `heading-h3`     | 16px (1rem)      | 600 (SemiBold) | 24px        | Sub-section titles             |
| `body-large`     | 15px (0.9375rem) | 400 (Regular)  | 22px        | Important body text            |
| `body-regular`   | 14px (0.875rem)  | 400 (Regular)  | 20px        | Default body text              |
| `body-small`     | 13px (0.8125rem) | 400 (Regular)  | 18px        | Secondary content              |
| `label-bold`     | 12px (0.75rem)   | 600 (SemiBold) | 16px        | Form labels, table headers     |
| `label-regular`  | 12px (0.75rem)   | 400 (Regular)  | 16px        | Badges, tags, metadata         |
| `caption`        | 11px (0.6875rem) | 400 (Regular)  | 15px        | Timestamps, helper text        |

## Tailwind Classes

```html
<!-- Display -->
<h1 class="text-[2rem] font-bold leading-[40px]">Display Large</h1>
<h1 class="text-2xl font-bold leading-8">Display Medium</h1>

<!-- Headings -->
<h2 class="text-xl font-semibold leading-7">Heading H1</h2>
<h3 class="text-lg font-semibold">Heading H2</h3>
<h4 class="text-base font-semibold">Heading H3</h4>

<!-- Body -->
<p class="text-[15px] leading-[22px]">Body Large</p>
<p class="text-sm leading-5">Body Regular (default)</p>
<p class="text-[13px] leading-[18px]">Body Small</p>

<!-- Labels & Captions -->
<span class="text-xs font-semibold leading-4">Label Bold</span>
<span class="text-xs leading-4">Label Regular</span>
<span class="text-[11px] leading-[15px]">Caption</span>
```

## RTL Considerations

- Arabic text naturally reads right-to-left — `text-align` and `direction` handled by `dir="rtl"` on `<html>`
- Numbers inside Arabic text remain LTR (Unicode bidirectional algorithm handles this)
- Cairo font has proper Arabic ligatures and diacritics support
- Line heights may need slight adjustment for Arabic — test with real Arabic content

## Rules

1. **NEVER** hardcode text — always use i18n keys: `{{ $t('key') }}`
2. Use the type scale consistently — don't invent new sizes
3. Body text default is `body-regular` (14px)
4. Form labels use `label-bold` (12px, SemiBold)
5. All text must use `--color-text-primary` or `--color-text-secondary` — never raw black/white
