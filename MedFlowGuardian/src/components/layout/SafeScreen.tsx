import React from 'react';

interface SafeScreenProps {
  children: React.ReactNode;
  scrollable?: boolean;
  className?: string;
  isDark?: boolean;
}

export function SafeScreen({ children, scrollable = false, className = '' }: SafeScreenProps) {
  return (
    <div className="w-full flex-1 flex flex-col overflow-hidden bg-dark-bg">
      {scrollable ? (
        <div className={`flex-1 overflow-y-auto pb-24 px-5 ${className}`}>
          {children}
        </div>
      ) : (
        <div className={`flex-1 flex flex-col overflow-hidden px-5 ${className}`}>
          {children}
        </div>
      )}
    </div>
  );
}
