# Bliss Haus — Event Planning Platform

A modern full-stack event planning web application built with **Next.js (App Router)**, **Tailwind CSS v4**, **HeroUI**, **Better Auth**, and **MongoDB**. Bliss Haus supports **two roles (`customer` and `admin`)**, consultation booking across three specialized planning teams with single-slot conflict locking (booking only, no payment), and admin approval & customer tracking.

---

## Features

- **Landing Experience (`/`)**: Editorial hero banner, achievements counters, completed events carousel, featured services, value propositions, dual-row client testimonials marquee with a live feedback submission form, planning workflow steps, interactive FAQ accordion, and CTA banner.
- **About Us (`/about`)**: Brand story, mission, and vision sections.
- **Services Directory & Details (`/services`, `/services/[servicesId]`)**: Browse active event planning services and inspect service details, included features, and planning stages.
- **Event Portfolio Details (`/events/[id]`)**: Showcase pages with event overview, highlights, photo gallery, and behind-the-scenes planning process.
- **Consultation Booking (`/contact-us`)**:
  - **Booking Only (No Payment)**: Customers sign in and submit free consultation appointment requests.
  - **3 Consultation Teams**: Customers choose between **Team Wedding Plan**, **Team Corporate Plan**, and **Team Special Plan**.
  - **Single-Booking Slot Locking**: Only one active appointment (`pending` or `accepted`) is allowed per team, date, and time slot—enforced both in the live UI availability check and atomically via a MongoDB partial unique index. If a slot is taken, another customer must choose a different time.
- **Customer Bookings (`/your-booking`)**: Protected route for customers to track consultation approval status (`Pending`, `Accepted`, `Rejected`), cancel pending requests, and manage event planning requests.
- **Admin Dashboard (`/dashboard/meetings`)**: Admin-only dashboard (`role: "admin"`) to:
  - View all consultation requests with full customer details and filter by status or team.
  - **Accept** or **Reject** consultation appointments (with optional admin notes).
  - View **all registered customers**, distinguishing customers who have booked from customers who signed up without booking yet.
- **Authentication & Profile (`/sign-in`, `/sign-up`, `/profile`)**: Powered by **Better Auth** with Email/Password, Google OAuth, and GitHub OAuth backed by MongoDB, role-aware route protection via `src/proxy.js`, and profile updates via `/api/profile`.

---

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack, React Compiler)
- **UI**: [React 19](https://react.dev/), [Tailwind CSS v4](https://tailwindcss.com/), [HeroUI](https://www.heroui.com/)
- **Icons & Effects**: `lucide-react`, `@gravity-ui/icons`, `react-fast-marquee`
- **Authentication**: [Better Auth](https://www.better-auth.com/) with `@better-auth/mongo-adapter` and `customSession`
- **Database**: MongoDB (`mongodb`)
- **Fonts**: `Playfair Display` & `DM Sans` (`next/font/google`)

---

## Project Structure

```text
src/
├── app/
│   ├── about/page.jsx                        # About Us page
│   ├── api/
│   │   ├── admin/customers/route.js          # Admin-only registered customer + booking summary API
│   │   ├── auth/[...all]/route.js            # Better Auth route handler
│   │   ├── consultations/
│   │   │   ├── availability/route.js         # Live booked slot checker by team & date
│   │   │   ├── [id]/route.js                 # Admin accept/reject & customer cancel API
│   │   │   └── route.js                      # Consultation booking creation & role-scoped listing
│   │   └── profile/route.js                  # Authenticated profile update API
│   ├── contact-us/page.jsx                   # Contact & 3-team consultation booking page
│   ├── dashboard/meetings/page.jsx           # Admin dashboard (bookings + all customers)
│   ├── events/[id]/page.jsx                  # Event details page
│   ├── plan-your-event/page.jsx              # Event planning request page
│   ├── profile/page.jsx                      # Authenticated user profile page
│   ├── services/
│   │   ├── page.jsx                          # Services listing page
│   │   └── [servicesId]/page.jsx             # Service details page
│   ├── sign-in/page.jsx                      # Sign in page
│   ├── sign-up/page.jsx                      # Sign up page
│   ├── your-booking/page.jsx                 # Customer consultations & event requests
│   ├── globals.css                           # Global styles & font variables
│   ├── layout.js                             # Root layout with Navbar & Footer
│   └── page.js                               # Home page
├── components/
│   ├── about/                                # AboutHero, OurStory, MissionVision
│   ├── contact/                              # ContactHero, ContactInfo, ConsultationBooking, InquiryForm
│   ├── events/                               # EventGallery, EventHighlights, PlanningProcess
│   ├── home/                                 # Banner, Achievements, Events, Services, WhyChooseUs, Testimonials, HowWeWork, FAQ, CTA
│   ├── layout/                               # Navbar, Footer
│   ├── plan-your-event/                      # EventPlanningForm, MyConsultations, MyEventRequests, MyEventRequestsClient
│   └── profile/                              # ProfileInfo
├── lib/
│   ├── auth-helpers.js                       # Admin email & role resolution helpers
│   ├── auth.client.js                        # Better Auth client helpers
│   ├── auth.js                               # Better Auth server & MongoDB adapter config
│   ├── constants.js                          # Shared teams, time slots, options & nav links
│   ├── data.js                               # Centralized API client helpers
│   └── mongodb.js                            # MongoDB singleton & consultation slot index setup
└── proxy.js                                  # Auth & admin role route protection
```

---

## Getting Started

### 1. Prerequisites

- **Node.js** 18.18+ (or 20+ recommended)
- **MongoDB** database (local or MongoDB Atlas) for Better Auth users, sessions, and consultation bookings
- **External Event API Server** (optional/if using external portfolio data) running on `http://localhost:5000` (or configured via `NEXT_PUBLIC_API_URL`)

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root with the following variables:

```env
# Better Auth
BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000

# MongoDB (used by Better Auth & consultation bookings)
MONGODB_URI=your_mongodb_connection_string

# Comma-separated emails granted the admin role
ADMIN_EMAILS=admin@blisshaus.com

# OAuth Providers (optional)
GOOGLE_ID=your_google_client_id
GOOGLE_ID_CLIENT=your_google_client_secret
GITHUB_ID=your_github_client_id
GITHUB_ID_CLIENT=your_github_client_secret

# External Event API Base URL (defaults to http://localhost:5000)
NEXT_PUBLIC_API_URL=http://localhost:5000
```

> **Admin Role Setup:** Any user whose email is listed in `ADMIN_EMAILS` (or whose MongoDB `user.role` field is set to `"admin"`) automatically receives the `admin` role and access to `/dashboard/meetings`. All other signed-up users default to `customer`.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## API Endpoints

### Next.js App Router APIs (MongoDB-backed)

| Endpoint | Access | Purpose |
| --- | --- | --- |
| `GET /api/consultations/availability?team=&date=` | Public | Returns booked time slots for a team on a date |
| `GET /api/consultations` | Customer / Admin | Customers get their own bookings; admins get all bookings |
| `POST /api/consultations` | Authenticated | Books a team slot (`409` if team+date+time already taken) |
| `PATCH /api/consultations/[id]` | Admin only | Accept or reject a consultation request |
| `DELETE /api/consultations/[id]` | Owner (pending) / Admin | Cancel a pending appointment |
| `GET /api/admin/customers` | Admin only | Lists all registered customers (booked vs sign-up only) |
| `PATCH /api/profile` | Authenticated | Updates current user's name, phone, and address |

### External Content API (`NEXT_PUBLIC_API_URL`)

| Resource | Endpoints |
| --- | --- |
| Achievements | `GET /achievements` |
| Events | `GET /events` |
| Services | `GET /services`, `GET /services/:serviceId` |
| Reasons | `GET /reasons` |
| Testimonials | `GET /testimonials`, `POST /testimonials` |
| How We Work | `GET /howwework` |
| FAQ | `GET /faq` |
| Event Requests | `GET /event-requests`, `POST /event-requests`, `PATCH /event-requests/:id`, `DELETE /event-requests/:id` |

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production application |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint across the codebase |
