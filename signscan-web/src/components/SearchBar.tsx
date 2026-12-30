import React from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  placeholder: string;
  roundedClass?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder,
  roundedClass = 'rounded-[12px]',
}) => (
  <div className={`flex h-[48px] w-full items-center bg-[#F5F5F5] px-4 ${roundedClass}`}>
    <Search className="mr-3 h-5 w-5 shrink-0 text-[#9E9E9E]" />
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full bg-transparent text-[15px] text-[#1A1C1E] placeholder-[#9E9E9E] focus:outline-none"
    />
  </div>
);
