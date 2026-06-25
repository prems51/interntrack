# ARCHITECTURE.md

## Project Name

InternTrack

Version: 1.0

---

# 1. Architecture Overview

InternTrack follows a simple frontend-only architecture.

```text
Browser
   │
   ▼
Next.js Application
   │
   ├── UI Layer
   ├── State Layer
   ├── Storage Layer
   │
   ▼
LocalStorage
```

No backend server is required for MVP.

No external APIs are required.

No database is required.

All application data is stored locally in the browser.

---

# 2. Design Philosophy

The architecture follows these principles:

### Simplicity First

Use the simplest solution that solves the problem.

### Local First

Data remains on the user's device.

### Type Safety

No use of `any`.

Strict TypeScript enabled.

### Reusability

Shared UI components should be reused across the application.

### Single Source of Truth

Application state should exist in one place.

---

# 3. Route Structure

```text
/
├── Dashboard
```

MVP uses a single-page dashboard.

Future routes:

```text
/
/applications
/analytics
/settings
```

---

# 4. Folder Structure

```text
src/

├── app/
│   ├── layout.tsx
│   ├── page.tsx
│
├── components/
│   │
│   ├── dashboard/
│   │   ├── stats-card.tsx
│   │   ├── dashboard-header.tsx
│   │   └── analytics-chart.tsx
│   │
│   ├── applications/
│   │   ├── applications-table.tsx
│   │   ├── application-row.tsx
│   │   ├── status-badge.tsx
│   │   └── empty-state.tsx
│   │
│   ├── forms/
│   │   ├── application-form.tsx
│   │   └── application-dialog.tsx
│   │
│   ├── filters/
│   │   ├── search-bar.tsx
│   │   └── status-filter.tsx
│   │
│   └── common/
│       ├── navbar.tsx
│       ├── page-container.tsx
│       └── section-heading.tsx
│
├── hooks/
│   ├── use-applications.ts
│   └── use-local-storage.ts
│
├── lib/
│   ├── storage.ts
│   ├── validators.ts
│   ├── analytics.ts
│   └── constants.ts
│
├── types/
│   └── application.ts
│
├── schemas/
│   └── application-schema.ts
│
└── context/
    └── application-context.tsx
```

---

# 5. Data Flow

### Add Application

```text
User Input
    │
    ▼
Application Form
    │
    ▼
Validation
    │
    ▼
Context State
    │
    ▼
LocalStorage
    │
    ▼
UI Re-render
```

---

### Edit Application

```text
Edit Dialog
    │
    ▼
Validation
    │
    ▼
Update State
    │
    ▼
Update LocalStorage
```

---

### Delete Application

```text
Delete Button
    │
    ▼
Confirmation Dialog
    │
    ▼
Remove State
    │
    ▼
Remove Storage
```

---

# 6. State Management Strategy

## Global State

Application data should be managed centrally.

```ts
Applications[]
```

Stored inside:

```text
ApplicationContext
```

Responsibilities:

* Add application
* Update application
* Delete application
* Filter applications
* Calculate analytics

---

# 7. LocalStorage Strategy

Storage Key:

```text
interntrack-applications
```

Example:

```json
[
  {
    "id": "1",
    "companyName": "Google",
    "role": "Software Engineer Intern",
    "status": "Applied"
  }
]
```

---

# 8. Type Definitions

## Application Status

```ts
export type ApplicationStatus =
  | "Applied"
  | "Interview"
  | "Rejected"
  | "Selected";
```

---

## Application Interface

```ts
export interface Application {
  id: string;
  companyName: string;
  role: string;
  applicationDate: string;
  status: ApplicationStatus;
  applicationLink?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}
```

---

# 9. Validation Layer

Validation should be handled using Zod.

## Why

* Runtime safety
* Type inference
* Better error messages

Example:

```ts
Company Name
Required
Min Length = 2

Role
Required
Min Length = 2

URL
Optional
Must be valid
```

---

# 10. Analytics Engine

Analytics are derived from application data.

No analytics should be stored separately.

Always calculate from source data.

---

## Metrics

### Total Applications

```ts
applications.length
```

### Applied Count

```ts
status === "Applied"
```

### Interview Count

```ts
status === "Interview"
```

### Rejected Count

```ts
status === "Rejected"
```

### Selected Count

```ts
status === "Selected"
```

### Success Rate

```ts
selected / total * 100
```

### Rejection Rate

```ts
rejected / total * 100
```

---

# 11. Reusable Component Inventory

## Stats Card

Used for:

* Total Applications
* Applied
* Interview
* Rejected
* Selected

---

## Status Badge

Variants:

```text
Applied
Interview
Rejected
Selected
```

---

## Modal Dialog

Used for:

* Add Application
* Edit Application
* Delete Confirmation

---

## Table Component

Used for displaying applications.

Supports:

* Search
* Filter
* Sort

---

# 12. Error Handling Strategy

## Validation Errors

Display beneath fields.

Example:

```text
Please enter a valid URL.
```

---

## Storage Errors

Fallback:

```text
Unable to load saved applications.
```

Initialize empty state.

---

# 13. Responsive Strategy

### Mobile

Single-column layout.

Cards stack vertically.

---

### Tablet

Two-column layout.

---

### Desktop

Full dashboard layout.

Analytics visible beside table.

---

# 14. Accessibility Requirements

All forms must have:

* Labels
* Focus states
* Keyboard navigation

Dialogs must:

* Trap focus
* Close via ESC

Buttons must:

* Have accessible names

---

# 15. Performance Strategy

Avoid unnecessary re-renders.

Use:

```text
useMemo
useCallback
```

For:

* Analytics calculations
* Filtering
* Searching

---

# 16. Deployment Architecture

```text
GitHub
   │
   ▼
Vercel
   │
   ▼
Production
```

Deployment Branch:

```text
main
```

---

# 17. Definition of Done

Feature is considered complete when:

□ TypeScript passes

□ ESLint passes

□ Mobile responsive

□ Validation implemented

□ LocalStorage persists

□ No console errors

□ Accessible

□ Tested manually

□ Deployed successfully

□ GitHub updated

□ Portfolio updated

---

# 18. Future Architecture

When scaling beyond MVP:

```text
Next.js
   │
   ▼
API Routes
   │
   ▼
PostgreSQL
   │
   ▼
Prisma ORM
```

Additional services:

* Authentication
* Email notifications
* Cloud sync
* Resume tracking
* AI insights
* Interview scheduling
