import React from 'react';
import { Pill, FlaskConical, Scan, Heart, AlertTriangle, ShieldCheck, Building } from 'lucide-react';
import { Card } from '../ui/Card';
import { VerifiedBadge, Badge } from '../ui/Badge';
import { HealthRecord, RecordType } from '../../types/health';

interface RecordCardProps {
  record: HealthRecord;
  onClick?: () => void;
}

const recordTypeLabels: Record<RecordType, string> = {
  prescription: 'Prescription',
  lab_report: 'Lab Report',
  scan: 'Scan',
  diagnosis: 'Diagnosis',
  allergy: 'Allergy',
  vaccination: 'Vaccination',
};

const recordIcons: Record<RecordType, React.ComponentType<any>> = {
  prescription: Pill,
  lab_report: FlaskConical,
  scan: Scan,
  diagnosis: Heart,
  allergy: AlertTriangle,
  vaccination: ShieldCheck,
};

const recordColors: Record<RecordType, { text: string; bg: string; border: string }> = {
  prescription: { text: 'text-blue-500', bg: 'bg-blue-500/10', border: 'bg-blue-500' },
  lab_report: { text: 'text-success', bg: 'bg-success/10', border: 'bg-success' },
  scan: { text: 'text-purple', bg: 'bg-purple/10', border: 'bg-purple' },
  diagnosis: { text: 'text-warning', bg: 'bg-warning/10', border: 'bg-warning' },
  allergy: { text: 'text-danger', bg: 'bg-danger/10', border: 'bg-danger' },
  vaccination: { text: 'text-health', bg: 'bg-health/10', border: 'bg-health' },
};

export function RecordCard({ record, onClick }: RecordCardProps) {
  const Icon = recordIcons[record.type];
  const colorScheme = recordColors[record.type];

  return (
    <Card
      variant="default"
      onClick={onClick}
      className="flex p-0 mb-3 overflow-hidden select-none text-left relative active:scale-[0.99] transition-all cursor-pointer"
    >
      {/* Left accent bar */}
      <div className={`w-1 shrink-0 ${colorScheme.border}`} />

      {/* Main Content */}
      <div className="flex-1 p-3.5 flex flex-col gap-2">
        {/* Header */}
        <div className="flex items-center gap-2.5">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${colorScheme.bg} ${colorScheme.text}`}>
            <Icon size={16} />
          </div>
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <span className={`text-[10px] font-bold tracking-wider uppercase shrink-0 ${colorScheme.text}`}>
              {recordTypeLabels[record.type]}
            </span>
            {record.verified && <VerifiedBadge className="shrink-0" />}
          </div>
        </div>

        {/* Title */}
        <h4 className="text-[14px] font-bold text-dark-text tracking-tight truncate leading-tight">
          {record.title}
        </h4>

        {/* Meta Info */}
        <div className="flex items-center gap-1 text-[11px] text-dark-text-secondary select-none font-medium">
          <Building size={12} className="text-dark-text-muted shrink-0 mr-0.5" />
          <span className="truncate max-w-[150px]">{record.hospital}</span>
          <span className="text-dark-text-muted px-0.5">·</span>
          <span className="text-dark-text-muted font-mono">{record.date}</span>
        </div>

        {/* Summary */}
        {record.summary && (
          <p className="text-xs text-dark-text-secondary/80 leading-normal line-clamp-2 mt-0.5">
            {record.summary}
          </p>
        )}

        {/* Tags */}
        {record.tags && record.tags.length > 0 && (
          <div className="flex gap-1.5 flex-wrap mt-1">
            {record.tags.map((tag) => (
              <Badge key={tag} label={tag} variant="default" />
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}
