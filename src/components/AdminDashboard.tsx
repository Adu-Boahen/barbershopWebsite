import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Calendar,
  Scissors,
  Users,
  Star,
  Settings,
  DollarSign,
  CheckCircle,
  XCircle,
  Plus,
  Trash2,
  Edit,
  Search,
  Filter,
  RefreshCw,
  LogOut,
  ShieldCheck,
  Building,
} from 'lucide-react';
import {
  Appointment,
  Barber,
  Service,
  Review,
  ShopSettings,
  UserProfile,
  AppointmentStatus,
} from '../types';
import { dataStore } from '../lib/dataStore';

interface AdminDashboardProps {
  currentUser: UserProfile;
  onLogout: () => void;
  onBackToSite: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  currentUser,
  onLogout,
  onBackToSite,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'appointments' | 'services' | 'barbers' | 'customers' | 'reviews' | 'settings'>('overview');

  // Data state
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [barbers, setBarbers] = useState<Barber[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [settings, setSettings] = useState<ShopSettings | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Filters & Search
  const [aptSearch, setAptSearch] = useState('');
  const [aptStatusFilter, setAptStatusFilter] = useState<string>('All');

  // Modals for Service / Barber CRUD
  const [serviceModalOpen, setServiceModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  const [barberModalOpen, setBarberModalOpen] = useState(false);
  const [editingBarber, setEditingBarber] = useState<Barber | null>(null);

  useEffect(() => {
    loadAllAdminData();
  }, []);

  const loadAllAdminData = async () => {
    setLoading(true);
    const [aptsData, srvData, brbData, revData, stgData] = await Promise.all([
      dataStore.getAppointments(),
      dataStore.getAllServicesAdmin(),
      dataStore.getAllBarbersAdmin(),
      dataStore.getReviews(),
      dataStore.getShopSettings(),
    ]);

    setAppointments(aptsData);
    setServices(srvData);
    setBarbers(brbData);
    setReviews(revData);
    setSettings(stgData);
    setLoading(false);
  };

  // Appointment Status Manager
  const handleUpdateAptStatus = async (id: string, status: AppointmentStatus) => {
    await dataStore.updateAppointmentStatus(id, status);
    await loadAllAdminData();
  };

  // Service Save / Delete
  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;
    await dataStore.saveService(editingService);
    setServiceModalOpen(false);
    setEditingService(null);
    await loadAllAdminData();
  };

  const handleDeleteService = async (id: string) => {
    if (confirm('Delete this service?')) {
      await dataStore.deleteService(id);
      await loadAllAdminData();
    }
  };

  // Barber Save / Delete
  const handleSaveBarber = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBarber) return;
    await dataStore.saveBarber(editingBarber);
    setBarberModalOpen(false);
    setEditingBarber(null);
    await loadAllAdminData();
  };

  const handleDeleteBarber = async (id: string) => {
    if (confirm('Deactivate/Delete this barber profile?')) {
      await dataStore.deleteBarber(id);
      await loadAllAdminData();
    }
  };

  // Review Status Manager
  const handleReviewStatus = async (id: string, status: 'approved' | 'pending' | 'hidden') => {
    await dataStore.updateReviewStatus(id, status);
    await loadAllAdminData();
  };

  // Save Shop Settings
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    await dataStore.saveShopSettings(settings);
    alert('Shop settings updated successfully!');
  };

  // Compute Metrics
  const totalRevenue = appointments
    .filter(a => a.status === 'Completed' || a.status === 'Confirmed')
    .reduce((sum, a) => sum + (a.service_price || 0), 0);

  const todayStr = new Date().toISOString().split('T')[0];
  const todayAppointments = appointments.filter(a => a.appointment_date === todayStr);

  const filteredAppointments = appointments.filter(a => {
    const matchesSearch =
      a.customer_name.toLowerCase().includes(aptSearch.toLowerCase()) ||
      a.booking_reference.toLowerCase().includes(aptSearch.toLowerCase()) ||
      (a.barber_name && a.barber_name.toLowerCase().includes(aptSearch.toLowerCase()));
    const matchesStatus = aptStatusFilter === 'All' || a.status === aptStatusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-[#111111] text-[#FFFFFF] flex flex-col md:flex-row">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-[#1E1E1E] border-r border-[#3C3C3C] p-6 flex flex-col justify-between shrink-0">
        <div className="space-y-8">
          
          {/* Brand */}
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#D4AF37] flex items-center justify-center text-[#111111] font-bold">
                <Scissors className="w-4 h-4 rotate-45" />
              </div>
              <span className="font-serif font-bold text-base tracking-wider text-[#D4AF37]">
                ADMIN CONSOLE
              </span>
            </div>
            <p className="text-[11px] text-[#CFCFCF] font-mono">Crown &amp; Razor Control Panel</p>
          </div>

          {/* Nav Items */}
          <nav className="space-y-1.5 font-sans">
            {[
              { id: 'overview', label: 'Overview Metrics', icon: <LayoutDashboard className="w-4 h-4" /> },
              { id: 'appointments', label: 'Appointments', icon: <Calendar className="w-4 h-4" /> },
              { id: 'services', label: 'Services Menu', icon: <Scissors className="w-4 h-4" /> },
              { id: 'barbers', label: 'Master Barbers', icon: <Users className="w-4 h-4" /> },
              { id: 'reviews', label: 'Reviews Moderation', icon: <Star className="w-4 h-4" /> },
              { id: 'settings', label: 'Barbershop Settings', icon: <Settings className="w-4 h-4" /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30'
                    : 'text-[#CFCFCF] hover:bg-[#2B2B2B] hover:text-[#FFFFFF]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="pt-6 border-t border-[#3C3C3C] space-y-2">
          <button
            onClick={onBackToSite}
            className="w-full text-xs text-[#CFCFCF] hover:text-[#D4AF37] py-1.5 transition-colors flex items-center gap-2 cursor-pointer"
          >
            <Building className="w-3.5 h-3.5" />
            <span>View Public Lounge</span>
          </button>
          <button
            onClick={onLogout}
            className="w-full text-xs text-rose-400 hover:text-rose-300 py-1.5 transition-colors flex items-center gap-2 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out Admin</span>
          </button>
        </div>
      </aside>

      {/* Main Content View */}
      <main className="flex-1 p-6 sm:p-10 overflow-y-auto">
        
        {/* TOP BAR */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-[#3C3C3C]">
          <div>
            <h1 className="text-2xl font-serif font-bold text-[#FFFFFF] uppercase tracking-wide">
              {activeTab} Management
            </h1>
            <p className="text-xs text-[#CFCFCF] mt-0.5">
              Logged in as <span className="text-[#D4AF37] font-semibold">{currentUser.full_name}</span>
            </p>
          </div>

          <button
            onClick={loadAllAdminData}
            className="px-3.5 py-2 bg-[#1E1E1E] hover:bg-[#2B2B2B] border border-[#3C3C3C] text-xs font-semibold text-[#CFCFCF] hover:text-[#D4AF37] rounded-xl flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh Data</span>
          </button>
        </div>

        {/* 1. OVERVIEW METRICS TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-[#2B2B2B] p-6 rounded-2xl border border-[#3C3C3C] space-y-2">
                <span className="text-xs text-[#CFCFCF] font-medium uppercase tracking-wider">Total Revenue</span>
                <div className="text-3xl font-serif font-bold text-[#D4AF37]">${totalRevenue}</div>
                <p className="text-[11px] text-[#CFCFCF]/70">From confirmed &amp; completed bookings</p>
              </div>

              <div className="bg-[#2B2B2B] p-6 rounded-2xl border border-[#3C3C3C] space-y-2">
                <span className="text-xs text-[#CFCFCF] font-medium uppercase tracking-wider">Total Appointments</span>
                <div className="text-3xl font-serif font-bold text-[#FFFFFF]">{appointments.length}</div>
                <p className="text-[11px] text-[#CFCFCF]/70">{todayAppointments.length} scheduled for today</p>
              </div>

              <div className="bg-[#2B2B2B] p-6 rounded-2xl border border-[#3C3C3C] space-y-2">
                <span className="text-xs text-[#CFCFCF] font-medium uppercase tracking-wider">Master Barbers</span>
                <div className="text-3xl font-serif font-bold text-[#FFFFFF]">{barbers.length}</div>
                <p className="text-[11px] text-[#CFCFCF]/70">{barbers.filter(b => b.is_active).length} active roster</p>
              </div>

              <div className="bg-[#2B2B2B] p-6 rounded-2xl border border-[#3C3C3C] space-y-2">
                <span className="text-xs text-[#CFCFCF] font-medium uppercase tracking-wider">Active Services</span>
                <div className="text-3xl font-serif font-bold text-[#FFFFFF]">{services.length}</div>
                <p className="text-[11px] text-[#CFCFCF]/70">{services.filter(s => s.is_active).length} active haircuts</p>
              </div>
            </div>

            {/* Today's Appointments Table */}
            <div className="bg-[#2B2B2B] rounded-2xl border border-[#3C3C3C] p-6 space-y-4">
              <h3 className="text-base font-serif font-bold text-[#FFFFFF]">
                Today's Scheduled Appointments ({todayAppointments.length})
              </h3>
              {todayAppointments.length === 0 ? (
                <p className="text-xs text-[#CFCFCF]/60 italic">No appointments scheduled for today yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[#3C3C3C] text-[#CFCFCF] uppercase text-[10px]">
                      <tr>
                        <th className="py-3 px-2">Ref</th>
                        <th className="py-3 px-2">Customer</th>
                        <th className="py-3 px-2">Barber</th>
                        <th className="py-3 px-2">Service</th>
                        <th className="py-3 px-2">Time</th>
                        <th className="py-3 px-2">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#3C3C3C]">
                      {todayAppointments.map(apt => (
                        <tr key={apt.id} className="hover:bg-[#1E1E1E]">
                          <td className="py-3 px-2 font-mono text-[#D4AF37]">{apt.booking_reference}</td>
                          <td className="py-3 px-2 font-bold">{apt.customer_name}</td>
                          <td className="py-3 px-2 text-[#CFCFCF]">{apt.barber_name}</td>
                          <td className="py-3 px-2 text-[#CFCFCF]">{apt.service_name}</td>
                          <td className="py-3 px-2 font-mono text-[#D4AF37]">{apt.start_time}</td>
                          <td className="py-3 px-2">
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#D4AF37]/10 text-[#D4AF37]">
                              {apt.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 2. APPOINTMENT MANAGEMENT TAB */}
        {activeTab === 'appointments' && (
          <div className="space-y-6">
            
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-[#2B2B2B] p-4 rounded-2xl border border-[#3C3C3C]">
              <div className="relative flex-1 max-w-xs">
                <Search className="w-4 h-4 text-[#CFCFCF] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search customer name or reference..."
                  value={aptSearch}
                  onChange={(e) => setAptSearch(e.target.value)}
                  className="w-full bg-[#111111] border border-[#3C3C3C] focus:border-[#D4AF37] rounded-xl pl-9 pr-3 py-2 text-xs text-[#FFFFFF] outline-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-[#CFCFCF]">Filter Status:</span>
                <select
                  value={aptStatusFilter}
                  onChange={(e) => setAptStatusFilter(e.target.value)}
                  className="bg-[#111111] border border-[#3C3C3C] text-xs text-[#D4AF37] p-2 rounded-xl outline-none"
                >
                  <option value="All">All Statuses</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                  <option value="No-show">No-show</option>
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="bg-[#2B2B2B] rounded-2xl border border-[#3C3C3C] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#111111] border-b border-[#3C3C3C] text-[#CFCFCF] uppercase text-[10px]">
                    <tr>
                      <th className="py-3 px-4">Ref ID</th>
                      <th className="py-3 px-4">Customer</th>
                      <th className="py-3 px-4">Barber</th>
                      <th className="py-3 px-4">Service</th>
                      <th className="py-3 px-4">Date &amp; Time</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#3C3C3C]">
                    {filteredAppointments.map(apt => (
                      <tr key={apt.id} className="hover:bg-[#1E1E1E]">
                        <td className="py-3 px-4 font-mono font-bold text-[#D4AF37]">{apt.booking_reference}</td>
                        <td className="py-3 px-4 font-bold text-[#FFFFFF]">
                          {apt.customer_name}
                          <span className="block text-[10px] text-[#CFCFCF]/70 font-normal">{apt.customer_phone}</span>
                        </td>
                        <td className="py-3 px-4 text-[#FFFFFF]">{apt.barber_name}</td>
                        <td className="py-3 px-4 text-[#CFCFCF]">
                          {apt.service_name} (${apt.service_price})
                        </td>
                        <td className="py-3 px-4 font-mono text-[#D4AF37]">
                          {apt.appointment_date} @ {apt.start_time}
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            apt.status === 'Confirmed' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40' :
                            apt.status === 'Completed' ? 'bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/30' :
                            'bg-rose-950 text-rose-300 border border-rose-500/30'
                          }`}>
                            {apt.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right space-x-1">
                          {apt.status !== 'Completed' && (
                            <button
                              onClick={() => handleUpdateAptStatus(apt.id, 'Completed')}
                              className="px-2 py-1 bg-[#D4AF37]/20 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#111111] rounded-md text-[10px] font-bold transition-all cursor-pointer"
                              title="Mark Completed"
                            >
                              Complete
                            </button>
                          )}
                          {apt.status !== 'Cancelled' && (
                            <button
                              onClick={() => handleUpdateAptStatus(apt.id, 'Cancelled')}
                              className="px-2 py-1 bg-rose-950 text-rose-300 hover:bg-rose-900 rounded-md text-[10px] font-bold transition-all cursor-pointer"
                              title="Cancel Appointment"
                            >
                              Cancel
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* 3. SERVICES MANAGEMENT TAB */}
        {activeTab === 'services' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-serif font-bold text-[#FFFFFF]">Services Catalog</h2>
              <button
                onClick={() => {
                  setEditingService({
                    id: `service-${Date.now()}`,
                    name: '',
                    description: '',
                    category: 'Haircut',
                    price: 45,
                    duration: 45,
                    image_url: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=600&q=80',
                    is_active: true,
                    created_at: new Date().toISOString(),
                  });
                  setServiceModalOpen(true);
                }}
                className="px-4 py-2 bg-[#D4AF37] text-[#111111] font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Service</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map(srv => (
                <div key={srv.id} className="bg-[#2B2B2B] border border-[#3C3C3C] rounded-2xl p-5 space-y-4 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-0.5 rounded-md">
                        {srv.category}
                      </span>
                      <span className="text-base font-extrabold text-[#FFFFFF]">${srv.price}</span>
                    </div>
                    <h3 className="font-serif font-bold text-[#FFFFFF] text-lg">{srv.name}</h3>
                    <p className="text-xs text-[#CFCFCF] line-clamp-2">{srv.description}</p>
                    <span className="text-xs font-mono text-[#CFCFCF]/70 block">{srv.duration} mins duration</span>
                  </div>

                  <div className="pt-3 border-t border-[#3C3C3C] flex items-center justify-end gap-2">
                    <button
                      onClick={() => {
                        setEditingService(srv);
                        setServiceModalOpen(true);
                      }}
                      className="p-2 bg-[#111111] text-[#CFCFCF] hover:text-[#D4AF37] rounded-lg cursor-pointer"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteService(srv.id)}
                      className="p-2 bg-rose-950 text-rose-400 hover:bg-rose-900 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. BARBERS MANAGEMENT TAB */}
        {activeTab === 'barbers' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-serif font-bold text-[#FFFFFF]">Barber Roster</h2>
              <button
                onClick={() => {
                  setEditingBarber({
                    id: `barber-${Date.now()}`,
                    name: '',
                    specialty: 'Master Haircut & Fade',
                    experience: 5,
                    rating: 5.0,
                    review_count: 0,
                    bio: '',
                    image_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
                    is_active: true,
                    created_at: new Date().toISOString(),
                  });
                  setBarberModalOpen(true);
                }}
                className="px-4 py-2 bg-[#D4AF37] text-[#111111] font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Barber</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {barbers.map(brb => (
                <div key={brb.id} className="bg-[#2B2B2B] border border-[#3C3C3C] rounded-2xl p-5 space-y-4 flex flex-col justify-between">
                  <div className="flex items-center gap-4">
                    <img
                      src={brb.image_url}
                      alt={brb.name}
                      className="w-16 h-16 rounded-xl object-cover border border-[#D4AF37]/30"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h3 className="font-serif font-bold text-[#FFFFFF] text-base">{brb.name}</h3>
                      <p className="text-xs text-[#D4AF37] font-medium">{brb.specialty}</p>
                      <span className="text-[11px] text-[#CFCFCF]">{brb.experience} yrs exp • {brb.rating} ★</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#3C3C3C] flex items-center justify-end gap-2">
                    <button
                      onClick={() => {
                        setEditingBarber(brb);
                        setBarberModalOpen(true);
                      }}
                      className="p-2 bg-[#111111] text-[#CFCFCF] hover:text-[#D4AF37] rounded-lg cursor-pointer"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteBarber(brb.id)}
                      className="p-2 bg-rose-950 text-rose-400 hover:bg-rose-900 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. REVIEWS MODERATION TAB */}
        {activeTab === 'reviews' && (
          <div className="space-y-6">
            <h2 className="text-lg font-serif font-bold text-[#FFFFFF]">Client Reviews Moderation</h2>
            <div className="bg-[#2B2B2B] rounded-2xl border border-[#3C3C3C] p-6 space-y-4">
              {reviews.map(rev => (
                <div key={rev.id} className="p-4 bg-[#111111] rounded-xl border border-[#3C3C3C] flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#FFFFFF] text-xs">{rev.customer_name}</span>
                      <span className="text-[#D4AF37] text-xs font-bold">{rev.rating} ★</span>
                    </div>
                    <p className="text-xs text-[#CFCFCF] italic">"{rev.comment}"</p>
                    <span className="text-[10px] text-[#CFCFCF]/70">Barber: {rev.barber_name}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleReviewStatus(rev.id, 'approved')}
                      className="px-3 py-1 bg-emerald-950 text-emerald-300 border border-emerald-500/40 text-xs font-bold rounded-lg cursor-pointer"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleReviewStatus(rev.id, 'hidden')}
                      className="px-3 py-1 bg-[#1E1E1E] text-[#CFCFCF] text-xs font-bold rounded-lg cursor-pointer"
                    >
                      Hide
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. SETTINGS TAB */}
        {activeTab === 'settings' && settings && (
          <div className="max-w-2xl bg-[#2B2B2B] p-6 sm:p-8 rounded-3xl border border-[#3C3C3C] space-y-6">
            <h2 className="text-xl font-serif font-bold text-[#FFFFFF]">Barbershop Lounge Settings</h2>
            
            <form onSubmit={handleSaveSettings} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-[#CFCFCF] mb-1">Barbershop Name</label>
                <input
                  type="text"
                  value={settings.shop_name}
                  onChange={(e) => setSettings({ ...settings, shop_name: e.target.value })}
                  className="w-full bg-[#111111] border border-[#3C3C3C] rounded-xl p-2.5 text-[#FFFFFF] outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#CFCFCF] mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={settings.phone}
                    onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                    className="w-full bg-[#111111] border border-[#3C3C3C] rounded-xl p-2.5 text-[#FFFFFF] outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#CFCFCF] mb-1">Email Address</label>
                  <input
                    type="email"
                    value={settings.email}
                    onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                    className="w-full bg-[#111111] border border-[#3C3C3C] rounded-xl p-2.5 text-[#FFFFFF] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#CFCFCF] mb-1">Street Address</label>
                <input
                  type="text"
                  value={settings.address}
                  onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                  className="w-full bg-[#111111] border border-[#3C3C3C] rounded-xl p-2.5 text-[#FFFFFF] outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#CFCFCF] mb-1">Cancellation Policy</label>
                <textarea
                  rows={2}
                  value={settings.cancellation_policy}
                  onChange={(e) => setSettings({ ...settings, cancellation_policy: e.target.value })}
                  className="w-full bg-[#111111] border border-[#3C3C3C] rounded-xl p-2.5 text-[#FFFFFF] outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3 bg-[#D4AF37] text-[#111111] font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer"
              >
                Save Settings
              </button>
            </form>
          </div>
        )}

        {/* MODAL: EDIT SERVICE */}
        {serviceModalOpen && editingService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111111]/85 backdrop-blur-md">
            <div className="w-full max-w-md bg-[#1E1E1E] border border-[#3C3C3C] rounded-3xl p-6 space-y-4">
              <h3 className="text-lg font-serif font-bold text-[#FFFFFF]">
                {editingService.name ? 'Edit Service' : 'Add New Service'}
              </h3>
              <form onSubmit={handleSaveService} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-[#CFCFCF] mb-1">Service Name</label>
                  <input
                    type="text"
                    required
                    value={editingService.name}
                    onChange={(e) => setEditingService({ ...editingService, name: e.target.value })}
                    className="w-full bg-[#111111] border border-[#3C3C3C] rounded-xl p-2.5 text-[#FFFFFF] outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold text-[#CFCFCF] mb-1">Price ($)</label>
                    <input
                      type="number"
                      required
                      value={editingService.price}
                      onChange={(e) => setEditingService({ ...editingService, price: Number(e.target.value) })}
                      className="w-full bg-[#111111] border border-[#3C3C3C] rounded-xl p-2.5 text-[#FFFFFF] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#CFCFCF] mb-1">Duration (Mins)</label>
                    <input
                      type="number"
                      required
                      value={editingService.duration}
                      onChange={(e) => setEditingService({ ...editingService, duration: Number(e.target.value) })}
                      className="w-full bg-[#111111] border border-[#3C3C3C] rounded-xl p-2.5 text-[#FFFFFF] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#CFCFCF] mb-1">Category</label>
                  <select
                    value={editingService.category}
                    onChange={(e) => setEditingService({ ...editingService, category: e.target.value as any })}
                    className="w-full bg-[#111111] border border-[#3C3C3C] text-[#D4AF37] rounded-xl p-2.5 outline-none"
                  >
                    <option value="Haircut">Haircut</option>
                    <option value="Fade">Fade</option>
                    <option value="Beard">Beard</option>
                    <option value="Combo">Combo</option>
                    <option value="Kids">Kids</option>
                    <option value="Luxury">Luxury</option>
                    <option value="Styling">Styling</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-[#CFCFCF] mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={editingService.description}
                    onChange={(e) => setEditingService({ ...editingService, description: e.target.value })}
                    className="w-full bg-[#111111] border border-[#3C3C3C] rounded-xl p-2.5 text-[#FFFFFF] outline-none resize-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setServiceModalOpen(false)}
                    className="px-4 py-2 text-[#CFCFCF] hover:text-[#FFFFFF]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#D4AF37] text-[#111111] font-bold rounded-xl"
                  >
                    Save Service
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* MODAL: EDIT BARBER */}
        {barberModalOpen && editingBarber && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111111]/85 backdrop-blur-md">
            <div className="w-full max-w-md bg-[#1E1E1E] border border-[#3C3C3C] rounded-3xl p-6 space-y-4">
              <h3 className="text-lg font-serif font-bold text-[#FFFFFF]">
                {editingBarber.name ? 'Edit Barber Profile' : 'Add New Barber'}
              </h3>
              <form onSubmit={handleSaveBarber} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-[#CFCFCF] mb-1">Barber Name</label>
                  <input
                    type="text"
                    required
                    value={editingBarber.name}
                    onChange={(e) => setEditingBarber({ ...editingBarber, name: e.target.value })}
                    className="w-full bg-[#111111] border border-[#3C3C3C] rounded-xl p-2.5 text-[#FFFFFF] outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#CFCFCF] mb-1">Specialty</label>
                  <input
                    type="text"
                    required
                    value={editingBarber.specialty}
                    onChange={(e) => setEditingBarber({ ...editingBarber, specialty: e.target.value })}
                    className="w-full bg-[#111111] border border-[#3C3C3C] rounded-xl p-2.5 text-[#FFFFFF] outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold text-[#CFCFCF] mb-1">Experience (Yrs)</label>
                    <input
                      type="number"
                      required
                      value={editingBarber.experience}
                      onChange={(e) => setEditingBarber({ ...editingBarber, experience: Number(e.target.value) })}
                      className="w-full bg-[#111111] border border-[#3C3C3C] rounded-xl p-2.5 text-[#FFFFFF] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#CFCFCF] mb-1">Rating</label>
                    <input
                      type="number"
                      step="0.1"
                      value={editingBarber.rating}
                      onChange={(e) => setEditingBarber({ ...editingBarber, rating: Number(e.target.value) })}
                      className="w-full bg-[#111111] border border-[#3C3C3C] rounded-xl p-2.5 text-[#FFFFFF] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#CFCFCF] mb-1">Biography</label>
                  <textarea
                    rows={2}
                    value={editingBarber.bio}
                    onChange={(e) => setEditingBarber({ ...editingBarber, bio: e.target.value })}
                    className="w-full bg-[#111111] border border-[#3C3C3C] rounded-xl p-2.5 text-[#FFFFFF] outline-none resize-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setBarberModalOpen(false)}
                    className="px-4 py-2 text-[#CFCFCF] hover:text-[#FFFFFF]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#D4AF37] text-[#111111] font-bold rounded-xl"
                  >
                    Save Barber
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};
