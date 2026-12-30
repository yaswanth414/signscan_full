import React, { useState } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';

interface PasswordInputProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  showLeadingIcon?: boolean;
  variant?: 'card' | 'bordered' | 'flat';
  error?: string;
}

export const PasswordInput: React.FC<PasswordInputProps> = ({
  value,
  onChange,
  placeholder = 'Enter your password',
  showLeadingIcon = false,
  variant = 'card',
  error,
}) => {
  const [visible, setVisible] = useState(false);

  const containerStyle =
    variant === 'card'
      ? 'h-[54px] rounded-[8px] bg-white shadow-android-2'
      : variant === 'bordered'
      ? 'h-[48px] rounded-[12px] bg-[#F8F9FA] border border-[#E9ECEF]'
      : 'h-[54px] rounded-[8px] bg-[#F5F5F5]';

  return (
    <div>
      <div className={`flex w-full items-center px-4 ${containerStyle}`}>
        {showLeadingIcon && <Lock className="mr-3 h-5 w-5 shrink-0 text-[#9E9E9E]" />}
        <input
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent text-[15px] text-[#1A1C1E] placeholder-[#9E9E9E] focus:outline-none"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          className="ml-2 text-[#757575] transition hover:text-[#1A1C1E]"
        >
          {visible ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
        </button>
      </div>
      {error && <p className="mt-1 text-[12px] text-[#E53935]">{error}</p>}
    </div>
  );
};
