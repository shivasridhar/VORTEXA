import React from 'react';
import { RiskLevel } from '../../types/health';

export type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info' | 'purple' | 'teal';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-blue-500/10 text-primary border-blue-500/20',
  success: 'bg-success/10 text-success border-success/20',
  warning: 'bg-warning/10 text-warning border-warning/20',
  danger: 'bg-danger/10 text-danger border-danger/20',
  info: 'bg-health/10 text-health border-health/20',
  purple: 'bg-purple/10 text-purple border-purple/20',
  teal: 'bg-teal/10 text-teal border-teal/20',
};

export function Badge({ label, variant = 'default', size = 'sm', className = '' }: BadgeProps) {
  const sizeClasses = size === 'md' ? 'px-3.5 py-1.5 text-xs' : 'px-2.5 py-1 text-[10px]';
  return (
    <span
      className={`inline-flex items-center justify-center font-semibold tracking-wider rounded-full border ${sizeClasses} ${variantStyles[variant]} ${className}`}
    >
      {label}
    </span>
  );
}

export function VerifiedBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center font-bold tracking-wider rounded-full border bg-success/10 text-success border-success/25 px-2 py-0.5 text-[9px] ${className}`}
    >
      ✓ Verified
    </span>
  );
}

export function riskToVariant(risk: RiskLevel): BadgeVariant {
  const map: Record<RiskLevel, BadgeVariant> = {
    low: 'success',
    medium: 'warning',
    high: 'danger',
    critical: 'danger',
  };
  return map[risk];
}
