# ServeEase

ServeEase is a responsive, role-based frontend prototype for an on-demand home and personal services platform. It includes realistic Indian Rupee pricing and mock data for customers, service providers, and platform administrators.

<img width="991" height="546" alt="image" src="https://github.com/user-attachments/assets/7cf1cce3-0ed2-47ea-b449-4f58fac8b29e" />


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

## Applications

ServeEase demonstrates the following product workflows:

- **Residential service marketplace:** customers discover, compare, and book local home-service professionals.
- **Provider operations:** professionals manage availability, job requests, active work, and completion.
- **Platform operations:** administrators monitor bookings, revenue, provider verification, and user activity.
- **Role prototyping:** the application previews every experience without authentication or backend setup.
- **Responsive demonstration:** the same product is usable on phones, tablets, and desktops.

## Cross-Role Experience

Use the persistent role switcher in the top bar to move between Customer, Service Provider, and Admin views without a login.

Shared mock state is stored in browser `localStorage`, so customer bookings appear in provider queues and in the admin booking table during the same session. Role selection and state also remain available after a page refresh.

## Tech Stack

- React 18
- Vite 6
- Tailwind CSS 3
- Lucide React icons
- Browser `localStorage`

Additional implementation tools:

- PostCSS and Autoprefixer for CSS processing.
- Unsplash-hosted visual content for realistic service and hero imagery.
- CSS media queries for mobile, tablet, and desktop layouts.
- INR formatting with the Indian `en-IN` locale.

## Documentation

- [Architecture](docs/architecture.md) - application structure, state flow, component responsibilities, and deployment model.
- [Project roadmap](docs/architecture.md#roadmap) - current implementation and planned backend/product phases.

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
docs/
  architecture.md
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
