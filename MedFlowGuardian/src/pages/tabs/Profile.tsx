import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  ChevronRight,
  Fingerprint,
  Key,
  FileClock,
  Moon,
  Bell,
  Languages,
  Info,
  Shield,
  FileText,
  LogOut,
  Droplet,
  Calendar,
  Heart,
  Phone,
} from 'lucide-react';
import { SafeScreen } from '../../components/layout/SafeScreen';
import { Card } from '../../components/ui/Card';
import { Avatar } from '../../components/ui/Avatar';
import { MOCK_PATIENT } from '../../constants/mockData';

interface SettingRowProps {
  icon: React.ComponentType<any>;
  label: string;
  value?: string;
  onClick?: () => void;
  rightElement?: React.ReactNode;
  destructive?: boolean;
}

function SettingRow({ icon: Icon, label, value, onClick, rightElement, destructive = false }: SettingRowProps) {
  const isClickable = !!onClick;
  return (
    <div
      onClick={onClick}
      className={`flex items-center justify-between px-4 py-3.5 select-none transition-colors ${
        isClickable ? 'cursor-pointer hover:bg-dark-surface2/60 active:bg-dark-surface2' : ''
      }`}
    >
      <div className="flex items-center gap-3 text-left">
        <div className={`w-8.5 h-8.5 rounded-xl flex items-center justify-center shrink-0 ${
          destructive ? 'bg-danger/10 text-danger' : 'bg-dark-surface2 text-dark-text-secondary'
        }`}>
          <Icon size={17} />
        </div>
        <span className={`text-[14.5px] font-semibold ${destructive ? 'text-danger' : 'text-dark-text'}`}>
          {label}
        </span>
      </div>
      
      <div className="flex items-center gap-2 select-none">
        {value && <span className="text-[12.5px] font-semibold text-dark-text-muted">{value}</span>}
        {rightElement}
        {!rightElement && isClickable && (
          <ChevronRight size={15} className={destructive ? 'text-danger/60' : 'text-dark-text-muted'} />
        )}
      </div>
    </div>
  );
}

export default function Profile() {
  const navigate = useNavigate();
  const [biometric, setBiometric] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);

  const handleLogout = () => {
    const confirm = window.confirm('Are you sure you want to sign out of your Health Twin?');
    if (confirm) {
      navigate('/login');
    }
  };

  return (
    <SafeScreen className="px-0!" scrollable>
      {/* Hero Header section */}
      <div className="bg-gradient-to-b from-[#DDF82A] to-[#FAFDF2] px-6 pt-5 pb-6 flex flex-col gap-5 text-left">
        <div className="flex items-center gap-4">
          <Avatar name={MOCK_PATIENT.name} size={72} />
          <div className="flex flex-col gap-0.5 min-w-0">
            <h2 className="text-xl font-extrabold text-dark-text tracking-tight truncate leading-tight font-display">
              {MOCK_PATIENT.name}
            </h2>
            <div className="flex items-center gap-1.5 mt-0.5">
              <ShieldCheck size={13} className="text-success shrink-0" />
              <span className="text-xs font-semibold text-dark-text-secondary font-mono tracking-wide">
                {MOCK_PATIENT.healthId}
              </span>
            </div>
          </div>
        </div>

        {/* Bio Chips row */}
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { icon: Droplet, value: MOCK_PATIENT.bloodGroup, label: 'Blood Group', color: 'text-danger border-danger/20' },
            { icon: Calendar, value: '31 yrs', label: 'Age', color: 'text-primary border-primary/20' },
            { icon: Heart, value: '82/100', label: 'Health Score', color: 'text-success border-success/20' },
          ].map((chip, idx) => {
            const ChipIcon = chip.icon;
            return (
              <div
                key={idx}
                className={`flex flex-col items-center bg-dark-surface border rounded-xl py-3 gap-1 ${chip.color}`}
              >
                <ChipIcon size={14} className="stroke-[2.5px]" />
                <span className="text-[14.5px] font-extrabold tracking-tight leading-tight">{chip.value}</span>
                <span className="text-[9.5px] font-bold text-dark-text-muted uppercase tracking-wider">{chip.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Emergency Contact */}
      <div className="px-5 mt-6 flex flex-col gap-3 text-left">
        <h3 className="text-xs font-bold text-dark-text-secondary uppercase tracking-wider select-none">
          Emergency Contact
        </h3>
        <Card variant="default" className="flex items-center gap-3.5 p-4">
          <div className="w-11 h-11 rounded-xl bg-danger/10 text-danger flex items-center justify-center shrink-0">
            <Phone size={20} className="fill-danger/10" />
          </div>
          <div className="flex-1 min-w-0 flex flex-col gap-0.5">
            <h4 className="text-[14.5px] font-bold text-dark-text truncate leading-tight">
              {MOCK_PATIENT.emergencyContact.name}
            </h4>
            <p className="text-xs text-dark-text-secondary truncate leading-none font-medium">
              {MOCK_PATIENT.emergencyContact.relation} · {MOCK_PATIENT.emergencyContact.phone}
            </p>
          </div>
        </Card>
      </div>

      {/* Security Settings Section */}
      <div className="px-5 mt-6 flex flex-col gap-3 text-left">
        <h3 className="text-xs font-bold text-dark-text-secondary uppercase tracking-wider select-none">
          Security
        </h3>
        <Card variant="default" className="p-0 gap-0 overflow-hidden divide-y divide-dark-border">
          <SettingRow
            icon={Fingerprint}
            label="Biometric Lock"
            rightElement={
              <input
                type="checkbox"
                checked={biometric}
                onChange={(e) => setBiometric(e.target.checked)}
                className="w-9 h-5 bg-dark-border rounded-full appearance-none relative checked:bg-primary transition-all duration-200 cursor-pointer after:absolute after:h-4 after:w-4 after:rounded-full after:bg-white after:top-0.5 after:left-0.5 checked:after:left-4.5 after:transition-all shrink-0"
              />
            }
          />
          <SettingRow icon={Key} label="Change PIN" onClick={() => {}} />
          <SettingRow icon={FileClock} label="Audit Log" onClick={() => navigate('/consent/history')} />
        </Card>
      </div>

      {/* Preferences Section */}
      <div className="px-5 mt-6 flex flex-col gap-3 text-left">
        <h3 className="text-xs font-bold text-dark-text-secondary uppercase tracking-wider select-none">
          Preferences
        </h3>
        <Card variant="default" className="p-0 gap-0 overflow-hidden divide-y divide-dark-border">
          <SettingRow
            icon={Moon}
            label="Dark Mode"
            rightElement={
              <input
                type="checkbox"
                checked={darkMode}
                onChange={(e) => setDarkMode(e.target.checked)}
                className="w-9 h-5 bg-dark-border rounded-full appearance-none relative checked:bg-accent-dark transition-all duration-200 cursor-pointer after:absolute after:h-4 after:w-4 after:rounded-full after:bg-white after:top-0.5 after:left-0.5 checked:after:left-4.5 after:transition-all shrink-0"
              />
            }
          />
          <SettingRow
            icon={Bell}
            label="Notifications"
            rightElement={
              <input
                type="checkbox"
                checked={notifications}
                onChange={(e) => setNotifications(e.target.checked)}
                className="w-9 h-5 bg-dark-border rounded-full appearance-none relative checked:bg-primary transition-all duration-200 cursor-pointer after:absolute after:h-4 after:w-4 after:rounded-full after:bg-white after:top-0.5 after:left-0.5 checked:after:left-4.5 after:transition-all shrink-0"
              />
            }
          />
          <SettingRow icon={Languages} label="Language" value="English" onClick={() => {}} />
        </Card>
      </div>

      {/* About Section */}
      <div className="px-5 mt-6 flex flex-col gap-3 text-left">
        <h3 className="text-xs font-bold text-dark-text-secondary uppercase tracking-wider select-none">
          About
        </h3>
        <Card variant="default" className="p-0 gap-0 overflow-hidden divide-y divide-dark-border">
          <SettingRow icon={Info} label="App Version" value="1.0.0" />
          <SettingRow icon={Shield} label="Privacy Policy" onClick={() => {}} />
          <SettingRow icon={FileText} label="Terms of Service" onClick={() => {}} />
        </Card>
      </div>

      {/* Sign Out Action */}
      <div className="px-5 mt-6 mb-24 text-left">
        <Card variant="default" className="p-0 overflow-hidden">
          <SettingRow icon={LogOut} label="Sign Out" onClick={handleLogout} destructive />
        </Card>
      </div>
    </SafeScreen>
  );
}
