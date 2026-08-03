# Crown & Razor Barbershop — Luxury Online Booking Platform

A production-ready, full-featured barbershop booking application built with a premium dark luxury aesthetic (charcoal, gold accents, crisp typography) backed by **Supabase PostgreSQL & Authentication**.

---

## 🌟 Key Features

### 1. Customer-Facing Website & Service Catalog
- **Hero Lounge**: High-impact visual branding, quick booking CTAs, and live ratings.
- **Featured Services & Category Filtering**: Browse haircuts, skin fades, beard sculpting, combos, junior cuts, and luxury hot towel straight shaves with price and duration indicators.
- **Master Barber Roster**: Barber cards featuring ratings, specialties, experience, bios, and modal profile views with customer reviews.
- **Verified Reviews & Testimonials**: Real feedback from gentlemen clients.

### 2. Multi-Step Appointment Booking System
- **Step 1: Service Selection**: Choose service, price, and duration.
- **Step 2: Barber Selection**: Pick a specific master barber or "Any Available Master Barber".
- **Step 3: Date Picker**: Valid future dates with real-time operational window validation.
- **Step 4: Conflict-Free Time Slot Engine**: Real-time interval calculation that checks barber availability and existing appointments considering service duration to prevent double-booking.
- **Step 5: Customer Details**: Name, email, phone, and custom styling requests (auto-filled if logged in).
- **Step 6: Booking Confirmation**: Summary screen, unique booking reference ID generation (`CR-XXXXXX`), database saving, and simulated email confirmation trigger.

### 3. Customer Portal & Authentication
- Email / password authentication backed by Supabase Auth.
- **Customer Dashboard**: Track upcoming appointments, view history, cancel bookings, and leave reviews for completed cuts.

### 4. Admin Management Dashboard
- **Overview KPIs**: Total Revenue, Today's Appointments, Active Barbers, Active Services.
- **Appointment Management**: Filter by status, search by reference ID or customer name, and update status (Confirm, Complete, Cancel, No-show).
- **Service CRUD**: Add, edit, and delete services with duration and pricing.
- **Barber CRUD**: Add, edit, and deactivate barbers, set specialties, bios, and ratings.
- **Review Moderation**: Approve, hide, or delete customer reviews.
- **Shop Settings Editor**: Manage barbershop contact info, address, opening hours, and cancellation policies.

---

## 🗄️ Supabase PostgreSQL Setup & Migration

### 1. Execute SQL Migration Script
Copy the contents of `supabase_schema.sql` at the root of this project and execute it in your **Supabase SQL Editor**:
- Creates `profiles`, `barbers`, `services`, `barber_services`, `barber_availability`, `appointments`, `reviews`, and `shop_settings` tables.
- Enables Row Level Security (RLS) policies.
- Populates initial seed data.

### 2. Environment Variables Configuration
In your `.env` or `.env.local` file (or AI Studio Secrets panel), set:

```env
VITE_SUPABASE_URL="https://your-supabase-project-id.supabase.co"
VITE_SUPABASE_ANON_KEY="your-supabase-anon-key"
```

*Note: If environment variables are not set, the application runs seamlessly in Standalone Reactive Engine mode with local persistence, allowing complete UI testing out of the box!*

---

## 🛠️ Local Development & Scripts

```bash
# Start development server
npm run dev

# Run TypeScript type check
npm run lint

# Build production bundle
npm run build
```

---

## 🔒 Security & RLS Policies

- Public users can read active barbers, active services, approved reviews, and shop settings.
- Customers can only read and update their own appointments and profiles.
- Admins have full CRUD management rights enforced via role verification and database security policies.
# barbershopWebsite
