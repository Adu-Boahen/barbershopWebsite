import React, { useState, useEffect } from 'react';
import {
  X,
  Calendar as CalendarIcon,
  Clock,
  User,
  Scissors,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Mail,
  Phone,
  Sparkles,
} from 'lucide-react';
import { Barber, Service, UserProfile, Appointment } from '../types';
import { dataStore } from '../lib/dataStore';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  barbers: Barber[];
  services: Service[];
  currentUser: UserProfile | null;
  initialService?: Service | null;
  initialBarber?: Barber | null;
  onBookingSuccess: (appointment: Appointment) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  barbers,
  services,
  currentUser,
  initialService = null,
  initialBarber = null,
  onBookingSuccess,
}) => {
  const [step, setStep] = useState<number>(1);

  // Form selections
  const [selectedService, setSelectedService] = useState<Service | null>(initialService);
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(initialBarber);
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [selectedTime, setSelectedTime] = useState<string>('10:00');
  
  // Contact Info
  const [customerName, setCustomerName] = useState<string>('');
  const [customerEmail, setCustomerEmail] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [bookingResult, setBookingResult] = useState<Appointment | null>(null);

  useEffect(() => {
    if (initialService) setSelectedService(initialService);
    if (initialBarber) setSelectedBarber(initialBarber);

    if (currentUser) {
      setCustomerName(currentUser.full_name || '');
      setCustomerEmail(currentUser.email || '');
      setCustomerPhone(currentUser.phone || '');
    }
  }, [isOpen, initialService, initialBarber, currentUser]);

  // Load available time slots whenever barber or date changes
  useEffect(() => {
    if (selectedBarber && selectedDate) {
      setLoadingSlots(true);
      dataStore.getAvailableSlots(selectedBarber.id, selectedDate).then((slots) => {
        setAvailableSlots(slots);
        if (slots.length > 0 && !slots.includes(selectedTime)) {
          setSelectedTime(slots[0]);
        }
        setLoadingSlots(false);
      });
    }
  }, [selectedBarber, selectedDate]);

  if (!isOpen) return null;

  const handleCreateBooking = async () => {
    if (!selectedService || !selectedBarber || !customerName || !customerEmail || !customerPhone) {
      alert('Please fill out all required contact fields.');
      return;
    }

    setSubmitting(true);
    try {
      const newAppointment = await dataStore.createAppointment({
        user_id: currentUser ? currentUser.id : undefined,
        barber_id: selectedBarber.id,
        barber_name: selectedBarber.name,
        service_id: selectedService.id,
        service_name: selectedService.name,
        service_price: selectedService.price,
        service_duration: selectedService.duration,
        customer_name: customerName,
        customer_email: customerEmail,
        customer_phone: customerPhone,
        appointment_date: selectedDate,
        start_time: selectedTime,
        status: 'Confirmed',
        notes,
      });

      setBookingResult(newAppointment);
      onBookingSuccess(newAppointment);
      setStep(4); // Success view step
    } catch (err: any) {
      alert(err.message || 'Failed to complete booking.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCloseAll = () => {
    setStep(1);
    setBookingResult(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111111]/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#1E1E1E] border border-[#3C3C3C] rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-[#3C3C3C] flex items-center justify-between bg-[#111111]/50">
          <div>
            <h2 className="text-xl font-serif font-bold text-[#FFFFFF]">
              {step === 4 ? 'Booking Confirmation' : 'Schedule Barbering Session'}
            </h2>
            <p className="text-xs text-[#CFCFCF]">Crown &amp; Razor Instant Online Booking</p>
          </div>

          <button
            onClick={handleCloseAll}
            className="p-2 text-[#CFCFCF] hover:text-[#FFFFFF] rounded-full bg-[#111111] border border-[#3C3C3C] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator (Only if not in step 4) */}
        {step < 4 && (
          <div className="px-6 py-3 bg-[#111111] border-b border-[#3C3C3C] flex items-center justify-between text-xs font-semibold">
            <span className={step >= 1 ? 'text-[#D4AF37]' : 'text-[#CFCFCF]/50'}>1. Service</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#3C3C3C]" />
            <span className={step >= 2 ? 'text-[#D4AF37]' : 'text-[#CFCFCF]/50'}>2. Barber &amp; Time</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#3C3C3C]" />
            <span className={step >= 3 ? 'text-[#D4AF37]' : 'text-[#CFCFCF]/50'}>3. Contact Info</span>
          </div>
        )}

        {/* Modal Body */}
        <div className="overflow-y-auto p-6 flex-1 space-y-6">
          
          {/* STEP 1: SELECT SERVICE */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-sm font-serif font-bold text-[#FFFFFF] uppercase tracking-wider">
                Select Grooming Service
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {services.map((service) => (
                  <div
                    key={service.id}
                    onClick={() => setSelectedService(service)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                      selectedService?.id === service.id
                        ? 'bg-[#2B2B2B] border-[#D4AF37] ring-1 ring-[#D4AF37]'
                        : 'bg-[#2B2B2B]/60 border-[#3C3C3C] hover:border-[#3C3C3C]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        selectedService?.id === service.id ? 'bg-[#D4AF37] text-[#111111]' : 'bg-[#111111] text-[#D4AF37]'
                      }`}>
                        <Scissors className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-serif font-bold text-[#FFFFFF] text-sm">{service.name}</h4>
                        <span className="text-xs text-[#CFCFCF]">{service.duration} mins • {service.category}</span>
                      </div>
                    </div>
                    <span className="font-extrabold text-[#D4AF37] text-base">${service.price}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: SELECT BARBER & DATE/TIME */}
          {step === 2 && (
            <div className="space-y-6">
              
              {/* Select Barber */}
              <div className="space-y-3">
                <h3 className="text-sm font-serif font-bold text-[#FFFFFF] uppercase tracking-wider">
                  Select Master Barber
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {barbers.map((barber) => (
                    <div
                      key={barber.id}
                      onClick={() => setSelectedBarber(barber)}
                      className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 ${
                        selectedBarber?.id === barber.id
                          ? 'bg-[#2B2B2B] border-[#D4AF37] ring-1 ring-[#D4AF37]'
                          : 'bg-[#2B2B2B]/60 border-[#3C3C3C]'
                      }`}
                    >
                      <img
                        src={barber.image_url}
                        alt={barber.name}
                        className="w-12 h-12 rounded-xl object-cover border border-[#D4AF37]/30"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h4 className="font-serif font-bold text-[#FFFFFF] text-xs">{barber.name}</h4>
                        <p className="text-[11px] text-[#D4AF37]">{barber.specialty}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Select Date */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-[#CFCFCF]">Date</label>
                <input
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full bg-[#111111] border border-[#3C3C3C] focus:border-[#D4AF37] rounded-xl p-3 text-xs text-[#FFFFFF] outline-none"
                />
              </div>

              {/* Select Time Slots */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-[#CFCFCF]">Available Time Slots</label>
                {loadingSlots ? (
                  <p className="text-xs text-[#CFCFCF] italic">Loading available schedule...</p>
                ) : availableSlots.length === 0 ? (
                  <p className="text-xs text-rose-300">No open slots on selected date. Please pick another day.</p>
                ) : (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {availableSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={`py-2 text-xs font-mono font-bold rounded-xl border transition-all cursor-pointer ${
                          selectedTime === slot
                            ? 'bg-[#D4AF37] text-[#111111] border-[#D4AF37]'
                            : 'bg-[#111111] text-[#CFCFCF] border-[#3C3C3C] hover:border-[#D4AF37]/50'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                )}
              </div>

            </div>
          )}

          {/* STEP 3: CONTACT INFORMATION */}
          {step === 3 && (
            <div className="space-y-4">
              <h3 className="text-sm font-serif font-bold text-[#FFFFFF] uppercase tracking-wider">
                Customer Details &amp; Contact
              </h3>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-[#CFCFCF] mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Kwame Mensah"
                    className="w-full bg-[#111111] border border-[#3C3C3C] focus:border-[#D4AF37] rounded-xl p-3 text-xs text-[#FFFFFF] outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#CFCFCF] mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="marcus@example.com"
                      className="w-full bg-[#111111] border border-[#3C3C3C] focus:border-[#D4AF37] rounded-xl p-3 text-xs text-[#FFFFFF] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#CFCFCF] mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="(555) 234-5678"
                      className="w-full bg-[#111111] border border-[#3C3C3C] focus:border-[#D4AF37] rounded-xl p-3 text-xs text-[#FFFFFF] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#CFCFCF] mb-1">Special Notes / Requests</label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any haircut preferences or skin sensitivities..."
                    className="w-full bg-[#111111] border border-[#3C3C3C] focus:border-[#D4AF37] rounded-xl p-3 text-xs text-[#FFFFFF] outline-none resize-none"
                  />
                </div>
              </div>

              {/* Summary Card */}
              <div className="p-4 bg-[#2B2B2B] rounded-2xl border border-[#3C3C3C] space-y-2 text-xs">
                <div className="flex justify-between text-[#CFCFCF]">
                  <span>Service:</span>
                  <span className="font-bold text-[#FFFFFF]">{selectedService?.name} (${selectedService?.price})</span>
                </div>
                <div className="flex justify-between text-[#CFCFCF]">
                  <span>Barber:</span>
                  <span className="font-bold text-[#FFFFFF]">{selectedBarber?.name}</span>
                </div>
                <div className="flex justify-between text-[#CFCFCF]">
                  <span>Date &amp; Time:</span>
                  <span className="font-bold text-[#D4AF37]">{selectedDate} @ {selectedTime}</span>
                </div>
              </div>

            </div>
          )}

          {/* STEP 4: SUCCESS VIEW */}
          {step === 4 && bookingResult && (
            <div className="text-center py-6 space-y-6">
              <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 border-2 border-[#D4AF37] flex items-center justify-center text-[#D4AF37] mx-auto animate-bounce">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-serif font-bold text-[#FFFFFF]">
                  Appointment Confirmed!
                </h3>
                <p className="text-xs text-[#CFCFCF]">
                  Your reservation reference ID is{' '}
                  <span className="font-mono font-bold text-[#D4AF37]">{bookingResult.booking_reference}</span>
                </p>
              </div>

              <div className="p-5 bg-[#2B2B2B] rounded-2xl border border-[#3C3C3C] text-left max-w-md mx-auto space-y-3 text-xs">
                <div className="flex justify-between border-b border-[#3C3C3C] pb-2">
                  <span className="text-[#CFCFCF]">Barber</span>
                  <span className="font-bold text-[#FFFFFF]">{bookingResult.barber_name}</span>
                </div>
                <div className="flex justify-between border-b border-[#3C3C3C] pb-2">
                  <span className="text-[#CFCFCF]">Service</span>
                  <span className="font-bold text-[#FFFFFF]">{bookingResult.service_name}</span>
                </div>
                <div className="flex justify-between border-b border-[#3C3C3C] pb-2">
                  <span className="text-[#CFCFCF]">Date &amp; Time</span>
                  <span className="font-bold text-[#D4AF37]">{bookingResult.appointment_date} at {bookingResult.start_time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#CFCFCF]">Total Fee</span>
                  <span className="font-extrabold text-[#D4AF37] text-sm">${bookingResult.service_price}</span>
                </div>
              </div>

              <div className="p-3 bg-[#111111] rounded-xl border border-[#3C3C3C] text-[11px] text-[#D4AF37] flex items-center justify-center gap-2 max-w-md mx-auto">
                <Mail className="w-4 h-4" />
                <span>Confirmation receipt &amp; reminder sent to {bookingResult.customer_email}</span>
              </div>

              <button
                onClick={handleCloseAll}
                className="px-8 py-3 bg-[#D4AF37] hover:bg-[#c49f27] text-[#111111] text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer"
              >
                Done &amp; Return to Lounge
              </button>
            </div>
          )}

        </div>

        {/* Modal Footer Controls */}
        {step < 4 && (
          <div className="p-4 bg-[#111111] border-t border-[#3C3C3C] flex items-center justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="px-4 py-2 text-xs font-semibold text-[#CFCFCF] hover:text-[#FFFFFF] flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            ) : <div />}

            {step < 3 ? (
              <button
                type="button"
                disabled={(step === 1 && !selectedService) || (step === 2 && !selectedBarber)}
                onClick={() => setStep(step + 1)}
                className="px-6 py-2.5 bg-[#D4AF37] disabled:opacity-50 hover:bg-[#c49f27] text-[#111111] text-xs font-bold uppercase rounded-xl flex items-center gap-1 cursor-pointer"
              >
                <span>Continue</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={submitting}
                onClick={handleCreateBooking}
                className="px-6 py-2.5 bg-[#D4AF37] hover:bg-[#c49f27] text-[#111111] text-xs font-bold uppercase rounded-xl shadow-lg cursor-pointer"
              >
                {submitting ? 'Confirming...' : 'Confirm Appointment'}
              </button>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
