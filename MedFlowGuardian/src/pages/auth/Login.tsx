import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, ShieldCheck, Lock, SquareUser, Eye, EyeOff, Fingerprint } from 'lucide-react';
import { Button } from '../../components/ui/Button';

export default function Login() {
  const navigate = useNavigate();
  const [healthId, setHealthId] = useState('');
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/dashboard');
    }, 1500);
  };

  const handleBiometric = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <div className="flex-1 flex flex-col justify-center px-6 py-12 bg-gradient-to-b from-[#DDF82A] to-[#FAFDF2] relative min-h-full overflow-y-auto">
      {/* Logo Area */}
      <div className="flex flex-col items-center gap-2 mb-8 select-none">
        <div className="w-16 h-16 rounded-[22px] bg-gradient-to-br from-primary to-primary-light flex items-center justify-center shadow-lg shadow-primary/30 transform hover:scale-105 transition-transform duration-300">
          <Activity size={32} className="text-white" />
        </div>
        <h1 className="text-2xl font-extrabold text-dark-text tracking-tight font-display mt-2">
          MedFlow Guardian
        </h1>
        <p className="text-xs text-dark-text-secondary font-bold tracking-widest uppercase">
          Your Digital Health Twin
        </p>
      </div>

      {/* Login Card */}
      <form
        onSubmit={handleLogin}
        className="bg-dark-surface rounded-[24px] p-6 border border-dark-border shadow-xs flex flex-col gap-4"
      >
        <div>
          <h2 className="text-xl font-bold tracking-tight text-dark-text">Welcome Back</h2>
          <p className="text-xs text-dark-text-secondary mt-1">Sign in to your health sovereignty account</p>
        </div>

        {/* Health ID field */}
        <div className="flex flex-col gap-1.5 text-left">
          <label className="text-[10px] font-bold text-dark-text-secondary uppercase tracking-wider">
            HealthID
          </label>
          <div className="flex items-center bg-dark-surface2 border border-dark-border rounded-xl px-3.5 h-12 focus-within:border-primary transition-colors">
            <SquareUser size={18} className="text-dark-text-muted mr-2.5 shrink-0" />
            <input
              type="text"
              value={healthId}
              onChange={(e) => setHealthId(e.target.value.toUpperCase())}
              placeholder="MFG-2026-IN-084521"
              className="flex-1 bg-transparent border-none text-dark-text text-sm font-semibold placeholder-dark-text-muted focus:outline-none uppercase"
              required
            />
          </div>
        </div>

        {/* PIN field */}
        <div className="flex flex-col gap-1.5 text-left">
          <label className="text-[10px] font-bold text-dark-text-secondary uppercase tracking-wider">
            Security PIN
          </label>
          <div className="flex items-center bg-dark-surface2 border border-dark-border rounded-xl px-3.5 h-12 focus-within:border-primary transition-colors">
            <Lock size={18} className="text-dark-text-muted mr-2.5 shrink-0" />
            <input
              type={showPin ? 'text' : 'password'}
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="6-digit PIN"
              className="flex-1 bg-transparent border-none text-dark-text text-sm font-semibold placeholder-dark-text-muted focus:outline-none tracking-widest"
              required
            />
            <button
              type="button"
              onClick={() => setShowPin(!showPin)}
              className="p-1 text-dark-text-muted hover:text-dark-text cursor-pointer shrink-0"
            >
              {showPin ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Biometrics & Forgot */}
        <div className="flex items-center justify-between text-xs font-semibold py-1">
          <button
            type="button"
            onClick={handleBiometric}
            className="flex items-center gap-1.5 text-primary hover:text-primary-dark cursor-pointer transition-colors"
          >
            <Fingerprint size={18} />
            <span>Use Biometrics</span>
          </button>
          <button type="button" className="text-dark-text-muted hover:text-dark-text cursor-pointer">
            Forgot PIN?
          </button>
        </div>

        {/* Sign In Button */}
        <Button
          type="submit"
          label="Sign In to Health Twin"
          loading={loading}
          fullWidth
          size="lg"
          className="mt-1"
        />

        {/* Divider */}
        <div className="flex items-center gap-3 py-1 select-none">
          <div className="flex-1 h-[1px] bg-dark-border" />
          <span className="text-xs text-dark-text-muted font-medium">or</span>
          <div className="flex-1 h-[1px] bg-dark-border" />
        </div>

        {/* Sign Up Link */}
        <button
          type="button"
          onClick={() => navigate('/signup')}
          className="text-center text-xs font-semibold text-dark-text-secondary hover:text-dark-text cursor-pointer py-1"
        >
          New patient? <span className="text-primary font-bold">Create HealthID</span>
        </button>
      </form>

      {/* Security Note */}
      <div className="flex items-center justify-center gap-1.5 text-[10px] text-dark-text-muted mt-8 select-none font-medium">
        <ShieldCheck size={13} className="text-success shrink-0" />
        <span>256-bit encrypted · HIPAA compliant · Aadhaar verified</span>
      </div>
    </div>
  );
}
