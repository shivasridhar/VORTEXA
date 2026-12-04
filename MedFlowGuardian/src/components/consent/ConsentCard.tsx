import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Info, X, Check, ShieldCheck } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';
import { ConsentRequest, RecordType } from '../../types/health';

interface ConsentCardProps {
  consent: ConsentRequest;
  onApprove?: () => void;
  onReject?: () => void;
}

const recordLabels: Record<RecordType, string> = {
  prescription: 'Prescriptions',
  lab_report: 'Lab Reports',
  scan: 'Scans',
  diagnosis: 'Diagnoses',
  allergy: 'Allergies',
  vaccination: 'Vaccinations',
};

const riskColors = {
  low: 'text-success bg-success/15 border-success/20',
  medium: 'text-warning bg-warning/15 border-warning/20',
  high: 'text-danger bg-danger/15 border-danger/20',
  critical: 'text-danger bg-danger/20 border-danger/30',
};

export function ConsentCard({ consent, onApprove, onReject }: ConsentCardProps) {
  const navigate = useNavigate();

  const handleApprove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onApprove?.();
  };

  const handleReject = (e: React.MouseEvent) => {
    e.stopPropagation();
    onReject?.();
  };

  const riskColorClass = riskColors[consent.riskLevel] || 'text-dark-text-secondary';
  const riskBorderDot = consent.riskLevel === 'low' ? 'bg-success' : consent.riskLevel === 'medium' ? 'bg-warning' : 'bg-danger';

  return (
    <div
      onClick={() => navigate(`/consent/${consent.id}`)}
      className="w-full mb-4 cursor-pointer text-left block"
    >
      <Card variant="default" className="p-0 gap-0 overflow-hidden select-none">
        {/* Risk indicator strip */}
        <div className={`flex items-center gap-2 px-4 py-2.5 border-b border-dark-border/40 bg-dark-surface2/40`}>
          <div className={`w-2 h-2 rounded-full ${riskBorderDot}`} />
          <span className={`text-[10px] font-bold tracking-wider uppercase flex-1`}>
            Risk Level: {consent.riskLevel}
          </span>
          <Badge label={consent.duration} variant="default" />
        </div>

        {/* Hospital info */}
        <div className="flex items-center gap-3 p-4">
          <Avatar name={consent.hospitalName} size={44} />
          <div className="flex-1 min-w-0 flex flex-col gap-0.5">
            <h4 className="text-[15px] font-bold text-dark-text tracking-tight truncate leading-tight">
              {consent.hospitalName}
            </h4>
            <p className="text-xs text-dark-text-secondary truncate leading-none font-medium">
              {consent.doctorName} · {consent.doctorSpecialty}
            </p>
          </div>
          <Badge label={consent.status.toUpperCase()} variant="warning" />
        </div>

        {/* Reason */}
        <div className="flex gap-2.5 mx-4 mb-3 p-3 bg-dark-surface2 rounded-xl text-left">
          <Info size={15} className="text-dark-text-muted shrink-0 mt-0.5" />
          <p className="text-xs text-dark-text-secondary leading-normal flex-1 line-clamp-3 font-medium">
            {consent.reason}
          </p>
        </div>

        {/* Requested records */}
        <div className="px-4 mb-3.5 flex flex-col gap-2">
          <span className="text-[9.5px] font-bold text-dark-text-muted tracking-wider uppercase">
            Requesting access to:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {consent.requestedRecords.map((r) => (
              <Badge key={r} label={recordLabels[r]} variant="info" />
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="h-[1px] bg-dark-border mx-4 mb-3.5" />

        {/* Action buttons */}
        {consent.status === 'pending' && (
          <div className="flex gap-3 px-4 mb-3">
            <button
              onClick={handleReject}
              className="flex-1 flex items-center justify-center gap-1.5 py-3 rounded-xl border border-danger/35 hover:bg-danger/5 text-danger text-[13px] font-bold cursor-pointer transition-all active:scale-[0.98]"
            >
              <X size={15} />
              <span>Reject</span>
            </button>

            <button
              onClick={handleApprove}
              className="flex-[2] flex items-center justify-center gap-1.5 py-3 rounded-xl bg-gradient-to-r from-success to-success-dark hover:shadow-sm text-white text-[13px] font-bold cursor-pointer transition-all active:scale-[0.98]"
            >
              <Check size={15} />
              <span>Approve</span>
            </button>
          </div>
        )}

        {/* Recommendation label */}
        {consent.recommendation && (
          <div className={`flex items-start gap-2 mx-4 mb-3.5 p-2.5 rounded-lg border text-left ${riskColorClass}`}>
            <ShieldCheck size={14} className="shrink-0 mt-0.5" />
            <p className="text-[10px] font-semibold leading-relaxed flex-1">
              {consent.recommendation}
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}
