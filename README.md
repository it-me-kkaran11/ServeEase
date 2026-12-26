# ServeEase

ServeEase is a responsive, role-based frontend prototype for an on-demand home and personal services platform. It includes realistic Indian Rupee pricing and mock data for customers, service providers, and platform administrators.

## Features

### Customer

- Browse and search services by category.
- Select Chennai or Coimbatore as the service location.
- View service ratings, estimated duration, and starting prices.
- Book a service with a date, time slot, and address.
- Filter bookings as upcoming, active, past, or all.
- Cancel pending or confirmed bookings and rate completed services.

### Service Provider

- Toggle availability between online and offline.
- View today's earnings, completed jobs, rating, and upcoming work.
- Accept or decline incoming job requests.
- Move accepted jobs from confirmed to in progress and completed.

### Admin

- Review platform revenue, customer, provider, and approval metrics.
- Explore booking activity by service category.
- Search and filter platform bookings.
- Approve or reject provider applications.
- Search platform users and suspend or restore accounts.

## Cross-Role Experience

Use the persistent role switcher in the top bar to move between Customer, Service Provider, and Admin views without a login.

Shared mock state is stored in browser `localStorage`, so customer bookings appear in provider queues and in the admin booking table during the same session. Role selection and state also remain available after a page refresh.

## Tech Stack

- React 18
- Vite 6
- Tailwind CSS 3
- Lucide React icons
- Browser `localStorage`

## Project Structure

```text
src/
  components/
    customer/
      CustomerDashboard.jsx
    provider/
      ProviderDashboard.jsx
    admin/
      AdminDashboard.jsx
    shared.jsx
  data/
    mockData.js
  App.jsx
  index.css
  main.jsx
```

## Getting Started

### Requirements

- Node.js 18 or newer
- npm

### Installation

```powershell
npm install
```

### Development

```powershell
npm run dev
```

Open the local address printed by Vite, usually `http://localhost:5173`.

### Production Build

```powershell
npm run build
```

To preview the built application:

```powershell
npm run preview
```

## Responsive Support

The interface includes dedicated desktop, tablet, and mobile layouts. Tables use horizontal scrolling on small screens, dashboard grids collapse into smaller columns, and booking and service controls remain accessible on narrow devices.