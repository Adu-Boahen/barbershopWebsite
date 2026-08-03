export type UserRole = 'customer' | 'admin';

export interface UserProfile {
  id: string;
  full_name: string;
  email: string;
  phone?: string;
  avatar_url?: string;
  role: UserRole;
  created_at: string;
}

export interface Barber {
  id: string;
  name: string;
  bio: string;
  specialty: string;
  experience: number; // years
  image_url: string;
  rating: number;
  review_count: number;
  is_active: boolean;
  working_hours?: BarberAvailability[];
  created_at: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  category: 'Haircut' | 'Fade' | 'Beard' | 'Combo' | 'Kids' | 'Luxury' | 'Styling';
  price: number;
  duration: number; // in minutes
  image_url: string;
  is_active: boolean;
  created_at: string;
}

export interface BarberAvailability {
  id: string;
  barber_id: string;
  day_of_week: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  start_time: string; // e.g. "09:00"
  end_time: string; // e.g. "19:00"
  is_available: boolean;
}

export type AppointmentStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled' | 'No-show';

export interface Appointment {
  id: string;
  booking_reference: string;
  customer_id?: string;
  barber_id: string;
  service_id: string;
  appointment_date: string; // YYYY-MM-DD
  start_time: string; // HH:MM (24h or 12h)
  end_time: string; // HH:MM
  status: AppointmentStatus;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  notes?: string;
  created_at: string;
  // Joined fields for UI convenience
  barber_name?: string;
  barber_image?: string;
  service_name?: string;
  service_price?: number;
  service_duration?: number;
}

export interface Review {
  id: string;
  customer_id: string;
  customer_name: string;
  customer_avatar?: string;
  barber_id: string;
  barber_name?: string;
  appointment_id?: string;
  rating: number; // 1 to 5
  comment: string;
  status: 'approved' | 'pending' | 'hidden';
  created_at: string;
}

export interface ShopSettings {
  id: string;
  shop_name: string;
  logo_url: string;
  phone: string;
  email: string;
  address: string;
  opening_hours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  booking_rules: string;
  cancellation_policy: string;
  social_instagram: string;
  social_facebook: string;
}

export interface BookingStepData {
  service: Service | null;
  barber: Barber | null; // null means 'Any Available Barber'
  date: string;
  timeSlot: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  notes: string;
}

export interface NotificationToast {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  message: string;
}
