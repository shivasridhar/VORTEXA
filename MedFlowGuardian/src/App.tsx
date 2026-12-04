import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Onboarding from './pages/Onboarding';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import Aadhaar from './pages/auth/Aadhaar';
import HealthID from './pages/auth/HealthID';
import Dashboard from './pages/tabs/Dashboard';
import Vault from './pages/tabs/Vault';
import Timeline from './pages/tabs/Timeline';
import Profile from './pages/tabs/Profile';
import Alerts from './pages/Alerts';
import ConsentList from './pages/consent/ConsentList';
import ConsentDetails from './pages/consent/ConsentDetails';
import ConsentHistory from './pages/consent/ConsentHistory';
import TabLayout from './components/layout/TabLayout';

function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full bg-[#1E293B] flex items-center justify-center p-0 md:p-6 select-none font-sans antialiased text-dark-text selection:bg-accent selection:text-primary">
      {/* Sleek mobile phone shell container on desktop, full screen on mobile */}
      <div className="w-full min-h-screen md:min-h-[840px] md:h-[840px] md:max-w-[400px] md:rounded-[44px] md:border-[10px] md:border-[#0B0E17] bg-dark-bg md:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)] flex flex-col relative overflow-hidden">
        
        {/* Speaker Cutout / Dynamic Island mockup */}
        <div className="hidden md:flex absolute top-0 left-1/2 -translate-x-1/2 w-28 h-5.5 bg-[#0B0E17] rounded-b-2xl z-50 items-center justify-center pointer-events-none">
          <div className="w-1.5 h-1.5 rounded-full bg-slate-800 mr-2" />
          <div className="w-9 h-1 bg-slate-800 rounded-full" />
        </div>
        
        {/* Screen Content Wrapper */}
        <div className="flex-1 flex flex-col overflow-hidden w-full h-full pt-0 md:pt-3 bg-dark-bg">
          {children}
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <HashRouter>
      <AppShell>
        <Routes>
          {/* Auth/Onboarding Flows */}
          <Route path="/" element={<Onboarding />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/aadhaar" element={<Aadhaar />} />
          <Route path="/health-id" element={<HealthID />} />

          {/* Main Tab Views */}
          <Route element={<TabLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/vault" element={<Vault />} />
            <Route path="/timeline" element={<Timeline />} />
            <Route path="/profile" element={<Profile />} />
          </Route>

          {/* Independent Screen Views */}
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/consent" element={<ConsentList />} />
          <Route path="/consent/:id" element={<ConsentDetails />} />
          <Route path="/consent/history" element={<ConsentHistory />} />

          {/* Fallback redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppShell>
    </HashRouter>
  );
}

export default App;
