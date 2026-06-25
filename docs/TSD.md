# Technical Specification Document (TSD)

## Project Name

InternTrack

## Version

v1.0

## Author

PremRaj Singh

## Project Type

Web Application

---

# 1. Problem Statement

Students often apply to multiple internships across platforms such as Internshala, Wellfound, LinkedIn, and company career portals.

As the number of applications grows, it becomes difficult to track:

* Which companies have been applied to
* Current application status
* Interview schedules
* Follow-up actions
* Success and rejection rates

Most students manage this information using spreadsheets or notes, which quickly become difficult to maintain.

InternTrack provides a simple and organized dashboard to manage internship applications in one place.

---

# 2. Goals

### Primary Goals

* Track internship applications
* Update application status easily
* View application analytics
* Maintain application history

### Success Criteria

* User can add an application in under 30 seconds
* User can update status in one click
* Dashboard accurately reflects all application data
* Application data persists between sessions

---

# 3. Target Users

### Primary Users

* College students
* Fresh graduates
* Internship seekers

### User Persona

A student applying to 20–100 internships and wanting a simple way to monitor progress.

---

# 4. MVP Scope

## Included Features

### Dashboard

Display:

* Total Applications
* Applied
* Interview
* Rejected
* Selected

### Application Management

Create application

Edit application

Delete application

View application details

### Status Tracking

Available statuses:

* Applied
* Interview
* Rejected
* Selected

### Search & Filtering

Filter applications by:

* Status

Search by:

* Company Name
* Role

### Analytics

Display:

* Total Applications
* Success Rate
* Rejection Rate
* Status Distribution

### Local Persistence

Store application data using browser LocalStorage.

---

# 5. Out of Scope (v1)

The following features will NOT be included:

* Authentication
* Multi-user support
* Email reminders
* Calendar integration
* Resume parsing
* AI recommendations
* Backend database
* Notifications

---

# 6. Technology Stack

## Frontend

* Next.js 15
* TypeScript
* Tailwind CSS
* ShadCN UI

## Charts

* Recharts

## State Management

* React Hooks
* Context API (if required)

## Storage

* Browser LocalStorage

## Deployment

* Vercel

## Version Control

* GitHub

---

# 7. Data Model

## Application

```ts
type ApplicationStatus =
  | "Applied"
  | "Interview"
  | "Rejected"
  | "Selected";

interface Application {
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

# 8. Component Tree

```text
App

├── Navbar
│
├── Dashboard
│   ├── StatsCards
│   ├── AnalyticsChart
│
├── ApplicationTable
│   ├── SearchBar
│   ├── StatusFilter
│   ├── ApplicationRow
│
├── AddApplicationDialog
│
├── EditApplicationDialog
│
└── DeleteConfirmationDialog
```

---

# 9. Application Flow

### Add Application

User opens Add Application dialog

→ Fill form

→ Validate inputs

→ Save to LocalStorage

→ Dashboard updates

### Update Status

User selects application

→ Change status

→ Save changes

→ Analytics update automatically

### Delete Application

User clicks Delete

→ Confirmation dialog

→ Remove record

→ Update dashboard

---

# 10. Validation Rules

## Company Name

Required

Minimum 2 characters

Maximum 100 characters

## Role

Required

Minimum 2 characters

Maximum 100 characters

## Application Date

Required

Cannot be future date

## Application Link

Optional

Must be valid URL

## Notes

Optional

Maximum 1000 characters

---

# 11. Edge Cases

### Empty State

No applications available

Display:

"No applications added yet."

### Invalid URL

Prevent submission

Display validation error

### Large Number of Applications

Table remains scrollable

### Duplicate Applications

Allow duplicates

Different applications may exist for different roles

### Missing LocalStorage Data

Initialize with empty state

---

# 12. Non-Functional Requirements

### Performance

Initial page load under 2 seconds

### Responsiveness

Mobile

Tablet

Desktop

### Accessibility

Keyboard navigation

Accessible form labels

Semantic HTML

### Reliability

No application data loss during normal usage

---

# 13. UI Guidelines

Design Principles:

* Clean
* Minimal
* Professional
* Fast
* Functional

Color Palette:

* White background
* Neutral grays
* Black text
* Blue accent

Avoid:

* Excessive animations
* Decorative elements
* Visual clutter

---

# 14. Security Considerations

### Input Validation

Validate all user input before storage.

### XSS Prevention

Render user content as plain text.

### URL Validation

Validate links before saving.

### No Secrets in Source Code

Environment variables only.

---

# 15. Deployment Checklist

* Project builds successfully
* No TypeScript errors
* No ESLint warnings
* Responsive on mobile
* Data persistence tested
* GitHub repository public
* Deployed on Vercel
* "Built for Digital Heroes" button added
* Full name displayed
* Contact email displayed

---

# 16. Risks

| Risk                    | Impact | Mitigation              |
| ----------------------- | ------ | ----------------------- |
| LocalStorage corruption | Medium | Fallback to empty state |
| Invalid user input      | Medium | Form validation         |
| Mobile layout issues    | Medium | Responsive testing      |
| Browser storage limits  | Low    | Small data size         |

---

# 17. Future Enhancements

* Authentication
* Cloud sync
* Resume tracking
* Interview scheduling
* Email reminders
* CSV export
* AI application insights
* Multi-device support

---

# Approval Status

Status: Ready for Development

Version: 1.0
