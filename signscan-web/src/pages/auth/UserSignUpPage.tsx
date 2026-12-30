import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import splashLogo from '../../assets/splashscreen.png';
import { PasswordInput } from '../../components/PasswordInput';
import { useAppState } from '../../context/AppStateContext';

export const UserSignUpPage: React.FC = () => {
  const navigate = useNavigate();
  const { registerUser, showToast } = useAppState();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !password) {
      showToast('Please fill all fields');
      return;
    }
    setLoading(true);
    const res = await registerUser(fullName, email, password);
    setLoading(false);
    if (res.ok) {
      navigate('/user/login', { replace: true });
    } else {
      showToast(res.error ?? 'Registration failed');
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#F5F5F5] p-6">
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
            onClick={() => navigate('/user/login', { replace: true })}
            className="h-[54px] flex-1 rounded-[8px] bg-[#E0E0E0] text-[15px] font-semibold text-[#757575] transition hover:bg-[#D5D5D5]"
          >
            Sign In
          </button>
          <button
            type="button"
            className="h-[54px] flex-1 rounded-[8px] bg-[#4285F4] text-[15px] font-semibold text-white"
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-[14px] font-medium text-[#1A1C1E]">Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your name"
              className="h-[54px] w-full rounded-[8px] bg-white px-4 text-[15px] text-[#1A1C1E] placeholder-[#9E9E9E] shadow-android-2 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[14px] font-medium text-[#1A1C1E]">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="h-[54px] w-full rounded-[8px] bg-white px-4 text-[15px] text-[#1A1C1E] placeholder-[#9E9E9E] shadow-android-2 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[14px] font-medium text-[#1A1C1E]">Password</label>
            <PasswordInput
              value={password}
              onChange={setPassword}
              placeholder="Enter your password"
              variant="card"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 h-[60px] w-full rounded-[12px] bg-[#4285F4] text-[16px] font-semibold text-white transition hover:bg-[#3372DB] active:scale-[0.99] disabled:opacity-70"
          >
            {loading ? 'Creating...' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
};
