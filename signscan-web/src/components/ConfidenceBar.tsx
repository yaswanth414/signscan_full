import React from 'react';

interface ConfidenceBarProps {
  value: number; // 0-100
  heightClass?: string;
  showLabel?: boolean;
  labelSpacing?: boolean;
}

export const ConfidenceBar: React.FC<ConfidenceBarProps> = ({
  value,
  heightClass = 'h-[8px]',
  showLabel = true,
  labelSpacing = true,
}) => {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className="flex w-full items-center gap-3">
      <div className={`flex-1 overflow-hidden rounded-[10px] bg-[#F5F5F5] ${heightClass}`}>
        <div
          className="gradient-confidence-fill h-full rounded-[10px] transition-all duration-300"
          style={{ width: `${clamped}%` }}
        />
      </div>
      {showLabel && (
        <span className="shrink-0 text-[14px] font-bold text-[#1A1C1E]">
          {labelSpacing ? `${clamped} %` : `${clamped}%`}
        </span>
      )}
    </div>
  );
};
