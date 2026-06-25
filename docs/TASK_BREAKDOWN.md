# TASK_BREAKDOWN.md

## Project Name

InternTrack

Version: 1.0

Estimated Duration: 1-2 Days

---

# Development Strategy

Build vertically, not horizontally.

Meaning:

❌ Build all UI first, then logic.

✅ Complete one feature end-to-end before moving to the next.

Each phase should result in a working application.

---

# PHASE 0 — Project Setup

Estimated Time: 30-45 Minutes

## Tasks

### Initialize Project

* Create Next.js project
* Enable TypeScript
* Configure Tailwind
* Install ShadCN

### Install Dependencies

```text
zod
recharts
lucide-react
sonner
```

### Configure Tooling

* ESLint
* Prettier
* Path aliases

### Create Folder Structure

* app
* components
* hooks
* types
* lib
* schemas

---

## Definition of Done

□ Project runs locally

□ TypeScript working

□ Tailwind configured

□ ShadCN configured

□ Folder structure created

---

# PHASE 1 — Domain Modeling

Estimated Time: 30 Minutes

## Tasks

### Create Types

Create:

```text
Application
ApplicationStatus
```

### Create Zod Schema

Validate:

* Company Name
* Role
* Date
* URL
* Notes

### Create Constants

Status list

Storage key

---

## Definition of Done

□ Types created

□ Zod schema created

□ No TypeScript errors

---

# PHASE 2 — Storage Layer

Estimated Time: 45 Minutes

## Tasks

### Create LocalStorage Service

Functions:

```text
loadApplications()
saveApplications()
clearApplications()
```

### Create Hook

```text
useLocalStorage()
```

### Handle Failures

Fallback to empty array

---

## Definition of Done

□ Save works

□ Load works

□ Refresh persists data

□ Error handling works

---

# PHASE 3 — Global State

Estimated Time: 45 Minutes

## Tasks

Create:

```text
ApplicationContext
```

Functions:

```text
addApplication()
updateApplication()
deleteApplication()
```

State:

```text
applications[]
```

Connect state to storage.

---

## Definition of Done

□ CRUD operations work

□ State updates correctly

□ Storage syncs correctly

---

# PHASE 4 — Core UI Foundation

Estimated Time: 1 Hour

## Tasks

### Build Layout

Create:

```text
Navbar
Page Container
Footer
```

### Build Dashboard Header

Title

Subtitle

CTA Button

### Add Branding

InternTrack logo text

Digital Heroes button

---

## Definition of Done

□ Layout complete

□ Responsive

□ Footer complete

□ Digital Heroes button working

---

# PHASE 5 — Application Form

Estimated Time: 1.5 Hours

## Tasks

### Build Add Application Modal

Fields:

* Company
* Role
* Date
* Status
* Link
* Notes

### Validation

Zod integration

Error messages

### Submission

Save application

Close dialog

Refresh UI

---

## Definition of Done

□ Form submits

□ Validation works

□ Data saved

□ UX polished

---

# PHASE 6 — Applications Table

Estimated Time: 1 Hour

## Tasks

### Build Table

Columns:

* Company
* Role
* Date
* Status
* Actions

### Status Badge Component

Applied

Interview

Rejected

Selected

### Empty State

No applications yet

---

## Definition of Done

□ Data displayed

□ Empty state visible

□ Status badges working

---

# PHASE 7 — Edit & Delete

Estimated Time: 1 Hour

## Tasks

### Edit Modal

Pre-fill data

Update application

### Delete Flow

Confirmation dialog

Remove application

---

## Definition of Done

□ Edit works

□ Delete works

□ UI updates correctly

---

# PHASE 8 — Search & Filtering

Estimated Time: 45 Minutes

## Tasks

### Search

Search by:

* Company
* Role

### Status Filter

Options:

```text
All
Applied
Interview
Rejected
Selected
```

---

## Definition of Done

□ Search works

□ Filters work

□ Search + filter combined works

---

# PHASE 9 — Analytics

Estimated Time: 1 Hour

## Tasks

### Statistics Cards

Total

Applied

Interview

Rejected

Selected

### Analytics Functions

Calculate:

* Success Rate
* Rejection Rate

### Charts

Bar chart

Status distribution

---

## Definition of Done

□ Metrics accurate

□ Charts render

□ Empty analytics state works

---

# PHASE 10 — Responsive Design

Estimated Time: 45 Minutes

## Tasks

### Mobile

* Cards stack
* Table converts gracefully

### Tablet

* Proper spacing

### Desktop

* Full dashboard layout

---

## Definition of Done

□ Mobile tested

□ Tablet tested

□ Desktop tested

---

# PHASE 11 — Quality Assurance

Estimated Time: 1 Hour

## Manual Testing Checklist

### Add Application

□ Works

### Edit Application

□ Works

### Delete Application

□ Works

### Search

□ Works

### Filters

□ Works

### Analytics

□ Correct

### Refresh Browser

□ Data persists

### Empty States

□ Display correctly

---

## Code Review Checklist

□ No console errors

□ No TypeScript errors

□ No ESLint warnings

□ No duplicate code

□ Proper naming

□ No dead code

---

# PHASE 12 — Deployment

Estimated Time: 30 Minutes

## Tasks

### GitHub

Create public repository

Push code

### Vercel

Deploy application

Verify build

### Production Testing

Test live deployment

---

## Definition of Done

□ Live URL works

□ GitHub repo public

□ Production tested

---

# PHASE 13 — Assignment Requirements Verification

Before Submission:

### Requirement 1

□ Tool works correctly

### Requirement 2

□ "Built for Digital Heroes" button exists

### Requirement 3

□ Full name visible

### Requirement 4

□ Email visible

### Requirement 5

□ Vercel deployment live

### Requirement 6

□ GitHub repository public

### Requirement 7

□ Portfolio updated

### Requirement 8

□ ₹0 spent

---

# Estimated Total Effort

| Phase            | Time   |
| ---------------- | ------ |
| Setup            | 45 min |
| Domain Modeling  | 30 min |
| Storage Layer    | 45 min |
| State Management | 45 min |
| Core UI          | 60 min |
| Forms            | 90 min |
| Table            | 60 min |
| Edit/Delete      | 60 min |
| Search/Filter    | 45 min |
| Analytics        | 60 min |
| Responsive       | 45 min |
| QA               | 60 min |
| Deployment       | 30 min |

### Total

~10–12 hours

---

# Recommended Build Order

1. Setup
2. Types
3. Zod Schema
4. Storage
5. Context
6. Add Application Form
7. Table
8. Edit/Delete
9. Search
10. Analytics
11. Responsive Design
12. QA
13. Deploy

---

# Release Milestone

## MVP v1.0

Features:

✓ Add Applications

✓ Edit Applications

✓ Delete Applications

✓ Search

✓ Filter

✓ Analytics

✓ Local Persistence

✓ Responsive Design

✓ Vercel Deployment

Status: Ready for Development
