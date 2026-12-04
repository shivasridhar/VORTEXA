import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Info, User, Calendar, Phone, CreditCard, Lock, ShieldCheck } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Header } from '../../components/layout/Header';

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    dob: '',
    phone: '',
    aadhaar: '',
    pin: '',
    confirmPin: '',
  });
  const [loading, setLoading] = useState(false);

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/aadhaar');
    }, 800);
  };

  const updateField = (key: keyof typeof form, val: string) => {
    setForm((f) => ({ ...f, [key]: val }));
  };

  return (
    <div className="flex-1 flex flex-col bg-gradient-to-b from-[#DDF82A] to-[#FAFDF2] h-full overflow-hidden">
      <Header
        title="Create HealthID"
        subtitle="Register your Digital Health Twin"
        showBack
        backHref="/login"
      />

      <div className="flex-1 overflow-y-auto px-5 pb-8 flex flex-col gap-5">
        {/* Info Banner */}
        <div className="flex gap-2.5 bg-blue-500/10 border border-blue-500/20 rounded-xl p-3.5 items-start">
          <Info size={18} className="text-primary shrink-0 mt-0.5" />
          <p className="text-xs font-semibold text-primary leading-normal text-left">
            Your HealthID is a unique national identifier linked to your Aadhaar. This is permanent and cannot be changed.
          </p>
        </div>

        <form onSubmit={handleContinue} className="flex flex-col gap-5">
          {/* Personal Info */}
          <div className="flex flex-col gap-3.5">
            <h3 className="text-[10px] font-bold text-dark-text-secondary uppercase tracking-widest text-left">
              Personal Information
            </h3>

            {/* Name */}
            <div className="flex flex-col gap-1.5 text-left">
              <label className="text-xs font-semibold text-dark-text-secondary">Full Name</label>
              <div className="flex items-center bg-dark-surface border border-dark-border rounded-xl px-3.5 h-12 focus-within:border-primary transition-colors">
                <User size={17} className="text-dark-text-muted mr-2.5 shrink-0" />
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="As per Aadhaar"
                  className="flex-1 bg-transparent border-none text-dark-text text-sm font-semibold placeholder-dark-text-muted focus:outline-none"
                  required
                />
              </div>
            </div>

            {/* DOB */}
            <div className="flex flex-col gap-1.5 text-left">
              <label className="text-xs font-semibold text-dark-text-secondary">Date of Birth</label>
              <div className="flex items-center bg-dark-surface border border-dark-border rounded-xl px-3.5 h-12 focus-within:border-primary transition-colors">
                <Calendar size={17} className="text-dark-text-muted mr-2.5 shrink-0" />
                <input
                  type="text"
                  value={form.dob}
                  onChange={(e) => updateField('dob', e.target.value)}
                  placeholder="DD/MM/YYYY"
                  className="flex-1 bg-transparent border-none text-dark-text text-sm font-semibold placeholder-dark-text-muted focus:outline-none"
                  required
                />
              </div>
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-1.5 text-left">
              <label className="text-xs font-semibold text-dark-text-secondary">Mobile Number</label>
              <div className="flex items-center bg-dark-surface border border-dark-border rounded-xl px-3.5 h-12 focus-within:border-primary transition-colors">
                <Phone size={17} className="text-dark-text-muted mr-2.5 shrink-0" />
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="+91 XXXXX XXXXX"
                  className="flex-1 bg-transparent border-none text-dark-text text-sm font-semibold placeholder-dark-text-muted focus:outline-none"
                  required
                />
              </div>
            </div>
          </div>

          {/* Aadhaar Info */}
          <div className="flex flex-col gap-3.5">
            <h3 className="text-[10px] font-bold text-dark-text-secondary uppercase tracking-widest text-left">
              Aadhaar Verification
            </h3>

            <div className="flex flex-col gap-1.5 text-left">
              <label className="text-xs font-semibold text-dark-text-secondary">Aadhaar Number</label>
              <div className="flex items-center bg-dark-surface border border-dark-border rounded-xl px-3.5 h-12 focus-within:border-primary transition-colors">
                <CreditCard size={17} className="text-dark-text-muted mr-2.5 shrink-0" />
                <input
                  type="text"
                  value={form.aadhaar}
                  onChange={(e) => updateField('aadhaar', e.target.value.replace(/\D/g, '').slice(0, 12))}
                  placeholder="XXXX XXXX XXXX"
                  className="flex-1 bg-transparent border-none text-dark-text text-sm font-semibold placeholder-dark-text-muted focus:outline-none tracking-wider"
                  required
                />
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-[10px] text-success font-semibold text-left mt-[-4px]">
              <ShieldCheck size={13} className="shrink-0" />
              <span>Your Aadhaar is masked and never stored. Used only for one-time KYC.</span>
            </div>
          </div>

          {/* PIN Setup */}
          <div className="flex flex-col gap-3.5">
            <h3 className="text-[10px] font-bold text-dark-text-secondary uppercase tracking-widest text-left">
              Security PIN
            </h3>

            {/* Create PIN */}
            <div className="flex flex-col gap-1.5 text-left">
              <label className="text-xs font-semibold text-dark-text-secondary">Create PIN</label>
              <div className="flex items-center bg-dark-surface border border-dark-border rounded-xl px-3.5 h-12 focus-within:border-primary transition-colors">
                <Lock size={17} className="text-dark-text-muted mr-2.5 shrink-0" />
                <input
                  type="password"
                  value={form.pin}
                  onChange={(e) => updateField('pin', e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="6-digit PIN"
                  className="flex-1 bg-transparent border-none text-dark-text text-sm font-semibold placeholder-dark-text-muted focus:outline-none tracking-widest"
                  required
                />
              </div>
            </div>

            {/* Confirm PIN */}
            <div className="flex flex-col gap-1.5 text-left">
              <label className="text-xs font-semibold text-dark-text-secondary">Confirm PIN</label>
              <div className="flex items-center bg-dark-surface border border-dark-border rounded-xl px-3.5 h-12 focus-within:border-primary transition-colors">
                <Lock size={17} className="text-dark-text-muted mr-2.5 shrink-0" />
                <input
                  type="password"
                  value={form.confirmPin}
                  onChange={(e) => updateField('confirmPin', e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="Re-enter PIN"
                  className="flex-1 bg-transparent border-none text-dark-text text-sm font-semibold placeholder-dark-text-muted focus:outline-none tracking-widest"
                  required
                />
              </div>
            </div>
          </div>

          {/* Continue button */}
          <Button
            type="submit"
            label="Continue to Aadhaar OTP"
            loading={loading}
            fullWidth
            size="lg"
            className="mt-2"
          />

          <button
            type="button"
            onClick={() => navigate('/login')}
            className="text-center text-xs font-semibold text-dark-text-secondary hover:text-dark-text cursor-pointer py-1"
          >
            Already have HealthID? <span className="text-primary font-bold">Sign In</span>
          </button>
        </form>
      </div>
    </div>
  );
}
