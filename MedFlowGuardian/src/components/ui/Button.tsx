import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success' | 'outline';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  onPress?: () => void;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-gradient-to-r from-primary to-primary-light text-white shadow-xs border-transparent active:scale-[0.98]',
  secondary: 'bg-dark-surface2 text-dark-text border-dark-border/60 hover:bg-dark-surface3 active:scale-[0.98]',
  ghost: 'bg-transparent text-primary border-transparent hover:bg-dark-surface2 active:scale-[0.98]',
  danger: 'bg-danger/10 text-danger border-danger/25 hover:bg-danger/15 active:scale-[0.98]',
  success: 'bg-success/10 text-success border-success/25 hover:bg-success/15 active:scale-[0.98]',
  outline: 'bg-transparent text-dark-text-secondary border-dark-border hover:bg-dark-surface2 active:scale-[0.98]',
};

const sizeStyles = {
  sm: 'px-4 py-2.5 text-xs font-semibold rounded-xl gap-1.5',
  md: 'px-6 py-3.5 text-sm font-semibold rounded-2xl gap-2',
  lg: 'px-8 py-4.5 text-base font-bold rounded-2xl gap-2.5',
};

export function Button({
  label,
  onPress,
  onClick,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled = false,
  icon,
  className = '',
  ...props
}: ButtonProps) {
  
  const handlePress = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || loading) return;
    
    // Support haptic feel / click feedback in web
    if (onClick) {
      onClick(e);
    } else if (onPress) {
      onPress();
    }
  };

  const widthClass = fullWidth ? 'w-full' : 'w-auto';
  const disabledClass = (disabled || loading) ? 'opacity-50 cursor-not-allowed pointer-events-none' : 'cursor-pointer';

  return (
    <button
      onClick={handlePress}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center border text-center font-sans tracking-wide transition-all duration-150 ${widthClass} ${disabledClass} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {loading ? (
        <svg
          className="animate-spin h-5 w-5 text-current"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      ) : (
        <>
          {icon && <span className="flex items-center shrink-0">{icon}</span>}
          <span className="truncate leading-none">{label}</span>
        </>
      )}
    </button>
  );
}
