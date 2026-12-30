import React from 'react';
import { useNavigate } from 'react-router-dom';
import splashLogo from '../../assets/splashscreen.png';

export const RoleSelectionPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#F5F7FA] p-6">
      <div className="w-full max-w-[400px] rounded-[24px] bg-white p-8 text-center shadow-android-8">
        <img
          src={splashLogo}
          alt="SIGNSCAN Logo"
          className="mx-auto h-[100px] w-[100px] object-contain"
        />
        <h1 className="mt-4 text-[28px] font-black tracking-tight text-[#1A1C1E]">
          SIGNSCAN
        </h1>
        <p className="mt-1 text-[14px] font-bold text-[#FF6D00]">
          Traffic Sign Detection System
        </p>

        <div className="mt-8 space-y-4">
          <button
            type="button"
            onClick={() => navigate('/admin/login')}
            className="h-[60px] w-full rounded-[12px] bg-[#2962FF] text-[16px] font-semibold text-white transition hover:bg-[#1E50DB] active:scale-[0.99]"
          >
            Admin
          </button>
          <button
            type="button"
            onClick={() => navigate('/user/login')}
            className="h-[60px] w-full rounded-[12px] bg-[#E0E0E0] text-[16px] font-semibold text-[#1A1C1E] transition hover:bg-[#D5D5D5] active:scale-[0.99]"
          >
            User
          </button>
        </div>
      </div>
    </div>
  );
};
