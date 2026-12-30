import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Brain,
  Clock,
  IndianRupee,
  Star,
  Upload,
  User,
} from 'lucide-react';
import splashLogo from '../../assets/splashscreen.png';
import { UserModuleCard } from '../../components/DashboardModuleCard';
import { useAppState } from '../../context/AppStateContext';

export const UserDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { session } = useAppState();
  const displayName = session.userName || 'User';

  return (
    <div className="min-h-screen w-full bg-[#F8F9FF]">
      {/* Top Toolbar */}
      <header className="sticky top-0 z-30 w-full bg-white shadow-android-4">
        <div className="mx-auto flex h-[72px] max-w-[768px] items-center justify-between px-4 sm:px-5">
          <div className="flex items-center gap-3">
            <img src={splashLogo} alt="SIGNSCAN" className="h-[40px] w-[40px] object-contain" />
            <div>
              <h1 className="text-[18px] font-bold leading-tight text-black">SIGNSCAN</h1>
              <p className="text-[11px] leading-tight text-[#757575]">Traffic Sign Detection</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/user/profile')}
            aria-label="Profile"
            className="flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#E3F2FD] text-[#4285F4] transition hover:bg-[#D2E7FB]"
          >
            <User className="h-[22px] w-[22px]" />
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[768px] p-5">
        <div className="mt-2">
          <h2 className="text-[24px] font-bold text-black">
            Welcome back, {displayName} ! 👋
          </h2>
          <p className="mt-2 text-[14px] text-[#757575]">
            Select a module to get started with traffic sign detection
          </p>
        </div>

        {/* 5 Module Cards */}
        <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2">
          <UserModuleCard
            title="Image Upload"
            subtitle="Detect signs from gallery images"
            iconBg="#A855F7"
            icon={<Upload className="h-7 w-7" />}
            onClick={() => navigate('/user/upload')}
          />
          <UserModuleCard
            title="Sign Library"
            subtitle="Browse all Indian traffic signs"
            iconBg="#10B981"
            icon={<BookOpen className="h-7 w-7" />}
            onClick={() => navigate('/user/library')}
          />
          <UserModuleCard
            title="Detection History"
            subtitle="View your past detections"
            iconBg="#F97316"
            icon={<Clock className="h-7 w-7" />}
            onClick={() => navigate('/user/history')}
          />
          <UserModuleCard
            title="Indian Traffic Fine"
            subtitle="View traffic violation fines and penalties"
            iconBg="#EF4444"
            icon={<IndianRupee className="h-7 w-7" />}
            onClick={() => navigate('/user/fines')}
          />
          <div className="md:col-span-2">
            <UserModuleCard
              title="Quiz & Learning"
              subtitle="Test your traffic sign knowledge"
              iconBg="#EC4899"
              icon={<Brain className="h-7 w-7" />}
              onClick={() => navigate('/user/quiz')}
            />
          </div>
        </div>

        {/* Go Premium Card */}
        <div className="mt-5 flex items-center rounded-[16px] bg-white p-4 shadow-android-4">
          <div className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-[14px] bg-[#0D9488] text-white">
            <Star className="h-7 w-7 fill-white" />
          </div>
          <div className="ml-4 min-w-0 flex-1">
            <h3 className="text-[17px] font-bold text-black">Go Premium</h3>
            <p className="text-[13px] text-[#757575]">Unlock all features</p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/user/subscription')}
            className="ml-3 rounded-[10px] bg-[#0D9488] px-4 py-2.5 text-[14px] font-bold text-white transition hover:bg-[#0F766E]"
          >
            Subscribe
          </button>
        </div>

        {/* About SIGNSCAN Card */}
        <div className="mt-5 mb-6 rounded-[16px] bg-[#4285F4] p-6 text-white">
          <h3 className="text-[18px] font-bold">About SIGNSCAN</h3>
          <p className="mt-3 text-[13px] leading-relaxed text-[#E3F2FD]">
            SIGNSCAN is a comprehensive traffic sign detection and learning platform designed to help
            users recognize and understand Indian traffic signs. Use AI-powered detection, learn
            from our extensive sign library, and test your knowledge with interactive quizzes.
          </p>
        </div>
      </main>
    </div>
  );
};
