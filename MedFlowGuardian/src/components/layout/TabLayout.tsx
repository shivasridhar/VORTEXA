import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Home, FolderHeart, Clock, User } from 'lucide-react';

export default function TabLayout() {
  const location = useLocation();
  const path = location.pathname;

  const tabs = [
    { path: '/dashboard', label: 'Home', icon: Home },
    { path: '/vault', label: 'Vault', icon: FolderHeart },
    { path: '/timeline', label: 'Timeline', icon: Clock },
    { path: '/profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="flex-1 flex flex-col overflow-hidden h-full relative bg-dark-bg">
      {/* Scrollable Page Outlet Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Outlet />
      </div>

      {/* Bottom Nav Bar */}
      <div className="h-18 bg-dark-surface border-t border-dark-border flex items-center justify-around px-4 pb-2.5 pt-2 shrink-0 select-none z-10">
        {tabs.map((tab) => {
          const isActive = path === tab.path;
          const Icon = tab.icon;
          return (
            <Link
              key={tab.path}
              to={tab.path}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-primary/6 text-primary scale-[1.03]'
                  : 'text-dark-text-muted hover:text-dark-text'
              }`}
            >
              <Icon size={20} className={isActive ? 'stroke-[2.5px]' : 'stroke-[2px]'} />
              {isActive && (
                <span className="text-[11px] font-extrabold tracking-wider leading-none uppercase">
                  {tab.label}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
