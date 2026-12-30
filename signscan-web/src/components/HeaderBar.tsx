import React from 'react';
import { ArrowLeft, X } from 'lucide-react';

export type HeaderVariant =
  | 'white'
  | 'green'
  | 'peach'
  | 'purple'
  | 'quiz-admin'
  | 'detail-admin'
  | 'blue-rounded';

interface HeaderBarProps {
  title: string;
  subtitle?: string;
  variant?: HeaderVariant;
  onBack?: () => void;
  onClose?: () => void;
  rightSlot?: React.ReactNode;
  centered?: boolean;
}

const VARIANT_STYLES: Record<HeaderVariant, { bg: string; text: string; sub: string; shadow: string }> = {
  white: {
    bg: 'bg-white',
    text: 'text-[#1A1C1E]',
    sub: 'text-[#757575]',
    shadow: 'shadow-android-4',
  },
  green: {
    bg: 'bg-[#F1F8E9]',
    text: 'text-[#1A1C1E]',
    sub: 'text-[#5F6368]',
    shadow: 'shadow-none',
  },
  peach: {
    bg: 'bg-[#FDF7F2]',
    text: 'text-[#1A1C1E]',
    sub: 'text-[#757575]',
    shadow: 'shadow-none',
  },
  purple: {
    bg: 'bg-[#311B92]',
    text: 'text-white',
    sub: 'text-white/75',
    shadow: 'shadow-none',
  },
  'quiz-admin': {
    bg: 'bg-[#2D237A]',
    text: 'text-white',
    sub: 'text-white/75',
    shadow: 'shadow-none',
  },
  'detail-admin': {
    bg: 'bg-[#1A1147]',
    text: 'text-white',
    sub: 'text-white/75',
    shadow: 'shadow-none',
  },
  'blue-rounded': {
    bg: 'bg-[#4285F4] rounded-b-[24px]',
    text: 'text-white',
    sub: 'text-blue-100',
    shadow: 'shadow-android-4',
  },
};

export const HeaderBar: React.FC<HeaderBarProps> = ({
  title,
  subtitle,
  variant = 'white',
  onBack,
  onClose,
  rightSlot,
  centered = false,
}) => {
  const s = VARIANT_STYLES[variant];
  const isDark =
    variant === 'purple' ||
    variant === 'quiz-admin' ||
    variant === 'detail-admin' ||
    variant === 'blue-rounded';

  return (
    <header className={`sticky top-0 z-30 w-full ${s.bg} ${s.shadow}`}>
      <div className="mx-auto flex min-h-[68px] max-w-[768px] items-center justify-between px-5 py-3">
        <div className={`flex items-center gap-3 ${centered ? 'flex-1 justify-center relative' : 'min-w-0 flex-1'}`}>
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              aria-label="Back"
              className={`rounded-full p-1.5 transition hover:opacity-80 ${
                centered ? 'absolute left-0' : ''
              } ${isDark ? 'hover:bg-white/10 text-white' : 'hover:bg-black/5 text-[#1A1C1E]'}`}
            >
              <ArrowLeft className="h-6 w-6" />
            </button>
          )}
          <div className={centered ? 'text-center' : 'min-w-0'}>
            <h1 className={`truncate text-[20px] sm:text-[22px] font-bold leading-tight ${s.text}`}>
              {title}
            </h1>
            {subtitle && <p className={`mt-0.5 text-[13px] sm:text-[14px] ${s.sub}`}>{subtitle}</p>}
          </div>
        </div>

        {rightSlot ? (
          <div className="ml-2 flex items-center">{rightSlot}</div>
        ) : onClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className={`ml-2 rounded-full p-1.5 transition hover:opacity-80 ${
              isDark ? 'hover:bg-white/10 text-white' : 'hover:bg-black/5 text-[#1A1C1E]'
            }`}
          >
            <X className="h-6 w-6" />
          </button>
        ) : null}
      </div>
    </header>
  );
};
