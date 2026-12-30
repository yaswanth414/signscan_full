import React from 'react';
import { ListFilter } from 'lucide-react';

interface FilterChipsProps {
  options: string[];
  active: string;
  onSelect: (opt: string) => void;
  activeColor: string;
  inactiveBg?: string;
  inactiveBorder?: boolean;
  showFilterIcon?: boolean;
}

export const FilterChips: React.FC<FilterChipsProps> = ({
  options,
  active,
  onSelect,
  activeColor,
  inactiveBg = '#F5F5F5',
  inactiveBorder = false,
  showFilterIcon = false,
}) => (
  <div className="no-scrollbar flex items-center gap-2.5 overflow-x-auto pb-1">
    {showFilterIcon && <ListFilter className="mr-1 h-5 w-5 shrink-0 text-[#757575]" />}
    {options.map((opt) => {
      const isActive = active === opt;
      return (
        <button
          key={opt}
          type="button"
          onClick={() => onSelect(opt)}
          className={`h-[40px] shrink-0 rounded-[8px] px-4 text-[14px] font-medium transition ${
            isActive ? 'text-white' : 'text-[#757575]'
          }`}
          style={{
            backgroundColor: isActive ? activeColor : inactiveBg,
            border: !isActive && inactiveBorder ? '1px solid #E0E0E0' : '1px solid transparent',
          }}
        >
          {opt}
        </button>
      );
    })}
  </div>
);
