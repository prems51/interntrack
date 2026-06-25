# UI_SPEC.md

## Project Name

InternTrack

Version: 1.0

---

# 1. Design Philosophy

InternTrack should feel like a real productivity tool, not a college project.

Design Goals:

* Clean
* Fast
* Functional
* Professional
* Minimal distractions

Every element must serve a purpose.

No decorative UI.

No unnecessary animations.

---

# 2. Visual Direction

Inspired By:

* Vercel
* Linear
* Stripe Dashboard
* Notion

Characteristics:

* Plenty of whitespace
* Sharp typography
* Clear hierarchy
* Simple cards
* Neutral colors

---

# 3. Color System

## Background

```css
#FFFFFF
```

---

## Primary Text

```css
#0F172A
```

---

## Secondary Text

```css
#64748B
```

---

## Border

```css
#E2E8F0
```

---

## Accent Color

```css
#2563EB
```

Used for:

* Primary buttons
* Active filters
* Links
* Focus states

---

# 4. Typography

## Font

```text
Inter
```

Fallback:

```text
sans-serif
```

---

## Heading Sizes

### H1

```text
36px
Bold
```

### H2

```text
24px
SemiBold
```

### H3

```text
18px
SemiBold
```

### Body

```text
14px
Regular
```

---

# 5. Layout Structure

```text
┌─────────────────────────────┐
│ Navbar                      │
├─────────────────────────────┤
│ Page Header                 │
├─────────────────────────────┤
│ Stats Cards                 │
├─────────────────────────────┤
│ Analytics                   │
├─────────────────────────────┤
│ Search + Filters            │
├─────────────────────────────┤
│ Applications Table          │
└─────────────────────────────┘
```

---

# 6. Navbar

Height:

```text
72px
```

---

## Left Side

Logo:

```text
InternTrack
```

Small tagline:

```text
Track every application.
```

---

## Right Side

Button:

```text
+ Add Application
```

Primary CTA.

Always visible.

---

# 7. Dashboard Header

## Title

```text
Internship Dashboard
```

---

## Subtitle

```text
Manage and track your internship applications.
```

---

# 8. Stats Section

Display 5 cards.

---

## Card 1

Title:

```text
Total Applications
```

Value:

```text
54
```

---

## Card 2

Title:

```text
Applied
```

---

## Card 3

Title:

```text
Interview
```

---

## Card 4

Title:

```text
Rejected
```

---

## Card 5

Title:

```text
Selected
```

---

## Card Behavior

Hover:

* Slight border emphasis

No floating effects.

No large shadows.

---

# 9. Analytics Section

## Component

Bar Chart

Display:

* Applied
* Interview
* Rejected
* Selected

---

## Empty State

If no data:

```text
Add applications to view analytics.
```

---

# 10. Search Section

Layout:

```text
┌─────────────────┬─────────────┐
│ Search Input    │ Filter      │
└─────────────────┴─────────────┘
```

---

## Search Placeholder

```text
Search company or role...
```

---

# 11. Status Filter

Options:

```text
All
Applied
Interview
Rejected
Selected
```

---

## Active State

Blue background.

White text.

---

# 12. Applications Table

Columns:

```text
Company
Role
Applied On
Status
Actions
```

---

## Row Example

```text
Google
Software Engineer Intern
22 Jun 2026
Interview
Edit Delete
```

---

# 13. Status Badge Design

## Applied

```text
Blue Badge
```

---

## Interview

```text
Amber Badge
```

---

## Rejected

```text
Red Badge
```

---

## Selected

```text
Green Badge
```

---

# 14. Add Application Modal

Trigger:

```text
+ Add Application
```

---

## Modal Title

```text
Add Application
```

---

## Fields

### Company Name

Input

Required

---

### Role

Input

Required

---

### Application Date

Date Picker

Required

---

### Status

Select

Options:

```text
Applied
Interview
Rejected
Selected
```

---

### Application Link

URL Input

Optional

---

### Notes

Textarea

Optional

---

## Footer Buttons

Left:

```text
Cancel
```

Right:

```text
Save Application
```

---

# 15. Edit Application Modal

Same layout as Add Modal.

Title:

```text
Edit Application
```

Button:

```text
Update Application
```

---

# 16. Delete Confirmation Dialog

Title:

```text
Delete Application
```

---

## Description

```text
This action cannot be undone.
```

---

## Buttons

```text
Cancel
Delete
```

Delete button styled as destructive.

---

# 17. Empty States

## No Applications

Illustration Optional.

Message:

```text
No applications yet.
Start tracking your internship journey.
```

Button:

```text
Add Application
```

---

## No Search Results

Message:

```text
No matching applications found.
```

---

# 18. Validation Messages

Company:

```text
Company name is required.
```

---

Role:

```text
Role is required.
```

---

Date:

```text
Application date is required.
```

---

URL:

```text
Please enter a valid URL.
```

---

# 19. Loading States

Future-proof design.

Button example:

```text
Saving...
```

Disabled while processing.

---

# 20. Mobile Experience

Layout Changes:

### Stats Cards

Stack vertically.

---

### Table

Convert to card layout.

Each application becomes:

```text
Company
Role
Status
Date

Edit Delete
```

---

### Filters

Full width.

---

### Search

Full width.

---

# 21. Footer

Text:

```text
Built by PremRaj Singh
```

Email:

```text
your-email@example.com
```

---

Mandatory Button:

```text
Built for Digital Heroes
```

Link:

```text
https://digitalheroesco.com
```

Open in new tab.

Required by assignment.

---

# 22. Micro Interactions

Allowed:

* Button hover
* Input focus ring
* Dialog open animation
* Badge transition

Avoid:

* Parallax
* Heavy motion
* Complex page transitions

---

# 23. Accessibility Requirements

All forms require:

* Labels
* Keyboard support
* Focus indicators

Dialogs:

* ESC to close
* Focus trap

Buttons:

* Accessible names

Color contrast must pass WCAG AA.

---

# 24. Definition of UI Completion

□ Responsive on mobile

□ Responsive on tablet

□ Responsive on desktop

□ All empty states implemented

□ All validation states implemented

□ Analytics visible

□ Status badges implemented

□ Dialogs implemented

□ Footer requirements implemented

□ Professional appearance achieved

---

# Final Design Principle

A user should be able to:

1. Open the application
2. Add an internship
3. Update its status
4. Understand their progress

...within 60 seconds, without reading any documentation.
