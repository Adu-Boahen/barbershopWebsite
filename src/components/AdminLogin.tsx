import React, { useState } from 'react';
import { ShieldCheck, Lock, Mail, ArrowLeft } from 'lucide-react';
import { UserProfile } from '../types';
import { dataStore } from '../lib/dataStore';

interface AdminLoginProps {
  onAdminLoginSuccess: (user: UserProfile) => void;
  onBackToSite: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({
  onAdminLoginSuccess,
  onBackToSite,
}) => {
  const [email, setEmail] = useState('admin@crownandrazor.com');
  const [password, setPassword] = useState('admin123');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      const adminUser: UserProfile = {
        id: 'admin-1',
        full_name: 'Master Barber Administrator',
        email,
        role: 'admin',
        created_at: new Date().toISOString(),
      };

      dataStore.setCurrentUser(adminUser);
      onAdminLoginSuccess(adminUser);
    } catch (err: any) {
      setErrorMsg(err.message || 'Invalid administrator credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#111111] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#1E1E1E] border border-[#3C3C3C] rounded-3xl p-8 shadow-2xl space-y-6">
        
        <button
          onClick={onBackToSite}
          className="inline-flex items-center gap-1.5 text-xs text-[#CFCFCF] hover:text-[#D4AF37] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Barbershop Lounge</span>
        </button>

        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] mx-auto">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-serif font-bold text-[#FFFFFF]">
            Admin Management Portal
          </h1>
          <p className="text-xs text-[#CFCFCF]">
            Authorized Crown &amp; Razor administration staff only.
          </p>
        </div>

        {errorMsg && (
          <div className="p-3 bg-rose-950/80 border border-rose-500/50 rounded-xl text-xs text-rose-200">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleAdminLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#CFCFCF] mb-1">Admin Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#CFCFCF]/50 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#111111] border border-[#3C3C3C] focus:border-[#D4AF37] rounded-xl pl-9 pr-3 py-2.5 text-xs text-[#FFFFFF] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#CFCFCF] mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#CFCFCF]/50 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#111111] border border-[#3C3C3C] focus:border-[#D4AF37] rounded-xl pl-9 pr-3 py-2.5 text-xs text-[#FFFFFF] outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#D4AF37] hover:bg-[#c49f27] text-[#111111] font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all cursor-pointer"
          >
            {loading ? 'Authenticating...' : 'Access Admin Console'}
          </button>
        </form>

        <div className="p-3 bg-[#111111] rounded-xl border border-[#3C3C3C] text-[11px] text-[#CFCFCF] font-mono text-center">
          Default Admin Login Pre-filled for instant testing.
        </div>

      </div>
    </div>
  );
};
