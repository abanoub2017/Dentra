# Border Radius — Dentra Design Tokens

## Radius Scale

| Token         | Value  | Tailwind Class | Usage                            |
| ------------- | ------ | -------------- | -------------------------------- |
| `radius-sm`   | 6px    | `rounded-md`   | Inputs, small tags, badges       |
| `radius-md`   | 10px   | `rounded-lg`   | Cards, buttons, dropdowns        |
| `radius-lg`   | 16px   | `rounded-xl`   | Modals, panels, large cards      |
| `radius-full` | 9999px | `rounded-full` | Pills, avatars, circular buttons |

## Usage Guide

| Element                 | Radius | Class          |
| ----------------------- | ------ | -------------- |
| **Input fields**        | 6px    | `rounded-md`   |
| **Buttons**             | 10px   | `rounded-lg`   |
| **Cards**               | 10px   | `rounded-lg`   |
| **Modals**              | 16px   | `rounded-xl`   |
| **Dropdown menus**      | 10px   | `rounded-lg`   |
| **Avatars**             | 9999px | `rounded-full` |
| **Badges / Tags**       | 9999px | `rounded-full` |
| **Sidebar items**       | 6px    | `rounded-md`   |
| **Tabs**                | 6px    | `rounded-md`   |
| **Toast notifications** | 10px   | `rounded-lg`   |

## Rules

1. Use only the 4 defined radius values — no arbitrary `rounded-[8px]`
2. Buttons and cards always use `rounded-lg` (10px)
3. Inputs and small interactive items use `rounded-md` (6px)
4. Avatars and pills are always `rounded-full`
5. Modals use `rounded-xl` (16px) for a softer feel
