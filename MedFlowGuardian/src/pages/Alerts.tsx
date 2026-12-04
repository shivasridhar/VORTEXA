import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { SafeScreen } from '../components/layout/SafeScreen';
import { Header } from '../components/layout/Header';
import { AlertCard } from '../components/alerts/AlertCard';
import { MOCK_SAFETY_ALERTS } from '../constants/mockData';
import { SafetyAlert } from '../types/health';

export default function Alerts() {
  const [alerts, setAlerts] = useState<SafetyAlert[]>(MOCK_SAFETY_ALERTS);

  const active = alerts.filter((a) => !a.dismissed);
  const dismissed = alerts.filter((a) => a.dismissed);

  const handleDismiss = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, dismissed: true } : a))
    );
  };

  const highCount = active.filter((a) => a.severity === 'high' || a.severity === 'critical').length;
  const mediumCount = active.filter((a) => a.severity === 'medium').length;
  const lowCount = active.filter((a) => a.severity === 'low').length;

  return (
    <SafeScreen scrollable>
      <Header
        title="Safety Alerts"
        subtitle={`${active.length} active warning${active.length !== 1 ? 's' : ''}`}
        showBack
        backHref="/dashboard"
      />

      <div className="flex flex-col gap-5 pt-2 pb-24 text-left">
        {/* Statistics summary counts bar */}
        {active.length > 0 && (
          <div className="flex bg-dark-surface border border-dark-border rounded-2xl p-4 text-center select-none shrink-0">
            <div className="flex-1 flex flex-col gap-1">
              <span className="text-2xl font-extrabold text-danger leading-none">{highCount}</span>
              <span className="text-[10px] font-bold text-dark-text-muted uppercase tracking-wider">High Priority</span>
            </div>
            <div className="w-[1px] bg-dark-border my-1" />
            <div className="flex-1 flex flex-col gap-1">
              <span className="text-2xl font-extrabold text-warning leading-none">{mediumCount}</span>
              <span className="text-[10px] font-bold text-dark-text-muted uppercase tracking-wider">Medium</span>
            </div>
            <div className="w-[1px] bg-dark-border my-1" />
            <div className="flex-1 flex flex-col gap-1">
              <span className="text-2xl font-extrabold text-success leading-none">{lowCount}</span>
              <span className="text-[10px] font-bold text-dark-text-muted uppercase tracking-wider">Low</span>
            </div>
          </div>
        )}

        {/* Active Warning sections */}
        {active.length > 0 ? (
          <div className="flex flex-col">
            <h3 className="text-xs font-bold text-dark-text-secondary uppercase tracking-wider mb-3 select-none">
              Active Warnings
            </h3>
            <div className="flex flex-col">
              {active.map((alert) => (
                <AlertCard
                  key={alert.id}
                  alert={alert}
                  onDismiss={() => handleDismiss(alert.id)}
                />
              ))}
            </div>
          </div>
        ) : (
          /* Clear state card */
          <div className="flex flex-col items-center py-16 px-6 gap-3.5 text-center select-none">
            <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center text-3xl">
              ✅
            </div>
            <h3 className="text-lg font-bold text-dark-text leading-tight mt-1">All Clear!</h3>
            <p className="text-xs text-dark-text-secondary leading-relaxed max-w-xs">
              No safety alerts detected. Your medication profile looks clean.
            </p>
          </div>
        )}

        {/* Dismissed Warnings list */}
        {dismissed.length > 0 && (
          <div className="flex flex-col mt-2">
            <h3 className="text-xs font-bold text-dark-text-muted uppercase tracking-wider mb-3 select-none">
              Dismissed Warnings
            </h3>
            <div className="flex flex-col opacity-65">
              {dismissed.map((alert) => (
                <AlertCard key={alert.id} alert={alert} />
              ))}
            </div>
          </div>
        )}

        {/* Medical engine warning disclaimer */}
        <div className="bg-dark-surface border border-dark-border rounded-2xl p-4 flex select-none mt-2">
          <p className="text-[10.5px] text-dark-text-muted leading-relaxed text-center w-full font-medium">
            ⚕️ Powered by MedFlow Clinical Intelligence Engine. Always consult your physician before making medication decisions.
          </p>
        </div>
      </div>
    </SafeScreen>
  );
}
