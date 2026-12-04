import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ShieldAlert,
  HelpCircle,
  FileText,
  CheckCircle2,
  Clock,
  Eye,
  Hourglass,
  XCircle,
  X,
  Check,
  Building,
} from 'lucide-react';
import { SafeScreen } from '../../components/layout/SafeScreen';
import { Header } from '../../components/layout/Header';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { MOCK_CONSENT_REQUESTS } from '../../constants/mockData';
import { RecordType } from '../../types/health';

const recordLabels: Record<RecordType, string> = {
  prescription: 'Prescriptions',
  lab_report: 'Lab Reports',
  scan: 'Medical Scans',
  diagnosis: 'Diagnoses',
  allergy: 'Allergy Records',
  vaccination: 'Vaccination Records',
};

const recordIcons: Record<RecordType, React.ComponentType<any>> = {
  prescription: FileText,
  lab_report: FileText,
  scan: FileText,
  diagnosis: FileText,
  allergy: FileText,
  vaccination: FileText,
};

const riskColors = {
  low: 'text-success bg-success/5 border-success/20',
  medium: 'text-warning bg-warning/5 border-warning/20',
  high: 'text-danger bg-danger/5 border-danger/20',
  critical: 'text-danger bg-danger/10 border-danger/30',
};

const riskColorCodes = {
  low: '#10B981',
  medium: '#F59E0B',
  high: '#EF4444',
  critical: '#EF4444',
};

export default function ConsentDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const consent = MOCK_CONSENT_REQUESTS.find((c) => c.id === id) ?? MOCK_CONSENT_REQUESTS[0];
  const [decision, setDecision] = useState<'pending' | 'approved' | 'rejected'>(consent.status as any);

  const riskColor = riskColorCodes[consent.riskLevel] || '#475569';
  const riskBorderDot = consent.riskLevel === 'low' ? 'bg-success' : consent.riskLevel === 'medium' ? 'bg-warning' : 'bg-danger';

  const handleApprove = () => {
    setDecision('approved');
    setTimeout(() => {
      navigate('/consent');
    }, 1200);
  };

  const handleReject = () => {
    setDecision('rejected');
    setTimeout(() => {
      navigate('/consent');
    }, 1200);
  };

  return (
    <SafeScreen scrollable>
      <Header
        title="Consent Details"
        subtitle="AI-powered risk analysis"
        showBack
        backHref="/consent"
      />

      <div className="flex flex-col gap-4.5 pt-2 pb-24 text-left select-none">
        {/* Hospital Card info */}
        <div className="flex items-center gap-3.5 bg-dark-surface border border-dark-border rounded-[18px] p-4">
          <Avatar name={consent.hospitalName} size={56} />
          <div className="flex-1 min-w-0 flex flex-col gap-0.5">
            <h4 className="text-base font-extrabold text-dark-text truncate leading-tight font-display">
              {consent.hospitalName}
            </h4>
            <p className="text-sm font-semibold text-dark-text-secondary truncate leading-none">
              {consent.doctorName}
            </p>
            <p className="text-xs text-dark-text-muted truncate leading-none mt-0.5">
              {consent.doctorSpecialty}
            </p>
          </div>
          <Badge label={`ID: ${consent.hospitalId}`} variant="default" />
        </div>

        {/* Risk Analysis Card */}
        <div className={`rounded-2xl p-4 border flex flex-col gap-3 ${riskColors[consent.riskLevel]}`}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${consent.riskLevel === 'low' ? 'bg-success/15 text-success' : consent.riskLevel === 'medium' ? 'bg-warning/15 text-warning' : 'bg-danger/15 text-danger'}`}>
              <ShieldAlert size={20} />
            </div>
            <div>
              <span className="text-[10px] font-bold text-dark-text-secondary/70 tracking-widest uppercase">
                Risk Analysis
              </span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className={`w-2 h-2 rounded-full ${riskBorderDot}`} />
                <span className="text-sm font-extrabold tracking-wider" style={{ color: riskColor }}>
                  {consent.riskLevel.toUpperCase()} RISK
                </span>
              </div>
            </div>
          </div>
          {consent.recommendation && (
            <p className="text-[12.5px] font-semibold leading-relaxed" style={{ color: riskColor }}>
              ✦ {consent.recommendation}
            </p>
          )}
        </div>

        {/* Why section */}
        <div className="bg-dark-surface border border-dark-border rounded-2xl p-4 flex flex-col gap-2.5">
          <div className="flex items-center gap-2 select-none">
            <HelpCircle size={16} className="text-primary shrink-0" />
            <h4 className="text-xs font-bold text-dark-text-secondary">Why are they requesting?</h4>
          </div>
          <p className="text-xs text-dark-text-secondary leading-relaxed font-medium">{consent.reason}</p>
        </div>

        {/* Requested records list */}
        <div className="bg-dark-surface border border-dark-border rounded-2xl p-4 flex flex-col gap-2.5">
          <div className="flex items-center gap-2 select-none">
            <FileText size={16} className="text-accent-dark shrink-0" />
            <h4 className="text-xs font-bold text-dark-text-secondary">Records Being Requested</h4>
          </div>
          <div className="flex flex-col gap-2.5">
            {consent.requestedRecords.map((r) => {
              const ItemIcon = recordIcons[r];
              return (
                <div key={r} className="flex items-center gap-2.5 py-0.5">
                  <div className="w-7.5 h-7.5 rounded-lg bg-dark-surface2 flex items-center justify-center text-dark-text-secondary shrink-0">
                    <ItemIcon size={15} />
                  </div>
                  <span className="text-xs font-bold text-dark-text flex-grow">{recordLabels[r]}</span>
                  <CheckCircle2 size={15} className="text-success shrink-0" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Access Duration indicator bar */}
        <div className="bg-dark-surface border border-dark-border rounded-2xl p-4 flex flex-col gap-2.5">
          <div className="flex items-center gap-2 select-none">
            <Clock size={16} className="text-warning shrink-0" />
            <h4 className="text-xs font-bold text-dark-text-secondary">Access Duration</h4>
          </div>
          <div className="flex flex-col gap-2">
            <div className="h-1.5 w-full bg-dark-surface2 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${Math.min((consent.durationDays / 30) * 100, 100)}%`,
                  backgroundColor: riskColor,
                }}
              />
            </div>
            <span className="text-xs font-semibold text-dark-text-secondary">
              {consent.duration} access
            </span>
          </div>
        </div>

        {/* Explanation widgets grid */}
        <div className="grid grid-cols-3 gap-2.5 select-none">
          {[
            { icon: Eye, label: 'What they see', value: `${consent.requestedRecords.length} record types` },
            { icon: Hourglass, label: 'Access expires', value: `After ${consent.duration}` },
            { icon: XCircle, label: 'Revoke anytime', value: 'Yes, instantly' },
          ].map((item, idx) => {
            const ExpIcon = item.icon;
            return (
              <div
                key={idx}
                className="bg-dark-surface border border-dark-border rounded-2xl p-3 flex flex-col items-center gap-1.5 text-center"
              >
                <ExpIcon size={18} className="text-primary shrink-0" />
                <span className="text-[9px] text-dark-text-muted font-bold uppercase tracking-wider">
                  {item.label}
                </span>
                <span className="text-[11px] text-dark-text-secondary font-bold leading-tight">
                  {item.value}
                </span>
              </div>
            );
          })}
        </div>

        {/* Action decisions */}
        {decision === 'pending' ? (
          <div className="flex gap-3 mt-2 shrink-0">
            <button
              onClick={handleReject}
              className="flex-1 flex items-center justify-center gap-1.5 py-4 rounded-2xl border border-danger/35 bg-danger/5 hover:bg-danger/10 text-danger text-[13.5px] font-bold cursor-pointer transition-all active:scale-[0.98]"
            >
              <X size={16} />
              <span>Reject Access</span>
            </button>

            <button
              onClick={handleApprove}
              className="flex-[2] flex items-center justify-center gap-1.5 py-4 rounded-2xl bg-gradient-to-r from-success to-success-dark hover:shadow-sm text-white text-[13.5px] font-extrabold cursor-pointer transition-all active:scale-[0.98]"
            >
              <Check size={16} />
              <span>Approve Access</span>
            </button>
          </div>
        ) : (
          /* Decision success status card */
          <div className={`flex items-center justify-center gap-2.5 p-4 rounded-2xl border text-center font-bold mt-2 animate-fade-in ${
            decision === 'approved' ? 'bg-success/10 border-success/25 text-success' : 'bg-danger/10 border-danger/25 text-danger'
          }`}>
            {decision === 'approved' ? <CheckCircle2 size={22} /> : <XCircle size={22} />}
            <span className="text-sm font-extrabold">
              Request {decision === 'approved' ? 'Approved' : 'Rejected'}
            </span>
          </div>
        )}
      </div>
    </SafeScreen>
  );
}
