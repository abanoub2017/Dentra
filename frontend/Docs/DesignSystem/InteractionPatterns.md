# Interaction Patterns — Dentra Design System

## Form Submission

```
User fills form → Click Submit → Button shows spinner →
  Success: Toast notification + redirect or close modal
  Error: Inline error messages per field + Toast with summary
```

- Submit button shows a loading spinner while request is pending
- Disable all form inputs during submission
- Show validation errors inline below each field
- Show API errors as a Toast notification

## Modals (Dialogs)

- Used for: Add Patient, Edit Patient, Add Appointment, Record Payment
- Always include: title, body, action buttons (Save + Cancel)
- Close on: Cancel button, X button, Escape key, click outside
- Prevent body scroll when modal is open
- Loading state: spinner in Save button, inputs disabled

## Search & Filter

- Search input has debounce (300ms) — don't fire on every keystroke
- Filters apply immediately on selection (no "Apply" button needed)
- Show active filter count badge
- "Clear all filters" link when any filter is active
- Empty results: show empty state with suggestion to adjust filters

## Tables

- Sortable columns: click header to sort (toggle asc/desc)
- Row hover: subtle highlight `bg-[var(--color-primary-light)]`
- Row click: navigates to detail page (e.g., patient profile)
- Actions column: icon buttons for quick actions (view, edit, delete)
- Pagination: bottom of table, showing "Showing X-Y of Z"

## Loading States

| Context               | Pattern                                      |
| --------------------- | -------------------------------------------- |
| **Initial page load** | Skeleton placeholders matching content shape |
| **Button action**     | Spinner icon replaces button text/icon       |
| **Table refresh**     | Subtle opacity overlay on table body         |
| **Navigation**        | Nuxt page transition (fade)                  |

## Toast Notifications

| Type                 | When                                                  |
| -------------------- | ----------------------------------------------------- |
| **Success** (green)  | Patient created, payment recorded, appointment booked |
| **Error** (red)      | API failure, validation error, network issue          |
| **Warning** (orange) | Session expiring, unsaved changes                     |
| **Info** (blue)      | General information messages                          |

- Position: top-right (LTR), top-left (RTL)
- Auto-dismiss: 5 seconds
- Dismissable: click X to close early
- Stack: up to 3 visible, oldest dismissed first

## Confirmation Dialogs

Required before destructive actions:

- Delete/archive a patient
- Cancel an appointment
- Remove a team member

```vue
<AlertDialog>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>{{ $t('confirm.deletePatient') }}</AlertDialogTitle>
      <AlertDialogDescription>{{ $t('confirm.deletePatientDesc') }}</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>{{ $t('common.cancel') }}</AlertDialogCancel>
      <AlertDialogAction variant="destructive">{{ $t('common.delete') }}</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
```

## Keyboard Shortcuts (Future Enhancement)

| Shortcut       | Action                     |
| -------------- | -------------------------- |
| `Ctrl/Cmd + K` | Global search              |
| `Escape`       | Close modal / clear search |
| `Enter`        | Submit form (when focused) |

## Rules

1. Every action must have immediate visual feedback (spinner, toast, state change)
2. Never leave the user wondering "did it work?" — always confirm success or show error
3. Destructive actions always require confirmation
4. Search always has debounce — never fire on every keystroke
5. All interaction patterns must work identically in RTL mode
