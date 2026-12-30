import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail } from 'lucide-react';
import splashLogo from '../../assets/splashscreen.png';
import { PasswordInput } from '../../components/PasswordInput';
import { useAppState } from '../../context/AppStateContext';

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { loginAdmin, showToast } = useAppState();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [loading, setLoading] = useState(false);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      showToast('Please enter all details');
      return;
    }
    setLoading(true);
    const res = await loginAdmin(email, password);
    setLoading(false);
    if (res.ok) {
      navigate('/admin/dashboard', { replace: true });
    } else {
      showToast(res.error ?? 'Invalid Email or Password');
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-[#F5F7FA] p-6">
      <div className="w-full max-w-[420px] rounded-[24px] bg-white p-6 shadow-android-8">
        <div className="text-center">
          <img
            src={splashLogo}
            alt="SIGNSCAN Logo"
            className="mx-auto h-[80px] w-[80px] object-contain"
          />
          <h1 className="mt-3 text-[24px] font-black text-[#1A1C1E]">Admin Login</h1>
          <p className="mt-1 text-[14px] text-[#9E9E9E]">Sign in to manage the system</p>
        </div>

        <form onSubmit={handleSignIn} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-[14px] font-medium text-[#1A1C1E]">
              Email Address
            </label>
            <div className="flex h-[48px] w-full items-center rounded-[12px] border border-[#E9ECEF] bg-[#F8F9FA] px-4">
              <Mail className="mr-3 h-5 w-5 shrink-0 text-[#9E9E9E]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@signscan.com"
                className="w-full bg-transparent text-[15px] text-[#1A1C1E] placeholder-[#9E9E9E] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-[14px] font-medium text-[#1A1C1E]">Password</label>
            <PasswordInput
              value={password}
              onChange={setPassword}
              placeholder="••••••••"
              showLeadingIcon
              variant="bordered"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 h-[56px] w-full rounded-[12px] bg-[#2962FF] text-[16px] font-semibold text-white transition hover:bg-[#1E50DB] active:scale-[0.99] disabled:opacity-70"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <button
          type="button"
          onClick={() => navigate('/role-selection', { replace: true })}
          className="mx-auto mt-5 flex items-center gap-2 text-[14px] text-[#757575] transition hover:text-[#1A1C1E]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to role selection</span>
        </button>
      </div>

      <p className="mt-4 text-center text-[12px] text-[#757575]">
        Sign in with your Django staff/admin account
      </p>
    </div>
  );
};
