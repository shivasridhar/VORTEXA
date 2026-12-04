import React, { useState } from 'react';
import { ArrowLeftRight, Copy, AlertTriangle, AlertCircle, ChevronUp, ChevronDown, Lightbulb, XCircle } from 'lucide-react';
import { SafetyAlert, AlertType } from '../../types/health';

interface AlertCardProps {
  alert: SafetyAlert;
  onDismiss?: () => void;
}

const alertTypeLabels: Record<AlertType, string> = {
  drug_interaction: 'Drug Interaction',
  duplicate_medication: 'Duplicate Medication',
  allergy_conflict: 'Allergy Conflict',
  dosage_warning: 'Dosage Warning',
};

const alertTypeIcons: Record<AlertType, React.ComponentType<any>> = {
  drug_interaction: ArrowLeftRight,
  duplicate_medication: Copy,
  allergy_conflict: AlertTriangle,
  dosage_warning: AlertCircle,
};

const riskColors = {
  low: 'text-success bg-success/10 border-success/20',
  medium: 'text-warning bg-warning/10 border-warning/20',
  high: 'text-danger bg-danger/10 border-danger/20',
  critical: 'text-danger bg-danger/15 border-danger/25',
};

const riskColorCodes = {
  low: '#10B981',
  medium: '#F59E0B',
  high: '#EF4444',
  critical: '#EF4444',
};

export function AlertCard({ alert, onDismiss }: AlertCardProps) {
  const [expanded, setExpanded] = useState(false);
  const Icon = alertTypeIcons[alert.type];
  const severityColor = riskColorCodes[alert.severity] || '#94A3B8';
  const riskBorderDot = alert.severity === 'low' ? 'bg-success' : alert.severity === 'medium' ? 'bg-warning' : 'bg-danger';

  const handleDismiss = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDismiss?.();
  };

  return (
    <div
      className="flex border rounded-2xl mb-3.5 overflow-hidden text-left bg-dark-surface select-none transition-all"
      style={{ borderColor: `${severityColor}30` }}
    >
      {/* Left severity bar */}
      <div className="w-1 shrink-0" style={{ backgroundColor: severityColor }} />

      <div className="flex-1 p-3.5 flex flex-col gap-2.5">
        {/* Header (Expand Trigger) */}
        <div
          onClick={() => setExpanded(!expanded)}
          className="flex items-start gap-3 cursor-pointer w-full"
        >
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: `${severityColor}15`, color: severityColor }}
          >
            <Icon size={18} />
          </div>
          <div className="flex-1 min-w-0 flex flex-col gap-0.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-bold tracking-wider uppercase" style={{ color: severityColor }}>
                {alertTypeLabels[alert.type]}
              </span>
              <div
                className="px-1.5 py-0.5 rounded-md text-[8.5px] font-bold uppercase tracking-wider leading-none"
                style={{ backgroundColor: `${severityColor}15`, color: severityColor }}
              >
                {alert.severity}
              </div>
            </div>
            <h4 className="text-[13.5px] font-bold text-dark-text tracking-tight mt-0.5">
              {alert.title}
            </h4>
          </div>
          <button type="button" className="text-dark-text-muted shrink-0 cursor-pointer">
            {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>

        {/* Short Description */}
        <p className={`text-xs text-dark-text-secondary leading-relaxed ${expanded ? '' : 'line-clamp-2'}`}>
          {alert.description}
        </p>

        {/* Expanded detail box */}
        {expanded && (
          <div className="flex flex-col gap-2.5 mt-0.5">
            {/* Medications list */}
            {alert.medications && alert.medications.length > 0 && (
              <div className="p-3 rounded-xl bg-dark-surface2 flex flex-col gap-2">
                <span className="text-[9px] font-bold text-dark-text-muted tracking-wider uppercase">
                  Medications Involved
                </span>
                <div className="flex flex-col gap-1.5">
                  {alert.medications.map((med, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full shrink-0 animate-pulse" style={{ backgroundColor: severityColor }} />
                      <span className="text-xs font-semibold text-dark-text">{med}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* AI Recommendation */}
            <div className="flex items-start gap-2.5 p-2.5 rounded-xl border bg-primary/3 border-primary/10 text-primary">
              <Lightbulb size={15} className="shrink-0 mt-0.5" />
              <p className="text-xs font-medium leading-relaxed flex-1">
                {alert.recommendation}
              </p>
            </div>
          </div>
        )}

        {/* Dismiss Button */}
        {onDismiss && !alert.dismissed && (
          <button
            onClick={handleDismiss}
            className="flex items-center gap-1.5 self-end text-dark-text-muted hover:text-danger cursor-pointer transition-colors text-xs font-semibold select-none pt-0.5"
          >
            <XCircle size={14} />
            <span>Dismiss</span>
          </button>
        )}
      </div>
    </div>
  );
}
