import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail } from 'lucide-react';
import splashLogo from '../../assets/splashscreen.png';
import { PasswordInput } from '../../components/PasswordInput';
import { useAppState } from '../../context/AppStateContext';

export const UserLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { loginUser, showToast } = useAppState();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    let hasError = false;
    setEmailError('');
    setPasswordError('');

    if (!email.trim()) {
      setEmailError('Email is required');
      hasError = true;
    }
    if (!password) {
      setPasswordError('Password is required');
      hasError = true;
    }
    if (hasError) return;

    setLoading(true);
    const res = await loginUser(email, password);
    setLoading(false);
    if (res.ok) {
      navigate('/user/dashboard', { replace: true });
    } else {
      showToast(res.error ?? 'Invalid credentials');
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-[#F5F5F5] p-6">
      <div className="w-full max-w-[420px] rounded-[12px] bg-white p-8 shadow-android-8">
        <div className="text-center">
          <img
            src={splashLogo}
            alt="SIGNSCAN Logo"
            className="mx-auto h-[100px] w-[100px] object-contain"
          />
          <h1 className="mt-3 text-[22px] font-black text-black">SIGNSCAN</h1>
          <p className="mt-1 text-[14px] font-bold text-[#D1874B]">
            Traffic Sign Detection System
          </p>
        </div>

        {/* Tab Row */}
        <div className="mt-6 flex gap-3">
          <button
            type="button"
            className="h-[54px] flex-1 rounded-[8px] bg-[#4285F4] text-[15px] font-semibold text-white"
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => navigate('/user/signup', { replace: true })}
            className="h-[54px] flex-1 rounded-[8px] bg-[#E0E0E0] text-[15px] font-semibold text-[#757575] transition hover:bg-[#D5D5D5]"
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-[14px] font-medium text-[#1A1C1E]">Email</label>
            <div className="flex h-[54px] w-full items-center rounded-[8px] bg-white px-4 shadow-android-2">
              <Mail className="mr-3 h-5 w-5 shrink-0 text-[#9E9E9E]" />
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError('');
                }}
                placeholder="Enter your email"
                className="w-full bg-transparent text-[15px] text-[#1A1C1E] placeholder-[#9E9E9E] focus:outline-none"
              />
            </div>
            {emailError && <p className="mt-1 text-[12px] text-[#E53935]">{emailError}</p>}
          </div>

          <div>
            <label className="mb-1.5 block text-[14px] font-medium text-[#1A1C1E]">Password</label>
            <PasswordInput
              value={password}
              onChange={(v) => {
                setPassword(v);
                setPasswordError('');
              }}
              placeholder="Enter your password"
              showLeadingIcon
              variant="card"
              error={passwordError}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 h-[60px] w-full rounded-[12px] bg-[#4285F4] text-[16px] font-semibold text-white transition hover:bg-[#3372DB] active:scale-[0.99] disabled:opacity-70"
          >
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>

        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => navigate('/user/forgot-password')}
            className="text-[14px] font-bold text-[#4285F4] hover:underline"
          >
            Forgot Password?
          </button>
        </div>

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
        Sign in with your registered SignScan account
      </p>
    </div>
  );
};
