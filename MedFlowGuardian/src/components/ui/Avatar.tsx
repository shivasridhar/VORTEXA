import React from 'react';

interface AvatarProps {
  name: string;
  size?: number;
  className?: string;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();
}

const avatarColors = [
  ['#3B82F6', '#6366F1'],
  ['#10B981', '#06B6D4'],
  ['#F59E0B', '#F97316'],
  ['#8B5CF6', '#EC4899'],
];

export function Avatar({ name, size = 44, className = '' }: AvatarProps) {
  const colorIdx = name.charCodeAt(0) % avatarColors.length;
  const [bg1, bg2] = avatarColors[colorIdx];
  const fontSize = size * 0.38;

  const style = {
    width: `${size}px`,
    height: `${size}px`,
    fontSize: `${fontSize}px`,
    background: `linear-gradient(135deg, ${bg1} 0%, ${bg2 || bg1} 100%)`,
  };

  return (
    <div
      style={style}
      className={`rounded-full flex items-center justify-center text-white font-bold select-none shrink-0 border border-dark-border/20 ${className}`}
    >
      {getInitials(name)}
    </div>
  );
}
