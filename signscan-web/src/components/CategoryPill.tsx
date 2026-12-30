import React from 'react';
import { SignCategory } from '../types';

interface CategoryPillProps {
  category: SignCategory | string;
  /** Matches TrafficSignLibraryActivity yellow tint vs DetectionHistory amber tint */
  palette?: 'library' | 'history' | 'force-red' | 'force-blue';
  size?: 'sm' | 'md';
}

export const CategoryPill: React.FC<CategoryPillProps> = ({
  category,
  palette = 'history',
  size = 'md',
}) => {
  let bg = '#FFEBEE';
  let color = '#D32F2F';

  if (palette === 'force-red') {
    bg = '#FFEBEE';
    color = '#D32F2F';
  } else if (palette === 'force-blue') {
    bg = '#E3F2FD';
    color = '#1976D2';
  } else {
    const lower = category.toLowerCase();
    if (lower.includes('warn')) {
      if (palette === 'library') {
        bg = '#FFF9C4';
        color = '#FBC02D';
      } else {
        bg = '#FFF8E1';
        color = '#FF8F00';
      }
    } else if (lower.includes('info')) {
      bg = '#E3F2FD';
      color = '#1976D2';
    } else {
      bg = '#FFEBEE';
      color = '#D32F2F';
    }
  }

  const sizeClass =
    size === 'sm' ? 'px-3 py-1 text-[11px]' : 'px-4 py-1.5 text-[12px] sm:text-[13px]';

  return (
    <span
      className={`inline-flex items-center rounded-[20px] font-bold leading-none ${sizeClass}`}
      style={{ backgroundColor: bg, color }}
    >
      {category}
    </span>
  );
};
