import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Mail, ShieldCheck, User } from 'lucide-react';
import { HeaderBar } from '../../components/HeaderBar';
import { useAppState } from '../../context/AppStateContext';

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { session, logout } = useAppState();

  const handleLogout = () => {
    logout();
    navigate('/user/login', { replace: true });
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-white">
      <HeaderBar
        title="Profile"
        variant="blue-rounded"
        centered
        onBack={() => navigate('/user/dashboard')}
      />

      <main className="mx-auto flex w-full max-w-[480px] flex-1 flex-col justify-between p-6">
        <div className="mt-4">
          <div className="flex items-center gap-4 py-4">
            <User className="h-8 w-8 shrink-0 text-[#673AB7]" />
            <div>
              <p className="text-[14px] text-[#757575]">Name</p>
              <p className="text-[18px] font-bold text-black">
                {session.userName || 'Aarav Sharma'}
              </p>
            </div>
          </div>
          <div className="ml-12 h-px bg-[#F0F0F0]" />

          <div className="flex items-center gap-4 py-4">
            <Mail className="h-8 w-8 shrink-0 text-[#673AB7]" />
            <div>
              <p className="text-[14px] text-[#757575]">Email</p>
              <p className="text-[18px] font-bold text-black">
                {session.userEmail || 'user@signscan.com'}
              </p>
            </div>
          </div>
          <div className="ml-12 h-px bg-[#F0F0F0]" />

          <div className="flex items-center gap-4 py-4">
            <ShieldCheck className="h-8 w-8 shrink-0 text-[#673AB7]" />
            <div>
              <p className="text-[14px] text-[#757575]">Role</p>
              <p className="text-[18px] font-bold capitalize text-black">
                {session.userRole || 'user'}
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="mb-4 flex h-[64px] w-full items-center justify-center gap-3 rounded-[16px] bg-[#4285F4] text-[18px] font-bold text-white shadow-android-4 transition hover:bg-[#3372DB]"
        >
          <LogOut className="h-[26px] w-[26px]" />
          <span>Logout</span>
        </button>
      </main>
    </div>
  );
};
