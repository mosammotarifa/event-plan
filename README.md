# Bliss Haus — Event Planning Platform

A modern full-stack event planning web application built with **Next.js (App Router)**, **Tailwind CSS v4**, **HeroUI**, **Better Auth**, and **MongoDB**. Bliss Haus helps clients discover services, explore past celebrations, book personal consultations, submit bespoke event planning requests, and manage their bookings.

---

## Features

- **Landing Experience (`/`)**: Hero banner, achievements counters, completed events carousel, featured services, value propositions, dual-row client testimonials marquee with a live feedback submission form, planning workflow steps, interactive FAQ accordion, and CTA banner.
- **About Us (`/about`)**: Brand story, mission, and vision sections.
- **Services Directory & Details (`/services`, `/services/[servicesId]`)**: Browse active event planning services and inspect service details, included features, and planning stages.
- **Event Portfolio Details (`/events/[id]`)**: Showcase pages with event overview, highlights, photo gallery, and behind-the-scenes planning process.
- **Contact & Consultation Booking (`/contact-us`)**: Contact channels plus an interactive consultation scheduler supporting online meetings, in-person visits, and phone calls.
- **Event Planning & Booking Management (`/plan-your-event`, `/your-booking`)**: Protected routes for submitting custom event requests and viewing, editing, or deleting existing requests.
- **Consultation Dashboard (`/dashboard/meetings`)**: Protected dashboard view listing consultation booking requests and client preferences.
- **Authentication & Profile (`/sign-in`, `/sign-up`, `/profile`)**: Powered by **Better Auth** with Email/Password, Google OAuth, and GitHub OAuth backed by MongoDB, plus route protection via `src/proxy.js`.

---

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack, React Compiler)
- **UI**: [React 19](https://react.dev/), [Tailwind CSS v4](https://tailwindcss.com/), [HeroUI](https://www.heroui.com/)
- **Icons & Effects**: `lucide-react`, `@gravity-ui/icons`, `react-fast-marquee`
- **Authentication**: [Better Auth](https://www.better-auth.com/) with `@better-auth/mongo-adapter`
- **Database**: MongoDB (`mongodb`)
- **Fonts**: `Playfair Display` & `DM Sans` (`next/font/google`)

---

## Project Structure

```text
src/
├── app/
│   ├── about/page.jsx                 # About Us page
│   ├── api/auth/[...all]/route.js     # Better Auth route handler
│   ├── contact-us/page.jsx            # Contact & consultation booking page
│   ├── dashboard/meetings/page.jsx    # Consultation bookings dashboard
│   ├── events/[id]/page.jsx           # Event details page
│   ├── plan-your-event/page.jsx       # Event planning request page
│   ├── profile/page.jsx               # Authenticated user profile page
│   ├── services/
│   │   ├── page.jsx                   # Services listing page
│   │   └── [servicesId]/page.jsx      # Service details page
│   ├── sign-in/page.jsx               # Sign in page
│   ├── sign-up/page.jsx               # Sign up page
│   ├── your-booking/page.jsx          # Manage submitted event requests
│   ├── globals.css                    # Global styles & font variables
│   ├── layout.js                      # Root layout with Navbar & Footer
│   └── page.js                        # Home page
├── components/
│   ├── about/                         # AboutHero, OurStory, MissionVision
│   ├── contact/                       # ContactHero, ContactInfo, ConsultationBooking, InquiryForm
│   ├── events/                        # EventGallery, EventHighlights, PlanningProcess
│   ├── home/                          # Banner, Achievements, Events, Services, WhyChooseUs, Testimonials, HowWeWork, FAQ, CTA
│   ├── layout/                        # Navbar, Footer
│   ├── plan-your-event/               # EventPlanningForm, MyEventRequests, MyEventRequestsClient
│   └── profile/                       # ProfileInfo
├── lib/
│   ├── auth.client.js                 # Better Auth client helpers
│   ├── auth.js                        # Better Auth server & MongoDB adapter config
│   ├── constants.js                   # Shared form options & navigation links
│   └── data.js                        # Centralized API client helpers
└── proxy.js                           # Route protection for authenticated pages
```

---

## Getting Started

### 1. Prerequisites

- **Node.js** 18.18+ (or 20+ recommended)
- **MongoDB** database (local or MongoDB Atlas) for Better Auth sessions and users
- **Backend API Server** running on `http://localhost:5000` (or configured via `NEXT_PUBLIC_API_URL`)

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

# MongoDB (used by Better Auth)
MONGODB_URI=your_mongodb_connection_string

# OAuth Providers (optional)
GOOGLE_ID=your_google_client_id
GOOGLE_ID_CLIENT=your_google_client_secret
GITHUB_ID=your_github_client_id
GITHUB_ID_CLIENT=your_github_client_secret

# External Event API Base URL (defaults to http://localhost:5000)
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Backend API Endpoints

The frontend communicates with the API configured at `NEXT_PUBLIC_API_URL` (`http://localhost:5000` by default) via `src/lib/data.js`:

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
| Consultations | `GET /meetings`, `POST /meetings` |

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production application |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint across the codebase |
