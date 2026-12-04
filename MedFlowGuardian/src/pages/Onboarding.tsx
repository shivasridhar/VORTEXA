import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, UserRound, Lock, Activity, ArrowRight, Check } from 'lucide-react';

const slides = [
  {
    id: '1',
    icon: ShieldCheck,
    iconColor: 'text-[#0B0E17]',
    gradient: 'from-[#DDF82A] to-[#FAFDF2]',
    accentGradient: 'from-[#0B0E17] to-[#1E293B]',
    title: 'Own Your\nHealth Data',
    subtitle: 'Your prescriptions, reports, and medical history — secured in your personal Digital Health Twin. No hospital owns your data.',
    badge: 'Patient Sovereignty',
  },
  {
    id: '2',
    icon: UserRound,
    iconColor: 'text-[#0B0E17]',
    gradient: 'from-[#DDF82A] to-[#FAFDF2]',
    accentGradient: 'from-[#0B0E17] to-[#1E293B]',
    title: 'Your Digital\nHealth Twin',
    subtitle: 'A verified, real-time digital copy of all your clinical records — prescriptions, scans, lab reports, diagnoses, and vaccinations.',
    badge: 'Complete Health Records',
  },
  {
    id: '3',
    icon: Lock,
    iconColor: 'text-[#0B0E17]',
    gradient: 'from-[#DDF82A] to-[#FAFDF2]',
    accentGradient: 'from-[#0B0E17] to-[#1E293B]',
    title: 'Intelligent\nConsent Control',
    subtitle: "Doctors request, you decide. Approve or reject any access request with full transparency on who sees what and for how long.",
    badge: 'You\'re In Control',
  },
  {
    id: '4',
    icon: Activity,
    iconColor: 'text-[#0B0E17]',
    gradient: 'from-[#DDF82A] to-[#FAFDF2]',
    accentGradient: 'from-[#0B0E17] to-[#1E293B]',
    title: 'Prescription\nSafety AI',
    subtitle: 'Our clinical intelligence engine detects drug interactions, allergy conflicts, and duplicate medications across all your prescriptions.',
    badge: 'Clinical Safety',
  },
];

export default function Onboarding() {
  const navigate = useNavigate();
  const [activeIdx, setActiveIdx] = useState(0);

  const handleNext = () => {
    if (activeIdx < slides.length - 1) {
      setActiveIdx(activeIdx + 1);
    } else {
      navigate('/login');
    }
  };

  const handleSkip = () => {
    navigate('/login');
  };

  const slide = slides[activeIdx];
  const IconComponent = slide.icon;

  return (
    <div className={`flex-1 flex flex-col justify-between bg-gradient-to-b ${slide.gradient} relative select-none overflow-hidden h-full`}>
      {/* Background circles decoration */}
      <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full border border-black/5 flex items-center justify-center pointer-events-none">
        <div className="w-52 h-52 rounded-full border border-black/5" />
      </div>

      {/* Slide Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center pt-12 pb-36 gap-6">
        {/* Glow & Icon Area */}
        <div className="relative flex items-center justify-center mb-2">
          {/* Outer glow */}
          <div className="absolute -bottom-2 w-24 h-24 rounded-full bg-primary/10 blur-xl" />
          {/* Main icon container */}
          <div className={`w-28 h-28 rounded-[32px] bg-gradient-to-br ${slide.accentGradient} shadow-lg flex items-center justify-center transform hover:rotate-6 transition-transform duration-300`}>
            <IconComponent size={52} className="text-white" />
          </div>
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/10 border border-black/15">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0B0E17]" />
          <span className="text-xs font-bold text-[#0B0E17] uppercase tracking-wider">{slide.badge}</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-extrabold text-dark-text tracking-tight leading-tight whitespace-pre-line font-display">
          {slide.title}
        </h1>

        {/* Subtitle */}
        <p className="text-[14px] text-dark-text-secondary leading-relaxed max-w-sm px-2">
          {slide.subtitle}
        </p>
      </div>

      {/* Bottom controls panel */}
      <div className="absolute bottom-0 inset-x-0 bg-dark-bg/95 border-t border-black/5 px-6 py-8 flex flex-col gap-6 backdrop-blur-md">
        {/* Indicator dots */}
        <div className="flex justify-center gap-2">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setActiveIdx(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIdx ? 'w-6 bg-primary' : 'w-1.5 bg-dark-border'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex items-center justify-between gap-4">
          <button
            onClick={handleSkip}
            className="px-4 py-3 text-sm font-bold text-dark-text-secondary hover:text-dark-text transition-colors cursor-pointer"
          >
            Skip
          </button>

          <button
            onClick={handleNext}
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-light text-white font-bold text-sm px-8 py-4 rounded-2xl shadow-md min-w-[150px] cursor-pointer hover:shadow-lg active:scale-98 transition-all"
          >
            <span>{activeIdx === slides.length - 1 ? 'Get Started' : 'Next'}</span>
            {activeIdx === slides.length - 1 ? <Check size={16} /> : <ArrowRight size={16} />}
          </button>
        </div>
      </div>
    </div>
  );
}
