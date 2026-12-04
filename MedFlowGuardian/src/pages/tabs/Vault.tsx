import React, { useState } from 'react';
import { Pill, FlaskConical, Scan, Heart, AlertTriangle, ShieldCheck } from 'lucide-react';
import { SafeScreen } from '../../components/layout/SafeScreen';
import { Header } from '../../components/layout/Header';
import { RecordCard } from '../../components/records/RecordCard';
import { RecordType, HealthRecord } from '../../types/health';
import {
  MOCK_PRESCRIPTIONS,
  MOCK_LAB_REPORTS,
  MOCK_SCANS,
  MOCK_DIAGNOSES,
  MOCK_ALLERGIES,
  MOCK_VACCINATIONS,
} from '../../constants/mockData';

type VaultTab = {
  key: RecordType;
  label: string;
  icon: React.ComponentType<any>;
  records: HealthRecord[];
  color: string;
  bgActive: string;
};

const VAULT_TABS: VaultTab[] = [
  { key: 'prescription', label: 'Prescriptions', icon: Pill, records: MOCK_PRESCRIPTIONS as HealthRecord[], color: 'text-blue-500 border-blue-500', bgActive: 'bg-blue-500/10' },
  { key: 'lab_report', label: 'Lab Reports', icon: FlaskConical, records: MOCK_LAB_REPORTS as HealthRecord[], color: 'text-success border-success', bgActive: 'bg-success/10' },
  { key: 'scan', label: 'Scans', icon: Scan, records: MOCK_SCANS, color: 'text-purple border-purple', bgActive: 'bg-purple/10' },
  { key: 'diagnosis', label: 'Diagnoses', icon: Heart, records: MOCK_DIAGNOSES, color: 'text-warning border-warning', bgActive: 'bg-warning/10' },
  { key: 'allergy', label: 'Allergies', icon: AlertTriangle, records: MOCK_ALLERGIES, color: 'text-danger border-danger', bgActive: 'bg-danger/10' },
  { key: 'vaccination', label: 'Vaccinations', icon: ShieldCheck, records: MOCK_VACCINATIONS, color: 'text-health border-health', bgActive: 'bg-health/10' },
];

export default function Vault() {
  const [activeTab, setActiveTab] = useState<RecordType>('prescription');

  const currentTab = VAULT_TABS.find((t) => t.key === activeTab)!;
  const totalRecords = VAULT_TABS.reduce((sum, t) => sum + t.records.length, 0);

  const CurrentTabIcon = currentTab.icon;

  return (
    <SafeScreen className="px-0!">
      <Header
        title="Health Twin"
        subtitle={`${totalRecords} verified records`}
        rightAction={
          <div className="flex items-center gap-1 bg-success/10 border border-success/25 rounded-full px-2.5 py-1 text-success text-[10px] font-bold">
            <ShieldCheck size={11} />
            <span>Verified</span>
          </div>
        }
      />

      {/* Horizontal Tabs Slider */}
      <div className="flex gap-2 overflow-x-auto px-5 py-2.5 border-b border-dark-border select-none shrink-0 scrollbar-none">
        {VAULT_TABS.map((tab) => {
          const isActive = tab.key === activeTab;
          const TabIcon = tab.icon;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold shrink-0 cursor-pointer active:scale-95 transition-all ${
                isActive
                  ? `${tab.color} ${tab.bgActive} font-bold`
                  : 'bg-transparent border-transparent text-dark-text-muted hover:text-dark-text'
              }`}
            >
              <TabIcon size={14} />
              <span>{tab.label}</span>
              {tab.records.length > 0 && (
                <span
                  className={`inline-flex items-center justify-center min-w-4.5 h-4.5 text-[9px] font-bold rounded-full px-1.5 ${
                    isActive
                      ? `${tab.bgActive.replace('/10', '/20')} ${tab.color.split(' ')[0]}`
                      : 'bg-dark-surface2 text-dark-text-muted'
                  }`}
                >
                  {tab.records.length}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Scrollable Records Container */}
      <div className="flex-1 overflow-y-auto px-5 pt-4 pb-24">
        {currentTab.records.length === 0 ? (
          <div className="flex flex-col items-center text-center py-12 px-6 gap-3.5 select-none">
            <CurrentTabIcon size={44} className="text-dark-text-muted opacity-80" />
            <h3 className="text-base font-bold text-dark-text-secondary">No {currentTab.label}</h3>
            <p className="text-xs text-dark-text-muted leading-relaxed max-w-xs">
              Records are automatically added when a verified hospital uploads them to your Health Twin.
            </p>
          </div>
        ) : (
          <div className="flex flex-col">
            {currentTab.records.map((record) => (
              <RecordCard key={record.id} record={record} />
            ))}
          </div>
        )}
      </div>
    </SafeScreen>
  );
}
