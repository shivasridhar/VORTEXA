import React from 'react';
import { ShieldCheck, Clock, Ban, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { AccessHistory, RecordType } from '../../types/health';

interface AccessHistoryItemProps {
  item: AccessHistory;
  isLast?: boolean;
}

const recordLabels: Partial<Record<RecordType, string>> = {
  prescription: 'Rx',
  lab_report: 'Lab',
  scan: 'Scan',
  diagnosis: 'Dx',
  allergy: 'Allergy',
  vaccination: 'Vax',
};

const statusConfig = {
  active: { color: 'text-success border-success/20 bg-success/15', dotColor: 'bg-success', label: 'Active', icon: ShieldCheck },
  expired: { color: 'text-dark-text-muted border-dark-border bg-dark-surface2', dotColor: 'bg-dark-text-muted', label: 'Expired', icon: Clock },
  revoked: { color: 'text-danger border-danger/20 bg-danger/15', dotColor: 'bg-danger', label: 'Revoked', icon: Ban },
};

export function AccessHistoryItem({ item, isLast = false }: AccessHistoryItemProps) {
  const status = statusConfig[item.status] || statusConfig.expired;
  const StatusIcon = status.icon;

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <div className="flex gap-3.5 px-5 select-none text-left">
      {/* Timeline connector */}
      <div className="flex flex-col items-center w-6 shrink-0 pt-1">
        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white shrink-0 ${status.dotColor}`}>
          <StatusIcon size={12} className="stroke-[2.5px]" />
        </div>
        {!isLast && <div className="w-0.5 flex-1 mt-1 bg-dark-border" />}
      </div>

      {/* Card */}
      <div className="flex-1 bg-dark-surface border border-dark-border rounded-2xl p-3.5 mb-3.5 flex flex-col gap-2 min-w-0">
        {/* Header */}
        <div className="flex justify-between items-start gap-2 w-full">
          <div className="flex-grow min-w-0 flex flex-col">
            <h4 className="text-[13.5px] font-bold text-dark-text truncate leading-tight">
              {item.hospitalName}
            </h4>
            <span className="text-xs text-dark-text-secondary truncate mt-0.5 leading-none font-medium">
              {item.doctorName}
            </span>
          </div>
          <div className={`px-2.5 py-0.5 rounded-full border text-[9px] font-bold uppercase tracking-wider ${status.color}`}>
            {status.label}
          </div>
        </div>

        {/* Reason */}
        <p className="text-xs text-dark-text-secondary leading-normal line-clamp-2">
          {item.reason}
        </p>

        {/* Record accessed pills */}
        <div className="flex flex-wrap gap-1.5 py-0.5 select-none">
          {item.recordsAccessed.map((r) => (
            <div key={r} className="bg-dark-surface2 px-2 py-0.5 rounded-md text-[10px] font-bold text-dark-text-secondary border border-dark-border/40">
              {recordLabels[r] ?? r}
            </div>
          ))}
        </div>

        {/* Date logs */}
        <div className="flex items-center gap-3.5 select-none text-[10.5px] text-dark-text-muted mt-0.5 font-medium">
          <div className="flex items-center gap-1.5">
            <ArrowUpRight size={12} className="text-success shrink-0" />
            <span>{formatDate(item.accessedAt)}</span>
          </div>
          <div className="w-[1px] h-3.5 bg-dark-border shrink-0" />
          <div className="flex items-center gap-1.5">
            <ArrowDownRight size={12} className="text-danger shrink-0" />
            <span>{formatDate(item.expiresAt)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
