# Blue Travel Agency India – Booking Dashboard

## Project Overview

Blue Travel Agency India is a responsive booking dashboard developed using React and Vite. It provides an administrative overview of booking records, booking statuses, confirmed sales, and transaction information.

The dashboard uses a static mock API to retrieve 30 constructed booking records. No private backend or database is required.

## Features

- Responsive dashboard for desktop, tablet, and mobile devices.
- Sidebar navigation and admin header.
- Four dynamic KPI summary cards:
  - Confirmed Sales
  - Total Bookings
  - Confirmed Bookings
  - Pending Bookings
- Booking transaction table.
- Booking status filtering:
  - All
  - Confirmed
  - Pending
  - Cancelled
- Date sorting:
  - Newest First
  - Oldest First
- Dynamic confirmed sales calculation.
- API data fetching using the Vite base URL.
- Loading, error, retry, and empty states.
- Responsive mobile navigation.
- Keyboard accessibility improvements.
- Reusable React functional components.
- CSS Modules for component-level styling.

## Technology Stack

- React
- JavaScript
- Vite
- CSS Modules
- HTML5
- Static JSON Mock API

## Project Structure

```text
REACT_STARTER/
├── public/
│   ├── api/
│   │   └── bookings.json
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Header.module.css
│   │   ├── Sidebar.jsx
│   │   ├── Sidebar.module.css
│   │   ├── SummaryCards.jsx
│   │   ├── SummaryCards.module.css
│   │   ├── TransactionTable.jsx
│   │   └── TransactionTable.module.css
│   ├── App.jsx
│   ├── App.module.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Prerequisites

Install the following before running the project:

- Node.js 20 or 22
- npm
- Visual Studio Code (recommended)

## Installation

Open the project directory in the terminal:

```bash
cd REACT_STARTER
npm install
```

## Run Development Server

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Mock API Documentation

**Endpoint:**

```http
GET /api/bookings.json
```

**Expected response:** HTTP 200 with an array of 30 constructed booking records.

Each booking contains:

| Field | Description |
|---|---|
| id | Unique booking identifier |
| date | ISO booking date |
| destination | Travel destination |
| travellers | Number of travellers |
| amount | Total booking value in INR |
| status | Confirmed, Pending, or Cancelled |

The API is implemented using a static JSON file and works with Vite and static HTTPS hosting.

The source booking records are preserved and are not edited by the dashboard.

The mock data does not represent actual transactions or payments.

## KPI Calculations

- Confirmed Sales: Sum of the amount field for Confirmed bookings only.
- Total Bookings: Total number of fetched booking records.
- Confirmed: Number of Confirmed bookings.
- Pending: Number of Pending bookings.

KPI values are calculated from all fetched records and are independent of the selected table filter.

## Error and Empty State Handling

The dashboard provides:

- Loading indicator while booking records are fetched.
- Error message and retry action if the API request fails.
- Empty state when no bookings match the selected filter.

To test API failure, use browser Developer Tools and block the booking API request through Network request blocking.

To test the empty state, apply a filter that returns no matching records.

## Production Build

Generate the production build:

```bash
npm run build
```

The production output is generated in the dist directory.

## Production Preview

```bash
npm run preview
```

## Deployment

The generated dist directory can be deployed to a static HTTPS hosting provider such as Netlify or Vercel.

No private backend credentials or payment secrets are required.

## Testing Checklist

- [ ] Dashboard loads successfully.
- [ ] All 30 booking records are fetched.
- [ ] KPI calculations display correctly.
- [ ] Status filters work correctly.
- [ ] Date sorting works correctly.
- [ ] Loading state is displayed.
- [ ] API error and retry behavior work.
- [ ] Empty state is displayed when no records match.
- [ ] Desktop layout is verified.
- [ ] Tablet layout is verified.
- [ ] Mobile layout is verified.
- [ ] Production build completes successfully.
- [ ] Browser console is checked for unexpected errors.

## Project Deliverable

The project includes the complete React source code, reusable UI components, CSS Modules, static mock API data, and setup documentation.

---

**Project:** Blue Travel Agency India – Responsive Booking Dashboard  
**Category:** Dashboard & Admin Panels  
**Technology:** React, Vite, JavaScript, CSS Modules