import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ClipboardList,
  DollarSign,
  LogIn,
  LogOut,
  Monitor,
  Users,
} from 'lucide-react';
import { AdminModuleCard } from '../../components/DashboardModuleCard';
import { useAppState } from '../../context/AppStateContext';

export const AdminDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { logout } = useAppState();

  const handleSignOut = () => {
    logout();
    navigate('/role-selection', { replace: true });
  };

  return (
    <div className="min-h-screen w-full bg-[#F5F7FA]">
      <main className="mx-auto max-w-[600px] p-5">
        {/* Welcome Card */}
        <div className="mb-5 flex items-center justify-between rounded-[24px] bg-white p-6 shadow-android-6">
          <div>
            <p className="text-[20px] font-bold leading-snug text-[#1A1C1E]">Welcome,</p>
            <p className="text-[20px] font-bold leading-snug text-[#1A1C1E]">Admin!</p>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className="flex items-center gap-2 rounded-[12px] bg-[#E53935] px-4 py-2.5 text-[14px] font-medium text-white transition hover:bg-[#C62828]"
          >
            <LogOut className="h-5 w-5" />
            <span>Sign Out</span>
          </button>
        </div>

        {/* 5 Management Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <AdminModuleCard
            title="Manage Fines"
            tileBg="#E3F2FD"
            iconColor="#1E88E5"
            icon={<DollarSign className="h-8 w-8" />}
            onClick={() => navigate('/admin/fines')}
          />
          <AdminModuleCard
            title="Manage Users"
            tileBg="#FCE4EC"
            iconColor="#D81B60"
            icon={<Users className="h-8 w-8" />}
            onClick={() => navigate('/admin/users')}
          />
          <AdminModuleCard
            title="Monitor Detections"
            tileBg="#FFF8E1"
            iconColor="#FBC02D"
            icon={<Monitor className="h-8 w-8" />}
            onClick={() => navigate('/admin/detections')}
          />
          <AdminModuleCard
            title="Login Activity"
            tileBg="#F3E5F5"
            iconColor="#8E24AA"
            icon={<LogIn className="h-8 w-8" />}
            onClick={() => navigate('/admin/login-logs')}
          />
          <div className="sm:col-span-2">
            <AdminModuleCard
              title="Quiz Results"
              tileBg="#FFF3E0"
              iconColor="#F4511E"
              icon={<ClipboardList className="h-8 w-8" />}
              onClick={() => navigate('/admin/quiz-results')}
            />
          </div>
        </div>
      </main>
    </div>
  );
};
