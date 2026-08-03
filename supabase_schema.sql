-- ====================================================================
-- CROWN & RAZOR BARBERSHOP DATABASE SCHEMA & RLS POLICIES
-- PostgreSQL / Supabase Migration Script
-- ====================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. PROFILES TABLE
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT,
    avatar_url TEXT,
    role TEXT NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. BARBERS TABLE
CREATE TABLE IF NOT EXISTS public.barbers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    bio TEXT,
    specialty TEXT,
    experience INT DEFAULT 1,
    image_url TEXT,
    rating NUMERIC(3,2) DEFAULT 5.00,
    review_count INT DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. SERVICES TABLE
CREATE TABLE IF NOT EXISTS public.services (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    description TEXT,
    category TEXT NOT NULL CHECK (category IN ('Haircut', 'Fade', 'Beard', 'Combo', 'Kids', 'Luxury', 'Styling')),
    price NUMERIC(10,2) NOT NULL,
    duration INT NOT NULL, -- duration in minutes
    image_url TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. BARBER SERVICES (MANY-TO-MANY)
CREATE TABLE IF NOT EXISTS public.barber_services (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    barber_id UUID REFERENCES public.barbers(id) ON DELETE CASCADE,
    service_id UUID REFERENCES public.services(id) ON DELETE CASCADE,
    UNIQUE(barber_id, service_id)
);

-- 6. BARBER AVAILABILITY / WORKING HOURS
CREATE TABLE IF NOT EXISTS public.barber_availability (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    barber_id UUID REFERENCES public.barbers(id) ON DELETE CASCADE,
    day_of_week TEXT NOT NULL CHECK (day_of_week IN ('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday')),
    start_time TIME NOT NULL DEFAULT '09:00',
    end_time TIME NOT NULL DEFAULT '19:00',
    is_available BOOLEAN DEFAULT true
);

-- 7. APPOINTMENTS TABLE
CREATE TABLE IF NOT EXISTS public.appointments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    booking_reference TEXT UNIQUE NOT NULL,
    customer_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    barber_id UUID REFERENCES public.barbers(id) ON DELETE RESTRICT,
    service_id UUID REFERENCES public.services(id) ON DELETE RESTRICT,
    appointment_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    status TEXT NOT NULL DEFAULT 'Confirmed' CHECK (status IN ('Pending', 'Confirmed', 'Completed', 'Cancelled', 'No-show')),
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 8. REVIEWS TABLE
CREATE TABLE IF NOT EXISTS public.reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    barber_id UUID REFERENCES public.barbers(id) ON DELETE CASCADE,
    appointment_id UUID REFERENCES public.appointments(id) ON DELETE SET NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'approved' CHECK (status IN ('approved', 'pending', 'hidden')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 9. SHOP SETTINGS TABLE
CREATE TABLE IF NOT EXISTS public.shop_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    shop_name TEXT NOT NULL,
    logo_url TEXT,
    phone TEXT,
    email TEXT,
    address TEXT,
    opening_hours JSONB,
    booking_rules TEXT,
    cancellation_policy TEXT,
    social_instagram TEXT,
    social_facebook TEXT
);

-- INDEXES FOR HIGH-PERFORMANCE QUERYING
CREATE INDEX IF NOT EXISTS idx_appointments_date_barber ON public.appointments(appointment_date, barber_id);
CREATE INDEX IF NOT EXISTS idx_appointments_customer ON public.appointments(customer_id);
CREATE INDEX IF NOT EXISTS idx_reviews_barber ON public.reviews(barber_id);

-- ====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ====================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.barbers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shop_settings ENABLE ROW LEVEL SECURITY;

-- BARBERS: Public read active barbers, authenticated admins write
CREATE POLICY "Public read active barbers" ON public.barbers
    FOR SELECT USING (is_active = true OR (auth.jwt() ->> 'role') = 'admin');

CREATE POLICY "Admin write barbers" ON public.barbers
    FOR ALL USING ((auth.jwt() ->> 'role') = 'admin');

-- SERVICES: Public read active services, authenticated admins write
CREATE POLICY "Public read active services" ON public.services
    FOR SELECT USING (is_active = true OR (auth.jwt() ->> 'role') = 'admin');

CREATE POLICY "Admin write services" ON public.services
    FOR ALL USING ((auth.jwt() ->> 'role') = 'admin');

-- APPOINTMENTS: Anyone can create booking, customers read/update their own, admin full access
CREATE POLICY "Anyone can create appointment" ON public.appointments
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Customer read own appointments" ON public.appointments
    FOR SELECT USING (
        auth.uid() = customer_id 
        OR customer_email = (auth.jwt() ->> 'email')
        OR (auth.jwt() ->> 'role') = 'admin'
    );

CREATE POLICY "Customer update own appointments" ON public.appointments
    FOR UPDATE USING (
        auth.uid() = customer_id 
        OR customer_email = (auth.jwt() ->> 'email')
        OR (auth.jwt() ->> 'role') = 'admin'
    );

-- REVIEWS: Public read approved reviews, customers create for completed haircuts
CREATE POLICY "Public read approved reviews" ON public.reviews
    FOR SELECT USING (status = 'approved' OR (auth.jwt() ->> 'role') = 'admin');

CREATE POLICY "Customer insert review" ON public.reviews
    FOR INSERT WITH CHECK (auth.uid() = customer_id OR (auth.jwt() ->> 'role') = 'admin');

-- SHOP SETTINGS: Public read
CREATE POLICY "Public read shop settings" ON public.shop_settings
    FOR SELECT USING (true);

-- ====================================================================
-- SEED DATA
-- ====================================================================

INSERT INTO public.shop_settings (shop_name, logo_url, phone, email, address, opening_hours, booking_rules, cancellation_policy)
VALUES (
    'Crown & Razor Barbershop',
    'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=200&q=80',
    '02412',
    'concierge@crownandrazor.com',
    '742 Executive Way, Financial District, New York, NY 10005',
    '{"weekdays": "09:00 AM - 08:00 PM", "saturday": "08:00 AM - 07:00 PM", "sunday": "10:00 AM - 05:00 PM"}'::jsonb,
    'Please arrive 5 minutes prior to your appointment time.',
    'Cancellations within 2 hours of appointment time may incur a 50% service charge.'
) ON CONFLICT DO NOTHING;

INSERT INTO public.barbers (name, bio, specialty, experience, rating, image_url, is_active)
VALUES 
('Kwame Mensah', 'Master barber with 12+ years of razor-precision craftsmanship. Featured in GQ Grooming Monthly.', 'Master Fade & Hair Tattooing', 12, 4.90, 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80', true),
('Osei Yaw', 'Precision shears specialist trained in Milan and London. Known for custom hot towel razor shaves.', 'Beard Sculpting & Classic Scissors', 9, 4.95, 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80', true),
('Kwaku Manu', 'Traditional barbering connoisseur combining classic vintage scissor techniques with organic oil treatments.', 'Executive Haircuts & Hot Towel Shaves', 15, 4.88, 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80', true)
ON CONFLICT DO NOTHING;

INSERT INTO public.services (name, description, category, price, duration, image_url, is_active)
VALUES
('Classic Gentlemen Haircut', 'Precision scissor cut, hot towel finish, straight razor neck clean, and tailored product styling.', 'Haircut', 45.00, 45, 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=600&q=80', true),
('Executive Skin Fade', 'Ultra-clean foil shaver or straight razor skin fade with gradient blending.', 'Fade', 55.00, 50, 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=600&q=80', true),
('Precision Beard Sculpting', 'Beard trim, hot oil treatment, razor cheek lineup, and sandalwood beard butter.', 'Beard', 35.00, 30, 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=600&q=80', true),
('Royal Cut & Beard Treatment', 'Our flagship service: Executive haircut, full beard sculpting, hot towel wrap, and scalp massage.', 'Combo', 80.00, 75, 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=600&q=80', true)
ON CONFLICT DO NOTHING;
