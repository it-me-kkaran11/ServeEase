# ServeEase Architecture

## 1. Overview

ServeEase is a responsive role-based frontend prototype for an on-demand local home and personal services platform. The product allows visitors to simulate the complete experience of a customer, service provider, or platform administrator without authentication or a backend.

The current release is a self-contained React single-page application. It uses:

- React state and derived state for role-specific views.
- A shared booking collection for cross-role synchronization.
- Browser `localStorage` for persistence across refreshes.
- Mock domain data for services, bookings, providers, and users.
- Lucide icons and Tailwind-style utility setup with custom responsive CSS.

## 2. Goals

- Provide a realistic, immediately previewable service marketplace.
- Demonstrate customer booking, provider operations, and administrative oversight.
- Keep all role interactions synchronized through a single in-browser state model.
- Deliver a trustworthy, modern interface across mobile, tablet, and desktop screens.
- Separate customer, provider, and admin UI responsibilities into modular components.
- Keep the prototype easy to run and evaluate with no external services.

## 3. System Context

```text
Browser
  |
  |-- Role switcher
  |-- React application
  |     |-- Customer dashboard
  |     |-- Provider dashboard
  |     `-- Admin dashboard
  |
  `-- localStorage
        |-- selected role
        |-- bookings
        |-- providers
        `-- users
```

The browser is the complete runtime in the current implementation. There is no API gateway, database, authentication provider, payment processor, notification service, or real-time messaging layer yet.

## 4. Application Structure

```text
src/
  App.jsx
  main.jsx
  index.css
  data/
    mockData.js
  components/
    shared.jsx
    customer/
      CustomerDashboard.jsx
    provider/
      ProviderDashboard.jsx
    admin/
      AdminDashboard.jsx
docs/
  architecture.md
```

### Entry and Composition

`src/main.jsx` mounts the React application. `src/App.jsx` owns the top-level role state and shared application state.

The role switcher renders:

- `CustomerDashboard` for customers.
- `ProviderDashboard` for service providers.
- `AdminDashboard` for administrators.

### Shared Components

`src/components/shared.jsx` provides reusable presentation logic:

- `IconForService` for service-specific Lucide icons.
- `StatusBadge` for booking and moderation states.
- `MetricCard` for dashboard KPIs.
- `SectionHeading` for consistent section titles and actions.

### Feature Components

**Customer dashboard**

- Location selection.
- Service search and category filtering.
- Responsive service listings.
- Booking drawer/modal.
- Booking filters and cancellation/rating actions.

**Provider dashboard**

- Online/offline availability.
- Earnings and work KPIs.
- Incoming request queue.
- Active, upcoming, and completed job lists.
- Confirmed-to-in-progress-to-completed status transitions.

**Admin dashboard**

- Platform analytics.
- Category booking breakdown.
- Provider verification queue.
- Searchable and filterable booking management.
- Searchable user management and moderation controls.

## 5. Data Model

### Booking

The booking model contains:

- `id`
- `service`
- `customer`
- `phone`
- `provider`
- `date`
- `slot`
- `address`
- `amount`
- `status`
- `created`

Status values used by the prototype include:

- `Pending`
- `Confirmed`
- `In Progress`
- `Completed`
- `Declined`

### Service

The service model contains:

- `id`
- `name`
- `detail`
- `price`
- `rating`
- `reviews`
- `duration`
- `icon`
- `tint`
- `image`

### Provider

The provider application model contains:

- `id`
- `name`
- `skill`
- `location`
- `documents`
- `initials`
- `color`
- Optional approval status: `Approved` or `Rejected`.

### User

The user model contains:

- `id`
- `name`
- `email`
- `role`
- `city`
- `joined`
- `active`

## 6. State and Data Flow

The application state is owned at the top level to ensure cross-role synchronization.

```text
Customer creates or cancels a booking
  |
  v
App updates bookings state
  |
  +--> Provider dashboard receives updated requests/jobs
  |
  `--> Admin dashboard receives updated booking table
```

Top-level state includes:

- Selected role.
- Shared bookings.
- Provider verification records.
- Platform users.

Mutating functions in `App.jsx` update this shared state:

- `createBooking`
- `changeBookingStatus`
- `cancelBooking`
- Provider approval/rejection updates.
- User suspension/restoration updates.

The `useEffect` hooks persist role, bookings, providers, and users under ServeEase-prefixed local storage keys.

## 7. User and Role Design

### Customer

Customers search and compare services, enter booking details, review their booking list, cancel eligible bookings, and rate completed work.

### Service Provider

Providers control availability and manage incoming work. The provider queue and active job list are derived from shared booking state.

### Administrator

Administrators review platform health and moderate provider/user records. Booking moderation is reflected in shared booking state and can therefore affect other role views.

## 8. Responsive Design

The interface uses custom CSS breakpoints for:

- Desktop: wide dashboards and multi-column grids.
- Tablet: reduced columns and responsive dashboard layouts.
- Mobile: stacked sections, compact controls, compact cards, and horizontally scrollable data tables.

Core layout characteristics include:

- Persistent role switcher in a top bar.
- Mobile-safe navigation controls.
- Flexible metric grids.
- Responsive service cards.
- Modal-height constraints with internal scrolling.
- Accessible table overflow rather than page-level horizontal overflow.

## 9. Technologies

| Technology | Purpose |
| --- | --- |
| React 18 | Component-based UI and state management |
| Vite 6 | Development server and production bundler |
| Tailwind CSS 3 | Utility-first CSS foundation and build integration |
| PostCSS | CSS transformation pipeline |
| Autoprefixer | Browser compatibility for generated CSS |
| Lucide React | Consistent interface icons |
| Browser localStorage | Persistence for the mock frontend |
| Unsplash CDN | Realistic visual placeholders |

## 10. Security and Privacy Considerations

The current implementation is not production-ready for sensitive customer or provider information.

Known prototype limitations:

- No authentication or authorization.
- No server-side role enforcement.
- No encrypted or validated backend data.
- Mock personal and phone details are stored only in the browser.
- No payment processing or payment security.
- No document storage or document validation.
- No data retention policy or privacy controls.
- No API-level moderation, audit logging, or abuse prevention.

A production version must enforce authorization on the server and must never treat the role switcher or local storage state as security controls.

## 11. Scalability Considerations

This prototype may evolve into a layered application:

```text
React Web Application
  |
  v
API Gateway / BFF
  |
  +--> Identity and authorization
  +--> Customer and booking service
  +--> Provider service
  +--> Admin and moderation service
  +--> Payments
  +--> Notifications
  `--> Search and geolocation
```

Recommended future boundaries include independent services or modules for identity, bookings, providers, payments, geolocation, search, notifications, reviews, and moderation.

## 12. Roadmap

### Completed in this prototype

- Customer service discovery and category search.
- Customer location selection.
- INR-based mock service cards.
- Customer booking modal.
- Upcoming, active, past, and all booking views.
- Booking cancellation and rating controls.
- Provider availability toggle.
- Provider KPI cards.
- Provider request acceptance and decline.
- Job started/completed transitions.
- Admin metrics and category breakdown.
- Provider verification queue.
- Searchable/filterable booking management.
- User search and moderation controls.
- Persistent role and cross-role mock state.
- Mobile, tablet, and desktop layouts.

### Phase 1: Backend foundation

- Add real authentication and role-based authorization.
- Introduce REST or GraphQL APIs.
- Add PostgreSQL or an equivalent relational database.
- Replace mock state with server-persisted resources.
- Add validation, API error handling, and audit logs.

### Phase 2: Marketplace functionality

- Real provider onboarding and document verification.
- Provider geolocation and service-radius matching.
- Service-area, availability, and calendar management.
- Real booking pricing, taxes, and cancellation rules.
- Real-time booking and provider status updates.
- Provider and customer reviews.
- Dispute handling and support workflows.

### Phase 3: Payments and communications

- Secure payment gateway integration.
- Wallet and provider payout processing.
- Refund and cancellation lifecycle.
- SMS, email, push, and in-app notifications.
- Address autocomplete and map integration.
- Background-checked provider onboarding verification.

### Phase 4: Operational scale

- Search and analytics services.
- Admin role hierarchy and moderation workflows.
- Observability, metrics, tracing, and alerting.
- Queue workers for notifications and verification jobs.
- Automated testing, CI/CD, staging, and production environments.
- Privacy controls, consent, retention, and compliance tooling.

### Phase 5: Growth

- Multi-city rollout.
- Dynamic pricing and promotions.
- Customer subscriptions or memberships.
- Provider scheduling optimization.
- Recommendation and ranking engines.
- Native mobile applications.

## 13. Testing Strategy

Recommended tests by layer:

- Unit tests for state transitions and data formatting.
- Component tests for role-specific interactions.
- Integration tests for cross-role booking updates.
- Browser tests for role switching and modal workflows.
- Responsive visual tests at mobile, tablet, and desktop sizes.
- Accessibility tests for keyboard operation and screen readers.
- API contract tests before backend integration.

## 14. Deployment Model

The current build can be deployed to a static frontend host after running `npm run build`. The generated `dist` directory contains the deployable assets.

For the eventual production application:

- Serve the frontend through a CDN.
- Deploy APIs and workers in separate runtime environments.
- Use managed relational storage and object storage.
- Keep secrets outside the repository.
- Use environment-specific configuration.
- Add production monitoring and centralized logs.
