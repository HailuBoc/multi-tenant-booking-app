# Multi-Tenant Property Listing Platform

A professional-grade, multi-tenant property listing application built with the MERN stack (MongoDB, Express, React/Next.js).

## Tech Choices Justification

- **Next.js (App Router)**: Preferred for its robust SSR/ISR capabilities, which are essential for SEO in property listings.
- **Zustand**: Chosen for its lightweight footprint and simplicity compared to Redux. It handles cross-tab state syncing via persistence middleware effortlessly.
- **Mongoose Transactions**: Critical for the `publishing` flow ensuring that status changes and validation (like image count) occur atomically.
- **Cloudinary**: Industry standard for image handling, providing automatic optimization, resizing, and a global CDN.

## Access Control Explanation

The application uses **Role-Based Access Control (RBAC)** enforced at the backend via middleware and at the frontend via layout-level checks.
- **Admin**: Can view system metrics and has the authority to archive (soft-delete) any property across the platform.
- **Property Owner**: Controls their own inventory. Can create drafts, edit them, and publish them. Once published, the property is "locked" to prevent unauthorized changes to advertised details.
- **Regular User**: Can search, browse, and save properties to a persistent favorites list synced to local storage.

## Hardest Technical Challenge

The hardest challenge was implementing the **Transaction-based Publishing Flow**. Ensuring that a property meets all criteria (e.g., having multiple images) before switching from `draft` to `published`, and doing so in a way that remains consistent even under high concurrency, required careful integration of Mongoose sessions.

## What Would Break First at Scale?

If this app scaled to millions of properties, the **Property Search (Regex/Pagination)** would likely hit a bottleneck first. MongoDB's `$regex` searches are expensive on large collections. Transitioning to an dedicated search engine like **Elasticsearch** or **Algolia** would be the first necessary architectural shift.

## Setup Instructions

1. **Backend**:
   - `cd backend`
   - `npm install`
   - Create `.env` from `.env.example`
   - `npm run dev` (starts on port 5000)
   - `npm run seed` (to create demo users)

2. **Frontend**:
   - `cd frontend`
   - `npm install`
   - `npm run dev` (starts on port 3000)

## Demo Credentials
- **Admin**: admin@example.com / password123
- **Owner**: owner@example.com / password123
- **User**: user@example.com / password123
