import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Clock,
  User,
  Scissors,
  CheckCircle2,
  XCircle,
  Plus,
  Star,
  Send,
  RefreshCw,
} from 'lucide-react';
import { Appointment, UserProfile, Barber } from '../types';
import { dataStore } from '../lib/dataStore';

interface CustomerDashboardProps {
  currentUser: UserProfile;
  barbers: Barber[];
  onOpenBooking: () => void;
}

export const CustomerDashboard: React.FC<CustomerDashboardProps> = ({
  currentUser,
  barbers,
  onOpenBooking,
}) => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  // Review Form state
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [selectedAppointmentForReview, setSelectedAppointmentForReview] = useState<Appointment | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    loadUserAppointments();
  }, [currentUser]);

  const loadUserAppointments = async () => {
    setLoading(true);
    const list = await dataStore.getUserAppointments(currentUser.id, currentUser.email);
    setAppointments(list);
    setLoading(false);
  };

  const handleCancelAppointment = async (id: string) => {
    if (confirm('Are you sure you wish to cancel this appointment?')) {
      await dataStore.updateAppointmentStatus(id, 'Cancelled');
      await loadUserAppointments();
    }
  };

  const handleOpenReviewModal = (apt: Appointment) => {
    setSelectedAppointmentForReview(apt);
    setRating(5);
    setComment('');
    setReviewModalOpen(true);
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAppointmentForReview) return;

    setSubmittingReview(true);
    try {
      await dataStore.createReview({
        user_id: currentUser.id,
        appointment_id: selectedAppointmentForReview.id,
        barber_id: selectedAppointmentForReview.barber_id,
        barber_name: selectedAppointmentForReview.barber_name,
        customer_name: currentUser.full_name,
        rating,
        comment,
        status: 'approved', // Auto approve or pending
      });

      alert('Thank you! Your feedback has been published.');
      setReviewModalOpen(false);
    } catch (err: any) {
      alert(err.message || 'Failed to submit review.');
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#111111] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Profile Welcome Banner */}
        <div className="bg-[#1E1E1E] border border-[#3C3C3C] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] text-2xl font-serif font-bold">
              {currentUser.full_name.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl font-serif font-bold text-[#FFFFFF]">
                Welcome Back, {currentUser.full_name}
              </h1>
              <p className="text-xs text-[#CFCFCF] mt-0.5">
                {currentUser.email} • {currentUser.phone || 'Member Client'}
              </p>
            </div>
          </div>

          <button
            onClick={onOpenBooking}
            className="px-6 py-3 bg-[#D4AF37] hover:bg-[#c49f27] text-[#111111] font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all cursor-pointer flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Book New Appointment</span>
          </button>
        </div>

        {/* Appointments List Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-serif font-bold text-[#FFFFFF] flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#D4AF37]" />
            <span>My Reservations &amp; History</span>
          </h2>

          <button
            onClick={loadUserAppointments}
            className="px-3 py-1.5 bg-[#1E1E1E] hover:bg-[#2B2B2B] text-xs font-semibold text-[#CFCFCF] hover:text-[#D4AF37] rounded-xl border border-[#3C3C3C] flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh</span>
          </button>
        </div>

        {/* Appointments Table / List */}
        {loading ? (
          <div className="text-center py-12 text-xs text-[#CFCFCF]">Loading your appointments...</div>
        ) : appointments.length === 0 ? (
          <div className="bg-[#1E1E1E] rounded-2xl border border-[#3C3C3C] p-12 text-center space-y-4">
            <Scissors className="w-12 h-12 text-[#CFCFCF]/30 mx-auto" />
            <h3 className="text-lg font-serif font-bold text-[#FFFFFF]">No Bookings Found</h3>
            <p className="text-xs text-[#CFCFCF] max-w-sm mx-auto">
              You haven't scheduled any barbering appointments yet. Book your first cut with a master barber today!
            </p>
            <button
              onClick={onOpenBooking}
              className="px-6 py-2.5 bg-[#D4AF37] text-[#111111] text-xs font-bold rounded-xl"
            >
              Book First Cut
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {appointments.map((apt) => (
              <div
                key={apt.id}
                className="bg-[#1E1E1E] border border-[#3C3C3C] rounded-2xl p-6 space-y-4 shadow-lg flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-[#3C3C3C] pb-3">
                    <span className="font-mono text-xs font-bold text-[#D4AF37]">
                      Ref #{apt.booking_reference}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      apt.status === 'Confirmed' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40' :
                      apt.status === 'Completed' ? 'bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/30' :
                      'bg-rose-950 text-rose-300 border border-rose-500/30'
                    }`}>
                      {apt.status}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-lg font-serif font-bold text-[#FFFFFF]">{apt.service_name}</h3>
                    <p className="text-xs text-[#CFCFCF]">Master Barber: <span className="font-semibold text-[#FFFFFF]">{apt.barber_name}</span></p>
                  </div>

                  <div className="p-3 bg-[#2B2B2B] rounded-xl border border-[#3C3C3C] flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-1.5 text-[#D4AF37]">
                      <Calendar className="w-4 h-4" />
                      <span>{apt.appointment_date}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#FFFFFF]">
                      <Clock className="w-4 h-4 text-[#D4AF37]" />
                      <span>{apt.start_time}</span>
                    </div>
                    <span className="font-bold text-[#D4AF37]">${apt.service_price}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#3C3C3C] flex items-center justify-end gap-2">
                  {apt.status === 'Completed' && (
                    <button
                      onClick={() => handleOpenReviewModal(apt)}
                      className="px-3.5 py-1.5 bg-[#D4AF37]/20 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#111111] text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <Star className="w-3.5 h-3.5" />
                      <span>Leave Review</span>
                    </button>
                  )}

                  {apt.status === 'Confirmed' && (
                    <button
                      onClick={() => handleCancelAppointment(apt.id)}
                      className="px-3.5 py-1.5 bg-rose-950/80 hover:bg-rose-900 text-rose-300 text-xs font-bold rounded-lg border border-rose-500/30 transition-all cursor-pointer"
                    >
                      Cancel Booking
                    </button>
                  )}
                </div>

              </div>
            ))}
          </div>
        )}

        {/* REVIEW MODAL */}
        {reviewModalOpen && selectedAppointmentForReview && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111111]/85 backdrop-blur-md">
            <div className="w-full max-w-md bg-[#1E1E1E] border border-[#3C3C3C] rounded-3xl p-6 space-y-4">
              <h3 className="text-lg font-serif font-bold text-[#FFFFFF]">
                Review Barber: {selectedAppointmentForReview.barber_name}
              </h3>

              <form onSubmit={handleSubmitReview} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-[#CFCFCF] mb-1">Rating</label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="p-1 cursor-pointer"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= rating ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-[#3C3C3C]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#CFCFCF] mb-1">Your Feedback</label>
                  <textarea
                    rows={3}
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Describe your haircut and barbering experience..."
                    className="w-full bg-[#111111] border border-[#3C3C3C] focus:border-[#D4AF37] rounded-xl p-3 text-[#FFFFFF] outline-none resize-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setReviewModalOpen(false)}
                    className="px-4 py-2 text-[#CFCFCF] hover:text-[#FFFFFF]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submittingReview}
                    className="px-5 py-2 bg-[#D4AF37] text-[#111111] font-bold rounded-xl flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Review</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
