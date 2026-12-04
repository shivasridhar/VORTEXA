import React from 'react';
import { Pill, FlaskConical, Scan, Heart, AlertTriangle, ShieldCheck, Building } from 'lucide-react';
import { TimelineEvent, RecordType } from '../../types/health';

interface TimelineItemProps {
  event: TimelineEvent;
  isFirst?: boolean;
  isLast?: boolean;
}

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

export function TimelineItem({ event, isFirst = false, isLast = false }: TimelineItemProps) {
  const Icon = recordIcons[event.type];
  const colorScheme = recordColors[event.type];

  return (
    <div className="flex gap-3.5 px-5 select-none text-left">
      {/* Timeline connector column */}
      <div className="flex flex-col items-center w-7 shrink-0">
        {/* Top connector line */}
        <div className={`w-0.5 ${isFirst ? 'h-3.5 bg-transparent' : 'h-3.5 bg-dark-border'}`} />
        {/* Central timeline node */}
        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-white shrink-0 shadow-sm ${colorScheme.border}`}>
          <Icon size={12} className="stroke-[2.5px]" />
        </div>
        {/* Bottom connector line */}
        <div className={`w-0.5 flex-1 ${isLast ? 'h-3 bg-transparent' : 'min-h-[12px] bg-dark-border'}`} />
      </div>

      {/* Detail card */}
      <div className="flex-1 bg-dark-surface border border-dark-border rounded-2xl p-3.5 mb-3 flex flex-col gap-1.5 min-w-0">
        <div className="flex justify-between items-start gap-2 w-full">
          <h4 className="text-[13.5px] font-bold text-dark-text tracking-tight truncate leading-snug flex-1">
            {event.title}
          </h4>
          <span className={`text-[10px] font-bold tracking-wider font-mono shrink-0 ${colorScheme.text}`}>
            {event.date}
          </span>
        </div>
        
        <p className="text-xs text-dark-text-secondary/90 leading-normal line-clamp-2">
          {event.subtitle}
        </p>
        
        <div className="flex items-center gap-1 text-[10px] text-dark-text-muted mt-0.5 font-medium">
          <Building size={11} className="shrink-0 mr-0.5" />
          <span className="truncate">{event.hospital}</span>
        </div>
      </div>
    </div>
  );
}
