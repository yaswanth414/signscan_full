import React from 'react';

interface UserModuleCardProps {
  title: string;
  subtitle: string;
  iconBg: string;
  icon: React.ReactNode;
  onClick: () => void;
}

export const UserModuleCard: React.FC<UserModuleCardProps> = ({
  title,
  subtitle,
  iconBg,
  icon,
  onClick,
}) => (
  <button
    type="button"
    onClick={onClick}
    className="flex w-full items-center rounded-[16px] bg-white p-4 text-left shadow-android-4 transition hover:-translate-y-0.5 hover:shadow-android-6 active:scale-[0.99]"
  >
    <div
      className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-[16px] text-white"
      style={{ backgroundColor: iconBg }}
    >
      {icon}
    </div>
    <div className="ml-4 min-w-0 flex-1">
      <h3 className="text-[17px] font-bold text-black">{title}</h3>
      <p className="mt-0.5 text-[13px] text-[#757575]">{subtitle}</p>
    </div>
  </button>
);

interface AdminModuleCardProps {
  title: string;
  tileBg: string;
  iconColor: string;
  icon: React.ReactNode;
  onClick: () => void;
}

export const AdminModuleCard: React.FC<AdminModuleCardProps> = ({
  title,
  tileBg,
  iconColor,
  icon,
  onClick,
}) => (
  <button
    type="button"
    onClick={onClick}
    className="flex w-full flex-col items-center justify-center rounded-[16px] bg-white p-5 shadow-android-4 transition hover:-translate-y-0.5 hover:shadow-android-6 active:scale-[0.99]"
  >
    <div
      className="flex h-[64px] w-[64px] items-center justify-center rounded-[16px]"
      style={{ backgroundColor: tileBg, color: iconColor }}
    >
      {icon}
    </div>
    <span className="mt-3 text-[14px] font-bold text-[#1A1C1E]">{title}</span>
  </button>
);
