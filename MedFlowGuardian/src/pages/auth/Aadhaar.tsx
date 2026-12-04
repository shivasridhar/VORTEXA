import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Smartphone, Lightbulb, RefreshCw, Check } from 'lucide-react';
import { Header } from '../../components/layout/Header';

export default function Aadhaar() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [step, setStep] = useState<'input' | 'verifying' | 'success'>('input');
  const [timer, setTimer] = useState(30);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (timer > 0 && step === 'input') {
      const t = setTimeout(() => setTimer((v) => v - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [timer, step]);

  const handleOtp = (val: string, idx: number) => {
    const numericVal = val.replace(/\D/g, '');
    if (!numericVal && val) return; // Keep only digits

    const next = [...otp];
    next[idx] = numericVal;
    setOtp(next);

    // Auto-focus next input
    if (numericVal && idx < 5) {
      inputRefs.current[idx + 1]?.focus();
    }

    // Trigger verification if complete
    if (next.every((d) => d !== '') && numericVal) {
      handleVerify(next.join(''));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, idx: number) => {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    }
  };

  const handleVerify = (code: string) => {
    setStep('verifying');
    setTimeout(() => {
      setStep('success');
      setTimeout(() => navigate('/health-id'), 2000);
    }, 2000);
  };

  const handleResend = () => {
    setTimer(30);
    setOtp(['', '', '', '', '', '']);
    inputRefs.current[0]?.focus();
  };

  return (
    <div className="flex-1 flex flex-col bg-gradient-to-b from-[#DDF82A] to-[#FAFDF2] h-full overflow-hidden">
      <Header
        title="Aadhaar Verification"
        subtitle="Step 3 of 4"
        showBack
        backHref="/signup"
      />

      <div className="flex-1 px-6 pt-5 flex flex-col items-center gap-6 overflow-y-auto">
        {/* Phone Display Card */}
        <div className="flex items-center gap-3 bg-dark-surface border border-dark-border rounded-xl px-5 py-3.5 w-full text-left">
          <Smartphone size={20} className="text-primary shrink-0" />
          <span className="text-xs font-semibold text-dark-text-secondary flex-1">OTP sent to</span>
          <span className="text-sm font-bold text-dark-text font-mono tracking-wide">+91 98765 XXXXX</span>
        </div>

        {step !== 'success' ? (
          <div className="w-full flex flex-col gap-6">
            <h3 className="text-base font-bold text-dark-text text-left">Enter 6-digit OTP</h3>

            {/* OTP Inputs */}
            <div className="flex justify-between gap-2.5">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => { inputRefs.current[idx] = el; }}
                  type="text"
                  pattern="[0-9]*"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtp(e.target.value, idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`w-11 h-14 rounded-xl border-2 text-center text-xl font-extrabold text-dark-text font-mono focus:outline-none transition-all ${
                    digit
                      ? 'bg-blue-500/5 border-primary shadow-xs'
                      : 'bg-dark-surface border-dark-border focus:border-primary-light'
                  }`}
                />
              ))}
            </div>

            {/* Timer / Resend */}
            <div className="flex justify-center text-sm font-semibold select-none">
              {timer > 0 ? (
                <p className="text-dark-text-secondary">
                  Resend OTP in <span className="text-primary font-bold">{timer}s</span>
                </p>
              ) : (
                <button
                  type="button"
                  onClick={handleResend}
                  className="text-primary font-bold hover:underline cursor-pointer"
                >
                  Resend OTP
                </button>
              )}
            </div>

            {/* Demo Note */}
            <div className="flex items-start gap-2.5 bg-warning/10 border border-warning/20 rounded-xl p-3.5 text-left">
              <Lightbulb size={16} className="text-warning shrink-0 mt-0.5" />
              <p className="text-xs font-semibold text-warning leading-normal">
                Demo mode: Enter any 6 digits to verify
              </p>
            </div>

            {/* Verifying Loader */}
            {step === 'verifying' && (
              <div className="flex flex-col items-center gap-2 mt-4 animate-pulse">
                <RefreshCw size={24} className="text-primary animate-spin" />
                <p className="text-xs font-semibold text-dark-text-secondary">Verifying with UIDAI...</p>
              </div>
            )}
          </div>
        ) : (
          /* Success Animation */
          <div className="flex flex-col items-center gap-4 py-8 animate-fade-in">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-success to-success-dark flex items-center justify-center shadow-lg shadow-success/30 transform scale-110 duration-500 transition-all">
              <Check size={44} className="text-white" />
            </div>
            <h2 className="text-2xl font-extrabold text-dark-text mt-2 font-display">Identity Verified!</h2>
            <p className="text-sm font-semibold text-dark-text-secondary text-center leading-relaxed max-w-xs">
              Aadhaar KYC successful. Generating your HealthID...
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
