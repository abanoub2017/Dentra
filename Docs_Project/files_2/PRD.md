# 🦷 Dentra — Dental Clinic Management System

## Product Requirements Document (PRD)

|                      |                                     |
| -------------------- | ----------------------------------- |
| **Version**          | v1.0 — MVP                          |
| **Date**             | 2025                                |
| **Status**           | Draft                               |
| **Audience**         | Engineering · Design · Stakeholders |
| **Language Support** | Arabic (AR) + English (EN)          |
| **Theme Support**    | Light + Dark Mode                   |

---

## 1. Executive Summary

The Dental Clinic Management System is a cloud-based SaaS platform designed to help small and medium-sized dental clinics digitize and streamline their operations. The system replaces outdated manual workflows — such as paper notebooks, Excel spreadsheets, and WhatsApp communications — with a centralized, easy-to-use digital platform.

The platform enables clinic staff to manage patients, appointments, treatments, and payments from a single dashboard. It also provides patients with a personal portal to view their treatment plans, visit history, and upcoming appointments — accessible via a QR code or secure link.

The MVP (Minimum Viable Product) focuses on delivering the core functionality needed to validate the product in the market before iterating with advanced features.

---

## 2. Problem Statement

Dental clinics — especially small and medium-sized practices — face significant operational challenges when relying on manual tools:

- Patient data is scattered across notebooks, Excel files, and messaging apps
- Appointment scheduling is error-prone and hard to track
- Treatment history is difficult to retrieve quickly during a visit
- Payment tracking is inconsistent, leading to revenue loss
- Patient communication relies heavily on phone calls and WhatsApp
- Importing or migrating existing patient records is a manual, time-consuming task

These issues result in lost data, missed appointments, poor patient experience, and reduced clinic efficiency. There is a clear need for an affordable, purpose-built system that addresses all of these pain points in one platform.

---

## 3. Product Vision & Goals

### 3.1 Vision Statement

> To become the leading dental clinic management platform in the Arab world, empowering clinics of all sizes to deliver better patient care through smart, simple, and affordable digital tools.

### 3.2 Goals

- Reduce manual data entry and eliminate paper-based records
- Provide a centralized view of all clinic operations
- Improve appointment adherence and reduce no-shows
- Enhance patient engagement through a self-service portal
- Enable clinics to migrate existing patient data quickly via Excel import
- Operate as a scalable multi-tenant SaaS platform

### 3.3 Success Metrics (KPIs)

| Metric                            | Target (6 months post-launch)  |
| --------------------------------- | ------------------------------ |
| Active Clinics                    | 50+ subscribed clinics         |
| Patient Records Created           | 5,000+ records                 |
| Monthly Recurring Revenue (MRR)   | Growing month-over-month       |
| Appointment Missed Rate Reduction | 30% decrease vs. baseline      |
| Patient Portal Adoption           | 60%+ of patients use portal    |
| Excel Import Usage                | 80%+ of new clinics use import |
| System Uptime                     | 99.5%+                         |

---

## 4. Target Users & Personas

### 4.1 Primary Target Market

Small to medium-sized dental clinics in Arabic-speaking markets that currently rely on manual or semi-manual tools to manage their operations.

### 4.2 User Roles & Personas

| Role                         | Permissions                                                                                                                                                           |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Doctor / Clinic Owner**    | Full system access — manages patients, treatments, payments, users, and clinic settings. Primary decision-maker and system owner.                                     |
| **Secretary / Receptionist** | Manages daily operations — registers patients, books appointments, records payments, and imports Excel patient lists. Cannot access admin settings.                   |
| **Patient**                  | Read-only access to personal portal — views their treatment history, plan, upcoming appointments, and payments. Accessed via QR code or secure link. No data editing. |

---

## 5. Functional Requirements

### 5.1 Authentication & Multi-Tenant Access

- Each clinic registers as an independent tenant with isolated data
- Role-based access control (RBAC): Doctor, Secretary, Patient
- Secure login with email and password
- Session management and auto logout
- Patient access via unique QR code or secure link (no password needed)

### 5.2 Patient Management

- Add new patient with: full name, phone, gender, date of birth, medical notes
- View full patient profile with visit history
- Edit patient information
- Search patients by name or phone number
- Archive or deactivate a patient record
- Import patients from Excel file (bulk upload)
- Auto-generate patient unique ID and QR code upon registration

### 5.3 Visit & Treatment Tracking

- Record new visit per patient: date, diagnosis, treatment performed, notes, follow-up date
- View chronological visit history per patient
- Attach treatment notes and doctor observations
- Track multi-session treatment plans

### 5.4 Appointment Management

- Calendar view: daily, weekly schedule
- Create appointment: select patient, date, time, duration, notes
- Edit or cancel existing appointment
- View all appointments by day or by patient
- Visual status indicators: Scheduled, Completed, Cancelled

### 5.5 Payment Management

- Record treatment cost for each visit
- Record partial or full payment
- Track remaining balance per patient
- View payment history per patient
- Total outstanding payments overview in dashboard

### 5.6 Excel Patient Import

- Upload `.xlsx` or `.csv` file with patient data
- System validates columns and data format before import
- Preview import summary before confirming
- Auto-create patient records from imported data
- Provide downloadable template file for correct format

### 5.7 Patient Portal

- Each patient has a unique personal portal page
- Accessible via QR code or secure link (no login required)
- Portal displays: treatment history, treatment plan, next appointment, payments
- Read-only — patients cannot edit any information
- Bilingual support: Arabic and English
- Dark mode support

### 5.8 Dashboard

- Overview of today's appointments
- Total active patients count
- Total outstanding payments
- Recent activity feed
- Quick action buttons: Add Patient, Book Appointment

---

## 6. Non-Functional Requirements

| Category           | Requirement                                                                                       |
| ------------------ | ------------------------------------------------------------------------------------------------- |
| **Performance**    | Page load under 2 seconds. API responses under 500ms for standard operations.                     |
| **Scalability**    | Multi-tenant architecture. Each clinic's data is fully isolated. Support 1,000+ concurrent users. |
| **Security**       | Data encrypted at rest and in transit (HTTPS/TLS). Role-based access enforced server-side.        |
| **Availability**   | 99.5% uptime SLA. Scheduled maintenance windows communicated in advance.                          |
| **Localization**   | Full Arabic (RTL) and English (LTR) support. Language switching without page reload.              |
| **Accessibility**  | WCAG 2.1 AA compliance. Keyboard navigation. Screen reader friendly.                              |
| **Dark Mode**      | System-wide dark mode toggle. Persists across sessions per user preference.                       |
| **Responsiveness** | Fully responsive across desktop, tablet, and mobile screens.                                      |
| **Data Backup**    | Automated daily backups. Point-in-time recovery within 30 days.                                   |
| **Compliance**     | GDPR-aligned data handling. Patient data privacy by design.                                       |

---

## 7. Out of Scope — MVP v1.0

The following features are intentionally excluded from the first release and will be considered for future versions:

- SMS or WhatsApp appointment reminders
- AI-powered treatment suggestions or diagnostics
- Insurance billing and claims management
- X-ray or file attachment uploads
- Inventory and supplies management
- Multi-branch / multi-location clinic management
- Video consultation (telemedicine)
- Advanced reporting and analytics module
- Mobile native app (iOS / Android)
- Third-party integrations (accounting software, EHR systems)

---

## 8. Recommended Tech Stack

| Layer             | Technology                        | Rationale                                                         |
| ----------------- | --------------------------------- | ----------------------------------------------------------------- |
| **Frontend**      | Nuxt.js (Vue 3)                   | SSR + SEO, built-in i18n, RTL/LTR support, great DX               |
| **UI Framework**  | Tailwind CSS + shadcn/vue         | Rapid styling, dark mode tokens, component library                |
| **Backend**       | Node.js + NestJS                  | Scalable REST API, TypeScript, modular architecture               |
| **Database**      | PostgreSQL                        | Relational, reliable, multi-tenant ready with row-level isolation |
| **ORM**           | Prisma                            | Type-safe queries, easy migrations, great DX                      |
| **Auth**          | JWT + RBAC                        | Stateless auth, role-based guards, patient link tokens            |
| **File Handling** | Multer + xlsx library             | Excel import parsing and validation                               |
| **QR Code**       | qrcode library                    | Patient portal QR generation                                      |
| **Hosting**       | Vercel (FE) + Railway/Render (BE) | Easy CI/CD, scalable, affordable                                  |
| **Storage**       | Supabase Storage or AWS S3        | Excel uploads, future file attachments                            |

---

## 9. Project Milestones & Timeline

| Phase   | Milestone                         | Duration | Status      |
| ------- | --------------------------------- | -------- | ----------- |
| Phase 1 | Requirements & PRD Finalization   | 2 Weeks  | Planning    |
| Phase 2 | UI/UX Design (Figma — AR/EN/Dark) | 3 Weeks  | Design      |
| Phase 3 | Backend Architecture & DB Setup   | 2 Weeks  | Dev         |
| Phase 4 | Core Features Development (MVP)   | 6 Weeks  | Dev         |
| Phase 5 | Patient Portal + QR System        | 2 Weeks  | Dev         |
| Phase 6 | Testing & QA                      | 2 Weeks  | QA          |
| Phase 7 | Soft Launch & Feedback            | 2 Weeks  | Launch      |
| Phase 8 | Iteration & Advanced Features     | Ongoing  | Post-Launch |

> **Total estimated MVP delivery: approximately 19 weeks from project kickoff.**

---

## 10. Risks & Assumptions

### 10.1 Risks

| Risk                                       | Impact | Mitigation                                                      |
| ------------------------------------------ | ------ | --------------------------------------------------------------- |
| Clinics resistant to adopting new software | High   | Offer free onboarding and demo sessions                         |
| Excel import format mismatch               | Medium | Provide downloadable template + validation preview              |
| Multi-language layout complexity (RTL/LTR) | Medium | Use Nuxt i18n + Tailwind RTL plugin from day one                |
| Data privacy concerns from clinic owners   | High   | Clear privacy policy, GDPR alignment, data isolation per clinic |
| Scope creep delaying MVP                   | High   | Strict scope control — defer all non-MVP features to backlog    |

### 10.2 Assumptions

- Target users have access to a modern web browser and internet connection
- Clinics will manage their own user accounts and access
- MVP will be tested with at least 3 pilot clinics before public launch
- Arabic content will be provided by the client or reviewed by a native speaker
- Regulatory dental data compliance varies by country — legal review recommended before launch

---

## 11. Business Model

### 11.1 SaaS Subscription

The system operates on a monthly subscription model. Each dental clinic pays a recurring fee to access the platform. Data is fully isolated per clinic (multi-tenant architecture).

### 11.2 Pricing Tiers (Suggested)

| Feature              | Starter   | Pro           | Clinic+         |
| -------------------- | --------- | ------------- | --------------- |
| **Users**            | 1 Doctor  | Up to 3 Users | Unlimited Users |
| **Patients**         | Up to 200 | Up to 1,000   | Unlimited       |
| **Patient Portal**   | ✓         | ✓             | ✓               |
| **Excel Import**     | —         | ✓             | ✓               |
| **Priority Support** | —         | —             | ✓               |
| **Price / Month**    | **$19**   | **$49**       | **$99**         |

---

## 12. Localization & Design Requirements

### 12.1 Bilingual Support (AR + EN)

- Full Arabic (RTL) and English (LTR) support throughout the application
- Language toggle accessible from the navigation bar at all times
- All system text, labels, buttons, and error messages translated
- Arabic font: Tajawal or Cairo (Google Fonts)
- English font: Inter or DM Sans
- Date/number formats adapt to selected language

### 12.2 Dark Mode

- Global dark/light mode toggle available in user settings and navigation
- User preference persisted in local storage and user profile
- Design tokens defined for both themes: background, surface, text, border, accent colors
- All screens — including Patient Portal — fully support dark mode

### 12.3 Logo Requirements

- Primary logo: full color (icon + wordmark) for light backgrounds
- Secondary logo: white/light version for dark backgrounds and dark mode
- Icon-only version for favicon, app icon, and QR code branding
- Style: modern, clean, medical/dental theme — tooth icon or abstract dental motif
- Color palette: primary blue (`#1A6FB5`) with clean white and dental-green accent

---

## 13. Appendix — Document Index

This PRD is part of a complete project documentation package. The following additional documents are produced alongside this PRD:

| #   | Document              | Description                                           |
| --- | --------------------- | ----------------------------------------------------- |
| 1   | `project-story.md`    | Full project narrative and background story           |
| 2   | `PRD.docx` / `PRD.md` | This document — Product Requirements Document         |
| 3   | `logo-prompt.md`      | AI image generation prompts for logo creation         |
| 4   | `figma-prompt.md`     | LLM prompt to generate full Figma design (AR/EN/Dark) |
| 5   | `tech-stack.md`       | Technology stack decisions with rationale             |
| 6   | `llm-code-prompt.md`  | Complete LLM-ready coding prompt package              |

---

_— End of PRD v1.0 —_
