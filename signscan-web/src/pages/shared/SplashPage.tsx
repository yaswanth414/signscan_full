import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import splashLogo from '../../assets/splashscreen.png';

export const SplashPage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      navigate('/role-selection', { replace: true });
    }, 500);
    return () => window.clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-white p-6 text-center">
      <img
        src={splashLogo}
        alt="SIGNSCAN Logo"
        className="h-[240px] w-[240px] object-contain"
      />
      <h1 className="mt-4 text-[36px] font-black tracking-tight text-[#1A1C1E]">
        SIGNSCAN
      </h1>
      <p className="mt-2 text-[18px] font-medium text-[#F97316]">
        Traffic Sign Detection System
      </p>
    </div>
  );
};
