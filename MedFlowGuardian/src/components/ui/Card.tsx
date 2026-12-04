import React from 'react';

interface CardProps {
  children: React.ReactNode;
  gradient?: readonly [string, string, ...string[]];
  variant?: 'default' | 'elevated' | 'outlined' | 'glass';
  className?: string;
  onClick?: () => void;
}

export function Card({
  children,
  gradient,
  variant = 'default',
  className = '',
  onClick,
}: CardProps) {
  const isClickable = !!onClick;
  
  const baseClasses = `rounded-2xl p-4 overflow-hidden transition-all duration-200 ${
    isClickable ? 'cursor-pointer active:scale-[0.99] hover:shadow-sm' : ''
  }`;

  if (gradient) {
    const gradientStyle = {
      backgroundImage: `linear-gradient(135deg, ${gradient[0]} 0%, ${gradient[1] || gradient[0]} 100%)`,
    };
    return (
      <div
        style={gradientStyle}
        className={`${baseClasses} text-white ${className}`}
        onClick={onClick}
      >
        {children}
      </div>
    );
  }

  const variantClasses = {
    default: 'bg-dark-surface border border-dark-border',
    elevated: 'bg-dark-surface2 border border-dark-border/60 shadow-xs',
    outlined: 'bg-transparent border border-dark-border',
    glass: 'bg-dark-surface/85 backdrop-blur-md border border-dark-border/40',
  }[variant];

  return (
    <div
      className={`${baseClasses} ${variantClasses} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
