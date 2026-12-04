import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Activity, ShieldCheck, Lock, Users, Share2, ArrowRight } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { MOCK_PATIENT } from '../../constants/mockData';

export default function HealthID() {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    // Standard web copy action
    navigator.clipboard.writeText(`My MedFlow Guardian HealthID: ${MOCK_PATIENT.healthId}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleEnterTwin = () => {
    navigate('/dashboard');
  };

  return (
    <div className="flex-1 flex flex-col justify-between bg-gradient-to-b from-[#DDF82A] to-[#FAFDF2] relative min-h-full overflow-y-auto px-6 py-8 select-none">
      <div className="flex-1 flex flex-col items-center gap-5 pt-8">
        {/* Celebration Star Icon */}
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center shadow-lg shadow-primary/30 transform hover:scale-105 transition-transform duration-300">
          <Star size={32} className="text-white fill-white" />
        </div>

        <div className="text-center">
          <p className="text-sm font-semibold text-dark-text-secondary">Welcome to</p>
          <h2 className="text-3xl font-extrabold text-dark-text font-display mt-0.5">MedFlow Guardian</h2>
          <p className="text-sm font-semibold text-dark-text-secondary mt-1">Your Digital Health Twin is ready</p>
        </div>

        {/* HealthID Mockup Card */}
        <div className="w-full rounded-[22px] bg-dark-surface border border-blue-500/20 shadow-lg shadow-primary/5 p-5 relative overflow-hidden flex flex-col gap-3.5 text-left transform hover:shadow-xl transition-all duration-300">
          {/* Card Header */}
          <div className="flex items-center gap-2">
            <div className="w-6.5 h-6.5 rounded-lg bg-gradient-to-br from-primary to-primary-light flex items-center justify-center">
              <Activity size={12} className="text-white" />
            </div>
            <span className="text-xs font-bold text-dark-text tracking-wide flex-1">MedFlow Guardian</span>
            <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success/10 border border-success/20 text-success text-[9px] font-bold">
              <ShieldCheck size={10} />
              <span>VERIFIED</span>
            </div>
          </div>

          {/* Divider */}
          <div className="h-[1.5px] bg-dark-border/40" />

          {/* HealthID Display */}
          <div>
            <span className="text-[9px] font-bold text-dark-text-muted tracking-widest uppercase">
              National Health ID
            </span>
            <h3 className="text-lg font-bold text-primary font-mono tracking-wider mt-0.5 select-all">
              {MOCK_PATIENT.healthId}
            </h3>
          </div>

          {/* Patient Details */}
          <div className="flex justify-between items-end mt-1">
            <div>
              <span className="text-[9px] font-bold text-dark-text-muted tracking-widest uppercase">
                Patient Name
              </span>
              <p className="text-[15px] font-bold text-dark-text mt-0.5">{MOCK_PATIENT.name}</p>
            </div>
            <div className="text-right">
              <span className="text-[9px] font-bold text-dark-text-muted tracking-widest uppercase">
                Blood Group
              </span>
              <p className="text-[15px] font-bold text-danger mt-0.5">{MOCK_PATIENT.bloodGroup}</p>
            </div>
          </div>

          {/* Decorative background circle inside card */}
          <div className="absolute -right-10 -bottom-10 flex gap-[-40px] pointer-events-none opacity-[0.06]">
            <div className="w-24 h-24 rounded-full bg-primary" />
            <div className="w-24 h-24 rounded-full bg-accent" />
          </div>
        </div>

        {/* Security Features Info List */}
        <div className="w-full flex flex-col gap-3 text-left mt-1">
          {[
            { icon: ShieldCheck, color: 'bg-success/10 text-success', text: 'Aadhaar verified identity' },
            { icon: Lock, color: 'bg-primary/10 text-primary', text: 'End-to-end encrypted vault' },
            { icon: Users, color: 'bg-accent/20 text-primary', text: 'Full consent control over access' },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex items-center gap-3.5">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}>
                  <Icon size={16} />
                </div>
                <p className="text-sm font-semibold text-dark-text-secondary">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Button controls */}
      <div className="flex flex-col gap-3 w-full mt-6">
        <button
          type="button"
          onClick={handleShare}
          className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl border border-primary/15 bg-primary/2 hover:bg-primary/5 text-primary text-sm font-bold active:scale-[0.99] cursor-pointer transition-all shrink-0"
        >
          <Share2 size={16} />
          <span>{copied ? 'Copied HealthID!' : 'Share HealthID'}</span>
        </button>

        <Button
          label="Enter Health Twin"
          onClick={handleEnterTwin}
          fullWidth
          size="lg"
          icon={<ArrowRight size={16} />}
        />
      </div>
    </div>
  );
}
