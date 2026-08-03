import {
  Barber,
  Service,
  Appointment,
  Review,
  ShopSettings,
  UserProfile,
  AppointmentStatus,
} from '../types';
import { supabase, isSupabaseConfigured } from './supabase';

// High quality generated and curated imagery
const INITIAL_BARBERS: Barber[] = [
  {
    id: 'barber-1',
    name: 'Kwame Mensah',
    specialty: 'Master Fade & Hair Tattooing',
    experience: 12,
    rating: 4.9,
    review_count: 148,
    bio: 'Master barber with 12+ years of razor-precision craftsmanship. Featured in GQ Grooming Monthly and specialist in skin fades and modern pompadours.',
    image_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'barber-2',
    name: 'Osei Yaw',
    specialty: 'Beard Sculpting & Classic Scissors',
    experience: 9,
    rating: 4.95,
    review_count: 112,
    bio: 'Precision shears specialist trained in Milan and London. Known for custom hot towel razor shaves and tailored beard sculpting.',
    image_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'barber-3',
    name: 'Kwaku Manu',
    specialty: 'Executive Haircuts & Hot Towel Shaves',
    experience: 15,
    rating: 4.88,
    review_count: 204,
    bio: 'Traditional barbering connoisseur. David combines classic vintage scissor techniques with premium organic skin oil treatments.',
    image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'barber-4',
    name: 'James Thorne',
    specialty: 'Textured Crop & Taper Fades',
    experience: 7,
    rating: 4.85,
    review_count: 89,
    bio: 'Streetwear culture hair artist specializing in modern textured crops, low tapers, and precision hairline restorations.',
    image_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'barber-5',
    name: 'Antoine Dubois',
    specialty: 'Luxury Grooming & Scalp Therapy',
    experience: 10,
    rating: 4.92,
    review_count: 96,
    bio: 'French barbering artisan who focuses on holistic scalp massage treatments, luxury straight razor shaves, and pomade styling.',
    image_url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
    is_active: true,
    created_at: new Date().toISOString(),
  }
];

const INITIAL_SERVICES: Service[] = [
  {
    id: 'service-1',
    name: 'Classic Gentlemen Haircut',
    description: 'Precision scissor cut, hot towel finish, straight razor neck clean, and tailored styling product application.',
    category: 'Haircut',
    price: 45,
    duration: 45,
    image_url: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=600&q=80',
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'service-2',
    name: 'Executive Skin Fade',
    description: 'Ultra-clean foil shaver or straight razor skin fade with gradient blending, shampoo wash, and hot towel finish.',
    category: 'Fade',
    price: 55,
    duration: 50,
    image_url: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=600&q=80',
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'service-3',
    name: 'Precision Beard Sculpting',
    description: 'Beard trim, hot oil treatment, razor cheek and neck lineup, and essential sandalwood beard butter application.',
    category: 'Beard',
    price: 35,
    duration: 30,
    image_url: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=600&q=80',
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'service-4',
    name: 'Royal Cut & Beard Treatment',
    description: 'Our flagship service: Executive haircut, skin fade or classic scissors, full beard sculpting, hot towel wrap, and scalp massage.',
    category: 'Combo',
    price: 80,
    duration: 75,
    image_url: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=600&q=80',
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'service-5',
    name: 'Junior Gentleman Haircut',
    description: 'For young gentlemen aged 12 and under. Patient, stylish cut with complimentary beverage and styling pomade.',
    category: 'Kids',
    price: 30,
    duration: 30,
    image_url: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=600&q=80',
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'service-6',
    name: 'Luxury Hot Towel Straight Shave',
    description: 'Traditional 5-step hot towel shave, essential pre-shave oils, rich warm lather, dual pass straight razor, and cold towel mask.',
    category: 'Luxury',
    price: 50,
    duration: 45,
    image_url: 'https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=600&q=80',
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'service-7',
    name: 'Scalp Detox & Hair Wash',
    description: 'Deep cleansing organic tea tree scalp exfoliation, acupressure head massage, and blow-dry styling.',
    category: 'Styling',
    price: 30,
    duration: 25,
    image_url: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80',
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'service-8',
    name: 'Beard Camo & Color Refresh',
    description: 'Natural grey-blending beard color dye treatment, conditioning rinse, and sharp line shape-up.',
    category: 'Beard',
    price: 40,
    duration: 35,
    image_url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
    is_active: true,
    created_at: new Date().toISOString(),
  },
];

const INITIAL_SHOP_SETTINGS: ShopSettings = {
  id: 'shop-1',
  shop_name: 'Crown & Razor Barbershop',
  logo_url: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=200&q=80',
  phone: '+1 (555) 234-8900',
  email: 'concierge@crownandrazor.com',
  address: '742 Executive Way, Financial District, New York, NY 10005',
  opening_hours: {
    weekdays: '09:00 AM - 08:00 PM',
    saturday: '08:00 AM - 07:00 PM',
    sunday: '10:00 AM - 05:00 PM',
  },
  booking_rules: 'Please arrive 5 minutes prior to your appointment time. Bookings may be rescheduled or cancelled up to 2 hours before the start time without penalty.',
  cancellation_policy: 'Cancellations within 2 hours of appointment time may incur a 50% service charge.',
  social_instagram: 'https://instagram.com/crownandrazor',
  social_facebook: 'https://facebook.com/crownandrazor',
};

const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    customer_id: 'cust-1',
    customer_name: 'Alexander Sterling',
    customer_avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    barber_id: 'barber-1',
    barber_name: 'Kwame Mensah',
    rating: 5,
    comment: 'Marcus delivers the cleanest skin fade in New York hands down. The atmosphere is unmatched—dark leather, quiet jazz, and top-tier whiskey service.',
    status: 'approved',
    created_at: '2026-07-20T14:30:00Z',
  },
  {
    id: 'rev-2',
    customer_id: 'cust-2',
    customer_name: 'Julian Vance',
    customer_avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80',
    barber_id: 'barber-2',
    barber_name: 'Osei Yaw',
    rating: 5,
    comment: 'Elena’s beard sculpting is art. My beard has never looked this crisp and symmetrical. Worth every penny!',
    status: 'approved',
    created_at: '2026-07-22T11:15:00Z',
  },
  {
    id: 'rev-3',
    customer_id: 'cust-3',
    customer_name: 'Michael Chang',
    customer_avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80',
    barber_id: 'barber-3',
    barber_name: 'Kwaku Manu',
    rating: 5,
    comment: 'The hot towel shave experience with David was pure relaxation. Impeccable hygiene and timeless craftsmanship.',
    status: 'approved',
    created_at: '2026-07-24T16:00:00Z',
  },
];

const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-1',
    booking_reference: 'CR-882101',
    customer_id: 'cust-demo',
    barber_id: 'barber-1',
    barber_name: 'Kwame Mensah',
    service_id: 'service-2',
    service_name: 'Executive Skin Fade',
    service_price: 55,
    service_duration: 50,
    appointment_date: '2026-07-28',
    start_time: '11:00',
    end_time: '11:50',
    status: 'Confirmed',
    customer_name: 'Julian Vance',
    customer_email: 'julian.vance@example.com',
    customer_phone: '+1 (555) 349-8812',
    notes: 'Low skin fade, leave top 2 inches with texture.',
    created_at: '2026-07-25T10:00:00Z',
  },
  {
    id: 'apt-2',
    booking_reference: 'CR-882102',
    customer_id: 'cust-demo',
    barber_id: 'barber-2',
    barber_name: 'Osei Yaw',
    service_id: 'service-4',
    service_name: 'Royal Cut & Beard Treatment',
    service_price: 80,
    service_duration: 75,
    appointment_date: '2026-07-29',
    start_time: '14:00',
    end_time: '15:15',
    status: 'Confirmed',
    customer_name: 'Julian Vance',
    customer_email: 'julian.vance@example.com',
    customer_phone: '+1 (555) 349-8812',
    notes: 'Wedding ceremony next day, please make it razor crisp.',
    created_at: '2026-07-25T14:20:00Z',
  },
  {
    id: 'apt-3',
    booking_reference: 'CR-882099',
    customer_id: 'cust-1',
    barber_id: 'barber-3',
    barber_name: 'Kwaku Manu',
    service_id: 'service-1',
    service_name: 'Classic Gentlemen Haircut',
    service_price: 45,
    service_duration: 45,
    appointment_date: '2026-07-24',
    start_time: '10:00',
    end_time: '10:45',
    status: 'Completed',
    customer_name: 'Alexander Sterling',
    customer_email: 'alex.sterling@example.com',
    customer_phone: '+1 (555) 129-9944',
    notes: 'Standard side part cut.',
    created_at: '2026-07-20T09:00:00Z',
  }
];

// Key names for localStorage
const STORAGE_KEYS = {
  BARBERS: 'crown_razor_barbers_v1',
  SERVICES: 'crown_razor_services_v1',
  APPOINTMENTS: 'crown_razor_appointments_v1',
  REVIEWS: 'crown_razor_reviews_v1',
  SETTINGS: 'crown_razor_settings_v1',
  USERS: 'crown_razor_users_v1',
  CURRENT_USER: 'crown_razor_current_user_v1',
};

class DataStore {
  private getStorage<T>(key: string, fallback: T): T {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : fallback;
    } catch {
      return fallback;
    }
  }

  private setStorage<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.error('LocalStorage save error:', err);
    }
  }

  constructor() {
    this.seedDefaultsIfEmpty();
  }

  private seedDefaultsIfEmpty() {
    if (!localStorage.getItem(STORAGE_KEYS.BARBERS)) {
      this.setStorage(STORAGE_KEYS.BARBERS, INITIAL_BARBERS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.SERVICES)) {
      this.setStorage(STORAGE_KEYS.SERVICES, INITIAL_SERVICES);
    }
    if (!localStorage.getItem(STORAGE_KEYS.APPOINTMENTS)) {
      this.setStorage(STORAGE_KEYS.APPOINTMENTS, INITIAL_APPOINTMENTS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.REVIEWS)) {
      this.setStorage(STORAGE_KEYS.REVIEWS, INITIAL_REVIEWS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.SETTINGS)) {
      this.setStorage(STORAGE_KEYS.SETTINGS, INITIAL_SHOP_SETTINGS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
      const defaultUsers: UserProfile[] = [
        {
          id: 'admin-1',
          full_name: 'Master Barber Admin',
          email: 'admin@crownandrazor.com',
          role: 'admin',
          created_at: new Date().toISOString(),
        },
        {
          id: 'cust-demo',
          full_name: 'Julian Vance',
          email: 'julian.vance@example.com',
          phone: '+1 (555) 349-8812',
          role: 'customer',
          created_at: new Date().toISOString(),
        },
      ];
      this.setStorage(STORAGE_KEYS.USERS, defaultUsers);
    }
  }

  // --- BARBERS ---
  async getBarbers(): Promise<Barber[]> {
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase.from('barbers').select('*').eq('is_active', true);
      if (!error && data && data.length > 0) return data as Barber[];
    }
    return this.getStorage<Barber[]>(STORAGE_KEYS.BARBERS, INITIAL_BARBERS);
  }

  async getAllBarbersAdmin(): Promise<Barber[]> {
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase.from('barbers').select('*');
      if (!error && data) return data as Barber[];
    }
    return this.getStorage<Barber[]>(STORAGE_KEYS.BARBERS, INITIAL_BARBERS);
  }

  async saveBarber(barber: Barber): Promise<Barber> {
    if (isSupabaseConfigured() && supabase) {
      await supabase.from('barbers').upsert(barber);
    }
    const barbers = this.getStorage<Barber[]>(STORAGE_KEYS.BARBERS, INITIAL_BARBERS);
    const existingIndex = barbers.findIndex(b => b.id === barber.id);
    if (existingIndex >= 0) {
      barbers[existingIndex] = barber;
    } else {
      barbers.push(barber);
    }
    this.setStorage(STORAGE_KEYS.BARBERS, barbers);
    return barber;
  }

  async deleteBarber(id: string): Promise<void> {
    if (isSupabaseConfigured() && supabase) {
      await supabase.from('barbers').delete().eq('id', id);
    }
    let barbers = this.getStorage<Barber[]>(STORAGE_KEYS.BARBERS, INITIAL_BARBERS);
    barbers = barbers.filter(b => b.id !== id);
    this.setStorage(STORAGE_KEYS.BARBERS, barbers);
  }

  // --- SERVICES ---
  async getServices(): Promise<Service[]> {
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase.from('services').select('*').eq('is_active', true);
      if (!error && data && data.length > 0) return data as Service[];
    }
    return this.getStorage<Service[]>(STORAGE_KEYS.SERVICES, INITIAL_SERVICES);
  }

  async getAllServicesAdmin(): Promise<Service[]> {
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase.from('services').select('*');
      if (!error && data) return data as Service[];
    }
    return this.getStorage<Service[]>(STORAGE_KEYS.SERVICES, INITIAL_SERVICES);
  }

  async saveService(service: Service): Promise<Service> {
    if (isSupabaseConfigured() && supabase) {
      await supabase.from('services').upsert(service);
    }
    const services = this.getStorage<Service[]>(STORAGE_KEYS.SERVICES, INITIAL_SERVICES);
    const index = services.findIndex(s => s.id === service.id);
    if (index >= 0) {
      services[index] = service;
    } else {
      services.push(service);
    }
    this.setStorage(STORAGE_KEYS.SERVICES, services);
    return service;
  }

  async deleteService(id: string): Promise<void> {
    if (isSupabaseConfigured() && supabase) {
      await supabase.from('services').delete().eq('id', id);
    }
    let services = this.getStorage<Service[]>(STORAGE_KEYS.SERVICES, INITIAL_SERVICES);
    services = services.filter(s => s.id !== id);
    this.setStorage(STORAGE_KEYS.SERVICES, services);
  }

  // --- APPOINTMENTS & CONFLICT PREVENTION ---
  async getAppointments(): Promise<Appointment[]> {
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase.from('appointments').select('*').order('appointment_date', { ascending: false });
      if (!error && data) return data as Appointment[];
    }
    return this.getStorage<Appointment[]>(STORAGE_KEYS.APPOINTMENTS, INITIAL_APPOINTMENTS);
  }

  async getCustomerAppointments(emailOrId: string): Promise<Appointment[]> {
    const all = await this.getAppointments();
    const lower = emailOrId.toLowerCase();
    return all.filter(
      a => a.customer_id === emailOrId || (a.customer_email && a.customer_email.toLowerCase() === lower)
    );
  }

  async getUserAppointments(userId: string, email?: string): Promise<Appointment[]> {
    const all = await this.getAppointments();
    const cleanEmail = email ? email.toLowerCase() : '';
    return all.filter(
      a => a.customer_id === userId || (cleanEmail && a.customer_email && a.customer_email.toLowerCase() === cleanEmail)
    );
  }

  /**
   * Helper to parse time HH:MM into total minutes from midnight
   */
  private timeToMinutes(timeStr: string): number {
    if (!timeStr) return 600;
    const [h, m] = timeStr.split(':').map(Number);
    return (h || 0) * 60 + (m || 0);
  }

  /**
   * Helper to convert total minutes into HH:MM string
   */
  private minutesToTime(mins: number): string {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
  }

  /**
   * Flexible available slots lookup supporting both (dateStr, barberId) and (barberId, dateStr)
   */
  async getAvailableSlots(
    arg1: string | null,
    arg2?: string | null,
    serviceDurationMinutes: number = 45
  ): Promise<string[]> {
    let dateStr = new Date().toISOString().split('T')[0];
    let barberId: string | null = null;

    if (arg1 && arg1.includes('-') && arg1.length === 10) {
      dateStr = arg1;
      barberId = arg2 || null;
    } else {
      barberId = arg1;
      dateStr = arg2 || new Date().toISOString().split('T')[0];
    }

    return this.getAvailableTimeSlots(dateStr, barberId, serviceDurationMinutes);
  }

  /**
   * Calculate available time slots for a specific date, barber, and service duration.
   * Prevents booking conflicts by checking overlapping intervals!
   */
  async getAvailableTimeSlots(
    dateStr: string,
    barberId: string | null,
    serviceDurationMinutes: number = 45
  ): Promise<string[]> {
    const allAppointments = await this.getAppointments();

    // Default shop hours: 09:00 AM (540 mins) to 19:00 PM (1140 mins), step = 30 mins
    const dayStartMinutes = 9 * 60; // 09:00
    const dayEndMinutes = 19 * 60;  // 19:00
    const slotStep = 30; // 30 min intervals

    // Generate possible start times
    const possibleSlots: string[] = [];
    for (let current = dayStartMinutes; current + serviceDurationMinutes <= dayEndMinutes; current += slotStep) {
      possibleSlots.push(this.minutesToTime(current));
    }

    // Filter appointments on this date
    const dateAppointments = allAppointments.filter(
      apt => apt.appointment_date === dateStr && apt.status !== 'Cancelled'
    );

    // Filter out conflicting slots
    const availableSlots = possibleSlots.filter(timeSlot => {
      const slotStartMins = this.timeToMinutes(timeSlot);
      const slotEndMins = slotStartMins + serviceDurationMinutes;

      // Check against existing appointments for this barber (or any barber if specific barber selected)
      for (const apt of dateAppointments) {
        // If user specified a barber, only check conflicts for that barber
        if (barberId && apt.barber_id !== barberId) {
          continue;
        }

        const aptStartMins = this.timeToMinutes(apt.start_time);
        const aptEndMins = this.timeToMinutes(apt.end_time);

        // Check interval overlap: [slotStart, slotEnd] overlaps with [aptStart, aptEnd] if:
        // slotStart < aptEnd AND slotEnd > aptStart
        if (slotStartMins < aptEndMins && slotEndMins > aptStartMins) {
          return false; // Conflict found!
        }
      }

      return true;
    });

    return availableSlots;
  }

  async createAppointment(data: any): Promise<Appointment> {
    const barberId = data.barber?.id || data.barber_id || 'barber-1';
    const barbers = await this.getBarbers();
    const barberObj = barbers.find(b => b.id === barberId);

    const barberName = data.barber?.name || data.barber_name || barberObj?.name || 'Master Barber';
    const barberImage = data.barber?.image_url || barberObj?.image_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80';

    const serviceId = data.service?.id || data.service_id || 'service-1';
    const services = await this.getServices();
    const serviceObj = services.find(s => s.id === serviceId);

    const serviceName = data.service?.name || data.service_name || serviceObj?.name || 'Gentlemen Haircut';
    const servicePrice = data.service?.price ?? data.service_price ?? serviceObj?.price ?? 45;
    const serviceDuration = data.service?.duration ?? data.service_duration ?? serviceObj?.duration ?? 45;

    const dateStr = data.date || data.appointment_date || new Date().toISOString().split('T')[0];
    const startTimeStr = data.startTime || data.start_time || '10:00';

    const startMins = this.timeToMinutes(startTimeStr);
    const endMins = startMins + serviceDuration;
    const endTimeStr = this.minutesToTime(endMins);

    const bookingRef = `CR-${Math.floor(100000 + Math.random() * 900000)}`;

    const newAppointment: Appointment = {
      id: `apt-${Date.now()}`,
      booking_reference: bookingRef,
      customer_id: data.customerId || data.user_id || 'cust-guest',
      barber_id: barberId,
      barber_name: barberName,
      barber_image: barberImage,
      service_id: serviceId,
      service_name: serviceName,
      service_price: servicePrice,
      service_duration: serviceDuration,
      appointment_date: dateStr,
      start_time: startTimeStr,
      end_time: endTimeStr,
      status: data.status || 'Confirmed',
      customer_name: data.customerName || data.customer_name || 'Valued Client',
      customer_email: data.customerEmail || data.customer_email || 'client@example.com',
      customer_phone: data.customerPhone || data.customer_phone || '',
      notes: data.notes || '',
      created_at: new Date().toISOString(),
    };

    if (isSupabaseConfigured() && supabase) {
      await supabase.from('appointments').insert({
        booking_reference: newAppointment.booking_reference,
        customer_id: newAppointment.customer_id,
        barber_id: newAppointment.barber_id,
        service_id: newAppointment.service_id,
        appointment_date: newAppointment.appointment_date,
        start_time: newAppointment.start_time,
        end_time: newAppointment.end_time,
        status: newAppointment.status,
        customer_name: newAppointment.customer_name,
        customer_email: newAppointment.customer_email,
        customer_phone: newAppointment.customer_phone,
        notes: newAppointment.notes,
      });
    }

    const appointments = this.getStorage<Appointment[]>(STORAGE_KEYS.APPOINTMENTS, INITIAL_APPOINTMENTS);
    appointments.unshift(newAppointment);
    this.setStorage(STORAGE_KEYS.APPOINTMENTS, appointments);

    return newAppointment;
  }

  async updateAppointmentStatus(id: string, status: AppointmentStatus): Promise<void> {
    if (isSupabaseConfigured() && supabase) {
      await supabase.from('appointments').update({ status }).eq('id', id);
    }
    const appointments = this.getStorage<Appointment[]>(STORAGE_KEYS.APPOINTMENTS, INITIAL_APPOINTMENTS);
    const apt = appointments.find(a => a.id === id);
    if (apt) {
      apt.status = status;
      this.setStorage(STORAGE_KEYS.APPOINTMENTS, appointments);
    }
  }

  // --- REVIEWS ---
  async getReviews(): Promise<Review[]> {
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase.from('reviews').select('*').order('created_at', { ascending: false });
      if (!error && data) return data as Review[];
    }
    return this.getStorage<Review[]>(STORAGE_KEYS.REVIEWS, INITIAL_REVIEWS);
  }

  async addReview(data: {
    customerId: string;
    customerName: string;
    barberId: string;
    barberName: string;
    appointmentId?: string;
    rating: number;
    comment: string;
  }): Promise<Review> {
    const newReview: Review = {
      id: `rev-${Date.now()}`,
      customer_id: data.customerId,
      customer_name: data.customerName,
      customer_avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80',
      barber_id: data.barberId,
      barber_name: data.barberName,
      appointment_id: data.appointmentId,
      rating: data.rating,
      comment: data.comment,
      status: 'approved', // Auto-approve for demo
      created_at: new Date().toISOString(),
    };

    if (isSupabaseConfigured() && supabase) {
      await supabase.from('reviews').insert(newReview);
    }

    const reviews = this.getStorage<Review[]>(STORAGE_KEYS.REVIEWS, INITIAL_REVIEWS);
    reviews.unshift(newReview);
    this.setStorage(STORAGE_KEYS.REVIEWS, reviews);
    return newReview;
  }

  async createReview(data: any): Promise<Review> {
    return this.addReview({
      customerId: data.user_id || data.customerId || data.customer_id || 'cust-demo',
      customerName: data.customerName || data.customer_name || 'Valued Client',
      barberId: data.barberId || data.barber_id || 'barber-1',
      barberName: data.barberName || data.barber_name || 'Master Barber',
      appointmentId: data.appointmentId || data.appointment_id,
      rating: data.rating || 5,
      comment: data.comment || '',
    });
  }

  async updateReviewStatus(id: string, status: 'approved' | 'pending' | 'hidden'): Promise<void> {
    if (isSupabaseConfigured() && supabase) {
      await supabase.from('reviews').update({ status }).eq('id', id);
    }
    const reviews = this.getStorage<Review[]>(STORAGE_KEYS.REVIEWS, INITIAL_REVIEWS);
    const rev = reviews.find(r => r.id === id);
    if (rev) {
      rev.status = status;
      this.setStorage(STORAGE_KEYS.REVIEWS, reviews);
    }
  }

  async deleteReview(id: string): Promise<void> {
    if (isSupabaseConfigured() && supabase) {
      await supabase.from('reviews').delete().eq('id', id);
    }
    let reviews = this.getStorage<Review[]>(STORAGE_KEYS.REVIEWS, INITIAL_REVIEWS);
    reviews = reviews.filter(r => r.id !== id);
    this.setStorage(STORAGE_KEYS.REVIEWS, reviews);
  }

  // --- SHOP SETTINGS ---
  async getShopSettings(): Promise<ShopSettings> {
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase.from('shop_settings').select('*').single();
      if (!error && data) return data as ShopSettings;
    }
    return this.getStorage<ShopSettings>(STORAGE_KEYS.SETTINGS, INITIAL_SHOP_SETTINGS);
  }

  async saveShopSettings(settings: ShopSettings): Promise<ShopSettings> {
    if (isSupabaseConfigured() && supabase) {
      await supabase.from('shop_settings').upsert(settings);
    }
    this.setStorage(STORAGE_KEYS.SETTINGS, settings);
    return settings;
  }

  // --- USER AUTH & PROFILE SIMULATION ---
  async signIn(email: string, password?: string): Promise<UserProfile> {
    const users = await this.getUsers();
    const cleanEmail = email.trim().toLowerCase();

    // Check if default admin email or contains admin
    if (cleanEmail === 'admin@crownandrazor.com' || cleanEmail.startsWith('admin@')) {
      const adminUser: UserProfile = {
        id: 'admin-1',
        full_name: 'Master Barber Administrator',
        email: cleanEmail,
        role: 'admin',
        created_at: new Date().toISOString(),
      };
      this.setCurrentUser(adminUser);
      return adminUser;
    }

    const existingUser = users.find(u => u.email.toLowerCase() === cleanEmail);
    if (existingUser) {
      this.setCurrentUser(existingUser);
      return existingUser;
    }

    const newUser: UserProfile = {
      id: `cust-${Date.now()}`,
      full_name: email.split('@')[0],
      email: cleanEmail,
      role: 'customer',
      created_at: new Date().toISOString(),
    };
    await this.saveUser(newUser);
    this.setCurrentUser(newUser);
    return newUser;
  }

  async signUp(email: string, password?: string, fullName?: string, phone?: string): Promise<UserProfile> {
    const cleanEmail = email.trim().toLowerCase();
    const isAdmin = cleanEmail === 'admin@crownandrazor.com' || cleanEmail.startsWith('admin@');
    const newUser: UserProfile = {
      id: isAdmin ? 'admin-1' : `cust-${Date.now()}`,
      full_name: fullName || (isAdmin ? 'Master Barber Administrator' : email.split('@')[0]),
      email: cleanEmail,
      phone: phone || '',
      role: isAdmin ? 'admin' : 'customer',
      created_at: new Date().toISOString(),
    };
    await this.saveUser(newUser);
    this.setCurrentUser(newUser);
    return newUser;
  }

  getCurrentUser(): UserProfile | null {
    return this.getStorage<UserProfile | null>(STORAGE_KEYS.CURRENT_USER, {
      id: 'cust-demo',
      full_name: 'Julian Vance',
      email: 'julian.vance@example.com',
      phone: '+1 (555) 349-8812',
      role: 'customer',
      created_at: new Date().toISOString(),
    });
  }

  setCurrentUser(user: UserProfile | null) {
    this.setStorage(STORAGE_KEYS.CURRENT_USER, user);
  }

  async getUsers(): Promise<UserProfile[]> {
    return this.getStorage<UserProfile[]>(STORAGE_KEYS.USERS, []);
  }

  async saveUser(user: UserProfile) {
    const users = await this.getUsers();
    const idx = users.findIndex(u => u.email.toLowerCase() === user.email.toLowerCase());
    if (idx >= 0) {
      users[idx] = { ...users[idx], ...user };
    } else {
      users.push(user);
    }
    this.setStorage(STORAGE_KEYS.USERS, users);
  }
}

export const dataStore = new DataStore();
