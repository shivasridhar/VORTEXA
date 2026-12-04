import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Copy,
  AlertTriangle,
  Users,
  FileText,
  Clock,
  FolderHeart,
  History,
  Pill,
  ChevronRight,
} from 'lucide-react';
import { SafeScreen } from '../../components/layout/SafeScreen';
import { HealthScoreWidget } from '../../components/ui/HealthScoreWidget';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import {
  MOCK_PATIENT,
  MOCK_PRESCRIPTIONS,
  MOCK_CONSENT_REQUESTS,
  MOCK_SAFETY_ALERTS,
} from '../../constants/mockData';

const QUICK_ACTIONS = [
  { id: 'timeline', icon: Clock, label: 'Timeline', color: 'text-primary bg-primary/10', route: '/timeline' },
  { id: 'vault', icon: FolderHeart, label: 'Vault', color: 'text-accent-dark bg-accent/20', route: '/vault' },
  { id: 'consent', icon: Users, label: 'Consents', color: 'text-success bg-success/10', route: '/consent' },
  { id: 'history', icon: History, label: 'Access Log', color: 'text-health bg-health/10', route: '/consent/history' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  
  const pendingConsents = MOCK_CONSENT_REQUESTS.filter((c) => c.status === 'pending').length;
  const activeAlerts = MOCK_SAFETY_ALERTS.filter((a) => !a.dismissed).length;

  const handleCopyHealthId = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(MOCK_PATIENT.healthId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <SafeScreen className="px-0!" scrollable>
      {/* Hero Header */}
      <div className="bg-gradient-to-b from-[#DDF82A] to-[#FAFDF2] px-5 pt-5 pb-6 flex flex-col gap-4 text-left">
        {/* Greeting row */}
        <div className="flex justify-between items-center select-none">
          <div className="flex flex-col gap-0.5">
            <span className="text-xs font-semibold text-dark-text-secondary">Good morning 👋</span>
            <h2 className="text-2xl font-extrabold text-dark-text font-display leading-tight">{MOCK_PATIENT.name}</h2>
          </div>
          <button
            onClick={() => navigate('/profile')}
            className="cursor-pointer active:scale-95 transition-transform"
          >
            <Avatar name={MOCK_PATIENT.name} size={46} />
          </button>
        </div>

        {/* HealthID pill */}
        <div
          onClick={handleCopyHealthId}
          className="flex items-center gap-2.5 bg-dark-surface2 border border-dark-border rounded-xl px-3.5 py-2.5 cursor-pointer active:scale-[0.99] transition-all hover:bg-dark-surface3/40"
        >
          <ShieldCheck size={14} className="text-success shrink-0" />
          <span className="text-[10px] font-bold text-dark-text-muted tracking-wider uppercase shrink-0">HealthID</span>
          <span className="flex-1 text-xs text-dark-text-secondary font-mono tracking-wide">
            {MOCK_PATIENT.healthId}
          </span>
          <div className="shrink-0 flex items-center gap-1.5">
            {copied && <span className="text-[10px] font-bold text-success animate-fade-in">Copied!</span>}
            <Copy size={13} className="text-dark-text-muted" />
          </div>
        </div>

        {/* Stats row */}
        <div className="flex gap-3">
          {/* Health score widget card */}
          <Card variant="default" className="flex flex-col items-center justify-center p-4 gap-1 w-[140px] shrink-0">
            <HealthScoreWidget score={MOCK_PATIENT.healthScore} size={100} strokeWidth={9} />
            <span className="text-[9px] font-bold text-[#94A3B8] tracking-widest uppercase mt-1">out of 100</span>
          </Card>

          {/* Stat tiles list */}
          <div className="flex-1 flex flex-col gap-2">
            <button
              onClick={() => navigate('/alerts')}
              className="flex-1 flex items-center gap-3 rounded-xl px-3 py-2 border bg-danger/10 border-danger/25 hover:bg-danger/15 text-left cursor-pointer transition-all active:scale-[0.98]"
            >
              <AlertTriangle size={15} className="text-danger shrink-0" />
              <div className="flex-grow">
                <p className="text-base font-extrabold text-danger leading-none">{activeAlerts}</p>
                <p className="text-[10px] font-bold text-dark-text-muted uppercase tracking-wider mt-0.5">Alerts</p>
              </div>
              <ChevronRight size={14} className="text-danger/60" />
            </button>

            <button
              onClick={() => navigate('/consent')}
              className="flex-grow flex items-center gap-3 rounded-xl px-3 py-2 border bg-warning/10 border-warning/25 hover:bg-warning/15 text-left cursor-pointer transition-all active:scale-[0.98]"
            >
              <Users size={15} className="text-warning shrink-0" />
              <div className="flex-grow">
                <p className="text-base font-extrabold text-warning leading-none">{pendingConsents}</p>
                <p className="text-[10px] font-bold text-dark-text-muted uppercase tracking-wider mt-0.5">Consents</p>
              </div>
              <ChevronRight size={14} className="text-warning/60" />
            </button>

            <button
              onClick={() => navigate('/vault')}
              className="flex-grow flex items-center gap-3 rounded-xl px-3 py-2 border bg-success/10 border-success/25 hover:bg-success/15 text-left cursor-pointer transition-all active:scale-[0.98]"
            >
              <FileText size={15} className="text-success shrink-0" />
              <div className="flex-grow">
                <p className="text-base font-extrabold text-success leading-none">12</p>
                <p className="text-[10px] font-bold text-dark-text-muted uppercase tracking-wider mt-0.5">Records</p>
              </div>
              <ChevronRight size={14} className="text-success/60" />
            </button>
          </div>
        </div>
      </div>

      {/* Safety Alert Banner */}
      {activeAlerts > 0 && (
        <div className="px-5 mt-4">
          <button
            onClick={() => navigate('/alerts')}
            className="w-full flex items-center justify-between p-3.5 rounded-[18px] border bg-danger/8 border-danger/25 hover:bg-danger/12 cursor-pointer transition-all active:scale-[0.99] text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-danger/15 flex items-center justify-center shrink-0">
                <AlertTriangle size={17} className="text-danger" />
              </div>
              <div>
                <h4 className="text-[13px] font-extrabold text-danger leading-tight">Safety Alert</h4>
                <p className="text-[11px] font-semibold text-dark-text-secondary mt-0.5">
                  {activeAlerts} clinical warning{activeAlerts > 1 ? 's' : ''} detected
                </p>
              </div>
            </div>
            <ChevronRight size={16} className="text-danger/80 shrink-0" />
          </button>
        </div>
      )}

      {/* Quick Actions */}
      <div className="px-5 mt-6 flex flex-col gap-3 text-left">
        <h3 className="text-base font-bold text-dark-text font-display">Quick Actions</h3>
        <div className="grid grid-cols-4 gap-2.5">
          {QUICK_ACTIONS.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                onClick={() => navigate(action.route)}
                className="flex flex-col items-center gap-2 bg-dark-surface border border-dark-border rounded-2xl py-3.5 px-1.5 cursor-pointer active:scale-95 transition-all text-center"
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${action.color}`}>
                  <Icon size={20} />
                </div>
                <span className="text-[10px] font-bold text-dark-text-secondary leading-none">
                  {action.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Prescriptions */}
      <div className="px-5 mt-6 flex flex-col gap-3 text-left">
        <div className="flex justify-between items-center select-none">
          <h3 className="text-base font-bold text-dark-text font-display">Recent Prescriptions</h3>
          <button
            onClick={() => navigate('/vault')}
            className="text-xs font-bold text-primary hover:underline cursor-pointer"
          >
            See all
          </button>
        </div>

        {/* Prescription horizontal scroller */}
        <div className="flex gap-3 overflow-x-auto pb-1.5 -mx-5 px-5 scrollbar-thin select-none">
          {MOCK_PRESCRIPTIONS.map((rx) => (
            <div
              key={rx.id}
              onClick={() => navigate('/vault')}
              className="w-[180px] bg-dark-surface border border-dark-border rounded-2xl p-3.5 shrink-0 flex flex-col gap-2 min-h-[145px] hover:shadow-xs transition-all cursor-pointer select-none"
            >
              <div className="flex justify-between items-center w-full">
                <div className="w-7.5 h-7.5 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500">
                  <Pill size={15} />
                </div>
                <Badge label="Rx" variant="default" />
              </div>
              <h4 className="text-[12.5px] font-bold text-dark-text leading-snug line-clamp-2 mt-1">
                {rx.title}
              </h4>
              <p className="text-[10.5px] text-dark-text-muted truncate leading-none">
                {rx.hospital}
              </p>
              <div className="flex justify-between items-center w-full mt-auto pt-1.5">
                <span className="text-[9.5px] text-dark-text-muted font-mono">{rx.date}</span>
                <span className="bg-blue-500/10 text-primary font-bold text-[9.5px] px-2 py-0.5 rounded-md">
                  {rx.medications.length} meds
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pending Consents */}
      {pendingConsents > 0 && (
        <div className="px-5 mt-6 mb-24 flex flex-col gap-3 text-left">
          <div className="flex justify-between items-center select-none">
            <h3 className="text-base font-bold text-dark-text font-display">Pending Consents</h3>
            <button
              onClick={() => navigate('/consent')}
              className="text-xs font-bold text-primary hover:underline cursor-pointer"
            >
              Review all
            </button>
          </div>

          <div className="flex flex-col gap-2.5">
            {MOCK_CONSENT_REQUESTS.filter((c) => c.status === 'pending').map((consent) => (
              <button
                key={consent.id}
                onClick={() => navigate(`/consent/${consent.id}`)}
                className="w-full flex items-center gap-3 bg-dark-surface border border-dark-border rounded-2xl p-3.5 hover:shadow-xs cursor-pointer text-left transition-all active:scale-[0.99]"
              >
                <Avatar name={consent.hospitalName} size={40} />
                <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                  <h4 className="text-[13.5px] font-bold text-dark-text truncate leading-snug">
                    {consent.hospitalName}
                  </h4>
                  <p className="text-[11.5px] text-dark-text-secondary truncate leading-none font-medium">
                    {consent.doctorName} · {consent.doctorSpecialty}
                  </p>
                </div>
                <Badge
                  label={consent.riskLevel.toUpperCase()}
                  variant={consent.riskLevel === 'low' ? 'success' : consent.riskLevel === 'medium' ? 'warning' : 'danger'}
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </SafeScreen>
  );
}
