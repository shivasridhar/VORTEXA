import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

interface HeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  rightAction?: React.ReactNode;
  className?: string;
  isDark?: boolean;
  backHref?: string;
}

export function Header({
  title,
  subtitle,
  showBack = false,
  rightAction,
  className = '',
  backHref,
}: HeaderProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (backHref) {
      navigate(backHref);
    } else {
      // In a SPA, if there's no history, going back -1 could leave the page.
      // We fall back to dashboard / main view if we can't go back, but standard history is fine.
      if (window.history.length > 1) {
        navigate(-1);
      } else {
        navigate('/dashboard');
      }
    }
  };

  return (
    <div className={`flex items-center justify-between px-5 py-4 w-full bg-dark-bg shrink-0 ${className}`}>
      <div className="flex items-center gap-3 flex-1 min-w-0">
        {showBack && (
          <button
            onClick={handleBack}
            className="w-9 h-9 rounded-full bg-dark-surface2 flex items-center justify-center text-dark-text border border-dark-border cursor-pointer active:scale-95 transition-transform"
            aria-label="Go back"
          >
            <ChevronLeft size={20} />
          </button>
        )}
        <div className="min-w-0">
          <h2 className="text-xl font-bold tracking-tight text-dark-text leading-tight truncate">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs text-dark-text-secondary mt-0.5 truncate font-medium">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {rightAction && <div className="ml-3 shrink-0">{rightAction}</div>}
    </div>
  );
}
