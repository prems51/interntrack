# InternTrack 🎯

**InternTrack** is a modern, lightweight, and highly responsive single-page web dashboard designed to centralize and simplify the internship application tracking journey. Built with Next.js, TypeScript, Tailwind CSS, and Recharts, it offers a visual workspace to monitor application progress, calculate key performance metrics, and view status distributions.

---

## 🚀 Key Features

*   **Centralized Stats Hub**: Instant totals for applications, pending responses, active interviews, rejections, and success offers.
*   **Application Status Distribution**: An interactive, responsive bar chart using Recharts that visualizes application volumes.
*   **Full CRUD Management**: Seamlessly add new applications, edit details (company, role, status, tracking links), filter by status, and delete old items.
*   **Intelligent Dynamic Analytics**: Live calculation of success rates (selected offers relative to overall applications) and rejection percentages with filled status indicator bars.
*   **Search & Multi-Status Filtering**: Query by company or role and filter data tables instantly.
*   **Client-Side Hydration & Persistence**: Automatically saves your applications to browser storage, persisting details securely across page reloads.
*   **Responsive Multi-Viewport Designs**: Features a desktop spreadsheet table layout and a mobile stack card interface for on-the-go tracking.
*   **Premium Visual Polish**: Implemented with shadows, scale animations, contrasting grid alignments, and custom toast notifications.

---

## 🛠️ Tech Stack

*   **Framework**: Next.js 16 (App Router)
*   **Language**: TypeScript
*   **Styling**: Tailwind CSS v4 & Lucide Icons
*   **Charts**: Recharts v3 (Custom SVG Rendering)
*   **State & Storage**: React Context + Browser LocalStorage Hydration
*   **Notifications**: Sonner

---

## 📂 Project Structure

```
intern-track/
├── public/                 # Static assets
└── src/
    ├── app/                # Main application layout and routes
    ├── components/         # Reusable React components
    │   ├── common/         # Layout components (Navbar, Footer, Container)
    │   ├── dashboard/      # Cards, charts, and metrics elements
    │   ├── applications/   # Table, mobile card, and badge elements
    │   └── forms/          # Form, dialog, and delete verification components
    ├── context/            # Global application state context
    ├── lib/                # Static constants and configurations
    ├── schemas/            # Zod validation schemas
    └── types/              # Type definition declarations
```

---

## ⚙️ Local Setup Guide

Follow these steps to set up and run InternTrack locally:

### 1. Prerequisites
Ensure you have Node.js (v18.x or higher) and npm (or yarn/pnpm) installed.

### 2. Clone & Install Dependencies
1. Navigate to the project root directory:
   ```bash
   cd intern-track
   ```
2. Install the package dependencies:
   ```bash
   npm install
   ```

### 3. Run Development Server
Start the Next.js development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 4. Build for Production
To generate a production-ready build:
```bash
npm run build
```
The optimized bundle will be compiled into the `.next` directory, ready to be hosted.

---

## 🔮 Future Scope

*   **Database Syncing**: Implement a server backend (Node/Express, MongoDB) for secure cloud database backups and user authentication (login/register).
*   **AI Resume Parser**: Automatically fill application details by parsing uploaded job descriptions and resumes.
*   **Interview Reminders**: Integrate calendar APIs (Google/Outlook Calendar) or email notifications to remind users of upcoming interview dates.
*   **Browser Extension Integration**: A browser clipper tool to save job listings directly from LinkedIn, Indeed, or Glassdoor with a single click.
