import React, { useState } from 'react';
import { X, Mail, Lock, User, Phone, LogIn, UserPlus } from 'lucide-react';
import { UserProfile } from '../types';
import { dataStore } from '../lib/dataStore';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      if (mode === 'signin') {
        const user = await dataStore.signIn(email, password);
        onLoginSuccess(user);
        onClose();
      } else {
        const user = await dataStore.signUp(email, password, fullName, phone);
        onLoginSuccess(user);
        onClose();
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Authentication failed. Please check your inputs.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111111]/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-[#1E1E1E] border border-[#3C3C3C] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#CFCFCF] hover:text-[#FFFFFF] rounded-full bg-[#111111] border border-[#3C3C3C] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-serif font-bold text-[#FFFFFF]">
            {mode === 'signin' ? 'Welcome Back' : 'Create Gentleman Account'}
          </h2>
          <p className="text-xs text-[#CFCFCF]">
            {mode === 'signin'
              ? 'Sign in to view your bookings and manage appointments.'
              : 'Register to unlock instant bookings and loyalty perks.'}
          </p>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="grid grid-cols-2 p-1 bg-[#111111] rounded-xl border border-[#3C3C3C]">
          <button
            onClick={() => { setMode('signin'); setErrorMsg(''); }}
            className={`py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              mode === 'signin' ? 'bg-[#D4AF37] text-[#111111] font-bold shadow-sm' : 'text-[#CFCFCF] hover:text-[#FFFFFF]'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => { setMode('signup'); setErrorMsg(''); }}
            className={`py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              mode === 'signup' ? 'bg-[#D4AF37] text-[#111111] font-bold shadow-sm' : 'text-[#CFCFCF] hover:text-[#FFFFFF]'
            }`}
          >
            Create Account
          </button>
        </div>

        {errorMsg && (
          <div className="p-3 bg-rose-950/80 border border-rose-500/50 rounded-xl text-xs text-rose-200">
            {errorMsg}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-[#CFCFCF] mb-1">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#CFCFCF]/50 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Kwame Mensah"
                    className="w-full bg-[#111111] border border-[#3C3C3C] focus:border-[#D4AF37] rounded-xl pl-9 pr-3 py-2.5 text-xs text-[#FFFFFF] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#CFCFCF] mb-1">Phone Number</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#CFCFCF]/50 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(555) 234-5678"
                    className="w-full bg-[#111111] border border-[#3C3C3C] focus:border-[#D4AF37] rounded-xl pl-9 pr-3 py-2.5 text-xs text-[#FFFFFF] outline-none"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#CFCFCF] mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#CFCFCF]/50 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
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
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#111111] border border-[#3C3C3C] focus:border-[#D4AF37] rounded-xl pl-9 pr-3 py-2.5 text-xs text-[#FFFFFF] outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#D4AF37] hover:bg-[#c49f27] text-[#111111] font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            {mode === 'signin' ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
            <span>{loading ? 'Processing...' : mode === 'signin' ? 'Sign In to Account' : 'Register Account'}</span>
          </button>
        </form>

        <div className="p-3 bg-[#111111] rounded-xl border border-[#3C3C3C] text-[11px] text-[#CFCFCF] text-center font-mono">
          Powered by Supabase Auth with Row Level Security.
        </div>

      </div>
    </div>
  );
};
