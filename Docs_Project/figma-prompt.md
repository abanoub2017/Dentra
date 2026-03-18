# Figma Design Prompt
## Dental Clinic Management System — Full UI/UX Design

---

## Instructions for Claude / LLM with Figma Access

You are a senior UI/UX designer. Your task is to design a complete, production-ready Figma file for a **Dental Clinic Management SaaS Platform**. Follow every section below precisely.

---

## 1. Project Setup in Figma

Create a Figma file named: `Dentra — UI Design System v1.0`

Structure the file with the following pages:
1. `🎨 Design System` — colors, typography, components, icons
2. `🗺️ User Flow` — complete flow diagrams for all roles
3. `📱 Screens — Light Mode (EN)` — all screens in English, LTR
4. `📱 Screens — Light Mode (AR)` — all screens in Arabic, RTL
5. `🌙 Screens — Dark Mode (EN)` — all screens dark, English
6. `🌙 Screens — Dark Mode (AR)` — all screens dark, Arabic
7. `📦 Components` — all reusable UI components

---

## 2. Design System

### Color Tokens

Define the following as Figma variables with light/dark mode variants:

| Token | Light Mode | Dark Mode |
|-------|-----------|-----------|
| `color/background` | #F5F7FA | #0F1A2E |
| `color/surface` | #FFFFFF | #1A2A45 |
| `color/surface-raised` | #FFFFFF | #223355 |
| `color/primary` | #1A6FB5 | #3A8FD5 |
| `color/primary-dark` | #0D3F6E | #1A6FB5 |
| `color/primary-light` | #E8F2FB | #1A3A60 |
| `color/accent` | #2ECC9A | #2ECC9A |
| `color/text-primary` | #2C3E50 | #E8EDF5 |
| `color/text-secondary` | #7F8C8D | #8FA3BB |
| `color/border` | #DDE3EC | #2A3F5F |
| `color/error` | #E74C3C | #FF6B6B |
| `color/success` | #27AE60 | #2ECC9A |
| `color/warning` | #F39C12 | #F5A623 |

### Typography

Define text styles:

| Style | Font | Size | Weight | Line Height |
|-------|------|------|--------|-------------|
| `Display/Large` | Inter (EN) / Cairo (AR) | 32px | 700 | 40px |
| `Display/Medium` | Inter / Cairo | 24px | 700 | 32px |
| `Heading/H1` | Inter / Cairo | 20px | 600 | 28px |
| `Heading/H2` | Inter / Cairo | 18px | 600 | 26px |
| `Heading/H3` | Inter / Cairo | 16px | 600 | 24px |
| `Body/Large` | Inter / Cairo | 15px | 400 | 22px |
| `Body/Regular` | Inter / Cairo | 14px | 400 | 20px |
| `Body/Small` | Inter / Cairo | 13px | 400 | 18px |
| `Label/Bold` | Inter / Cairo | 12px | 600 | 16px |
| `Label/Regular` | Inter / Cairo | 12px | 400 | 16px |
| `Caption` | Inter / Cairo | 11px | 400 | 15px |

### Spacing Scale
4, 8, 12, 16, 20, 24, 32, 40, 48, 64px

### Border Radius
- Small: 6px (inputs, small tags)
- Medium: 10px (cards, buttons)
- Large: 16px (modals, panels)
- Full: 9999px (pills, avatars)

---

## 3. User Flow Diagrams (Page 2)

Design the following flow diagrams using Figma's connector/arrow tools:

### Flow 1: Doctor / Secretary — Daily Workflow
```
Login → Dashboard → [Today's Appointments] → Select Patient → 
Patient Profile → Record Visit → Add Treatment → Record Payment → 
Generate QR / Share Portal Link
```

### Flow 2: New Patient Registration
```
Add Patient Button → Patient Form → Validate → Save → 
Auto-generate QR Code → Patient Profile Created → 
Option: Book First Appointment
```

### Flow 3: Excel Import Flow
```
Import Button → Download Template → Upload File → 
Preview Validation → Confirm Import → Patients Added → 
Summary Report
```

### Flow 4: Appointment Booking
```
Calendar View → Select Date/Time → Select Patient → 
Set Duration + Notes → Confirm → Appointment Added to Calendar → 
Appears in Patient Profile
```

### Flow 5: Patient Portal Flow
```
Patient Scans QR / Opens Link → Portal Loads (no login) → 
View: Treatment History | Treatment Plan | Next Appointment | Payments
```

---

## 4. Screens to Design

Design all screens below. Each screen must exist in 4 variants:
`Light/EN` | `Light/AR (RTL)` | `Dark/EN` | `Dark/AR (RTL)`

Frame size: 1440 × 900px (desktop web)

---

### Screen 01 — Login Page
**Elements:**
- Logo (top center)
- Headline: "Welcome back" / "مرحباً بك"
- Email input field
- Password input field
- "Forgot password?" link
- Login button (primary, full width)
- Language toggle (AR / EN) top right
- Dark mode toggle top right
- Footer: "© 2025 Dentra"

---

### Screen 02 — Dashboard (Doctor/Secretary View)
**Elements:**
- Left sidebar navigation (collapsed/expanded)
- Top bar: clinic name, user avatar, notifications bell, language toggle, dark mode toggle
- Stats row (4 cards): Total Patients | Today's Appointments | Outstanding Payments | New This Month
- Today's Appointments list (time, patient name, status badge)
- Recent Patients list (name, last visit date, status)
- Quick actions: + Add Patient | + Book Appointment
- Mini calendar widget

---

### Screen 03 — Patients List
**Elements:**
- Page title + breadcrumb
- Search bar (search by name or phone)
- Filter row: All | Active | Archived
- Import from Excel button
- Add Patient button (primary)
- Table: Avatar | Name | Phone | Gender | Last Visit | Status | Actions
- Pagination controls

---

### Screen 04 — Add / Edit Patient Form
**Elements:**
- Modal or full page form
- Fields: Full Name | Phone Number | Gender (select) | Date of Birth | Medical Notes (textarea)
- Save button | Cancel button
- Validation error states per field

---

### Screen 05 — Patient Profile
**Elements:**
- Patient header: avatar, name, phone, age, gender, patient ID
- QR code (displayed + download/share button)
- Tabs: Overview | Visit History | Treatment Plan | Appointments | Payments
- **Overview tab:** key stats, last visit, outstanding balance
- **Visit History tab:** chronological list of visits with diagnosis + treatment
- **Treatment Plan tab:** current plan steps with status indicators
- **Appointments tab:** upcoming and past appointments
- **Payments tab:** cost | paid | remaining | date per payment

---

### Screen 06 — Add Visit / Treatment
**Elements:**
- Patient name + ID in header
- Date (auto-filled today)
- Diagnosis (textarea)
- Treatment Performed (textarea)
- Notes (textarea)
- Follow-up Date (date picker)
- Treatment Cost (number input)
- Amount Paid (number input)
- Remaining (auto-calculated, read-only)
- Save Visit button

---

### Screen 07 — Calendar / Appointments
**Elements:**
- Month/Week/Day view toggle
- Navigation arrows (prev/next)
- Calendar grid with appointment blocks (colored by status)
- Appointment legend: Scheduled (blue) | Completed (green) | Cancelled (gray)
- Side panel: Today's appointments list
- + Add Appointment button (floating or top right)

---

### Screen 08 — Add Appointment Modal
**Elements:**
- Patient search/select (autocomplete)
- Date picker
- Time picker (start + end)
- Notes textarea
- Confirm | Cancel buttons

---

### Screen 09 — Payments Overview
**Elements:**
- Summary cards: Total Billed | Total Collected | Total Outstanding
- Filter: by patient, date range
- Table: Patient | Treatment | Cost | Paid | Remaining | Date | Status
- Export to Excel button

---

### Screen 10 — Excel Import Screen
**Elements:**
- Step indicator: 1. Upload → 2. Preview → 3. Confirm
- **Step 1:** Drop zone + browse button + "Download Template" link
- **Step 2:** Preview table of detected patients with validation flags
- **Step 3:** Confirmation summary with count + Import button

---

### Screen 11 — User Management (Doctor only)
**Elements:**
- List of clinic users
- Role badge per user: Doctor | Secretary
- Add User button
- Edit / Remove actions

---

### Screen 12 — Patient Portal (Public Page)
**Elements:**
- No sidebar, no navigation (standalone page)
- Dentra logo + clinic name header
- Patient name + greeting
- Language toggle (AR/EN)
- Dark mode toggle
- Tabs: My Treatment | My Appointments | My Payments
- **My Treatment tab:** visit cards with date, diagnosis, treatment, doctor notes
- **My Appointments tab:** upcoming appointment card (date, time, clinic)
- **My Payments tab:** table of payments with status (Paid / Pending / Partial)
- Footer: "Powered by Dentra"

---

### Screen 13 — Settings Page
**Elements:**
- Clinic Profile: name, address, phone, logo upload
- Language preference (AR/EN default)
- Theme preference (Light/Dark/System)
- Change password section
- Subscription plan info + upgrade button

---

## 5. Component Library (Page 7)

Build reusable components for:
- **Buttons:** Primary | Secondary | Danger | Ghost | Icon-only (all states: default, hover, active, disabled)
- **Inputs:** Text | Password | Search | Select | Textarea | Date Picker (default, focus, error, disabled)
- **Cards:** Stat card | Patient card | Appointment card | Payment card
- **Badges / Tags:** Status (Scheduled, Completed, Cancelled, Active, Archived)
- **Navigation:** Sidebar item (default, active, hover) | Top bar
- **Modals:** Base modal shell with header, body, footer
- **Tables:** Header row, data row (default, hover, selected)
- **Avatars:** Circle with initials, sizes: SM / MD / LG
- **Toasts / Alerts:** Success | Error | Warning | Info
- **Empty States:** No patients, no appointments, no payments found

---

## 6. RTL / Arabic Design Notes

- All layouts must mirror horizontally for Arabic (RTL)
- Navigation sidebar moves to the RIGHT side in RTL
- Icons that imply direction (arrows, chevrons) must be flipped in RTL
- Text alignment: right-aligned in RTL
- Use Cairo or Tajawal font for all Arabic text
- Numbers remain LTR even inside RTL layouts (per Unicode bidi standard)
- Dates in Arabic format: use Arabic numeral system or standard Arabic-locale formatting

---

## 7. Dark Mode Design Notes

- Background: #0F1A2E (not pure black — avoids harsh contrast)
- Surface/Cards: #1A2A45
- Borders: #2A3F5F
- Text Primary: #E8EDF5
- Text Secondary: #8FA3BB
- Primary blue shifts slightly lighter: #3A8FD5 (for better contrast on dark)
- Accent mint green stays the same: #2ECC9A
- All shadows replaced with subtle border + slight elevation difference
- Input fields: dark surface with lighter border on focus

---

## 8. Deliverable Checklist

Confirm the following before handing off Figma file:

- [ ] All 13 screens designed in 4 variants (Light EN, Light AR, Dark EN, Dark AR)
- [ ] Design system variables defined (color tokens, type styles, spacing)
- [ ] Component library complete with all states
- [ ] User flow diagrams complete for all 5 flows
- [ ] RTL layouts properly mirrored
- [ ] Dark mode tested for contrast (WCAG AA minimum)
- [ ] All screens use Auto Layout for responsiveness hints
- [ ] Assets named with consistent convention: `screen/01-login/light-en`
- [ ] Prototype connections added for primary user flows
