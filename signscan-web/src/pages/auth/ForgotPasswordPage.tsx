import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PasswordInput } from '../../components/PasswordInput';
import { useAppState } from '../../context/AppStateContext';

export const ForgotPasswordPage: React.FC = () => {
  const navigate = useNavigate();
  const { resetPassword, showToast } = useAppState();

  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; newPw?: string; confirmPw?: string }>({});

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};
    if (!email.trim()) nextErrors.email = 'Email is required';
    if (!newPassword) nextErrors.newPw = 'New password is required';
    if (!confirmPassword) nextErrors.confirmPw = 'Confirm password is required';
    else if (newPassword && confirmPassword !== newPassword) {
      nextErrors.confirmPw = 'Passwords do not match';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setLoading(true);
    const res = await resetPassword(email, newPassword, confirmPassword);
    setLoading(false);
    if (res.ok) {
      navigate('/user/login', { replace: true });
    } else {
      showToast(res.error ?? 'Could not reset password');
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#F5F5F5]">
      <div className="h-[180px] w-full bg-[#4285F4]">
        <div className="mx-auto max-w-[460px] px-6 pt-16">
          <h1 className="text-[28px] font-bold text-white">Forgot Password</h1>
        </div>
      </div>

      <div className="mx-auto -mt-10 max-w-[460px] px-6 pb-10">
        <div className="rounded-[12px] bg-white p-6 shadow-android-8">
          <p className="text-[14px] text-[#757575]">
            Enter your account email to reset your password
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors((p) => ({ ...p, email: undefined }));
                }}
                placeholder="Email address"
                className="h-[54px] w-full rounded-[8px] bg-[#F5F5F5] px-4 text-[15px] text-[#1A1C1E] placeholder-[#9E9E9E] focus:outline-none"
              />
              {errors.email && <p className="mt-1 text-[12px] text-[#E53935]">{errors.email}</p>}
            </div>

            <PasswordInput
              value={newPassword}
              onChange={(v) => {
                setNewPassword(v);
                setErrors((p) => ({ ...p, newPw: undefined }));
              }}
              placeholder="New password"
              variant="flat"
              error={errors.newPw}
            />

            <PasswordInput
              value={confirmPassword}
              onChange={(v) => {
                setConfirmPassword(v);
                setErrors((p) => ({ ...p, confirmPw: undefined }));
              }}
              placeholder="Confirm password"
              variant="flat"
              error={errors.confirmPw}
            />

            <button
              type="submit"
              disabled={loading}
              className="mt-2 h-[54px] w-full rounded-[8px] bg-[#4285F4] text-[16px] font-semibold text-white transition hover:bg-[#3372DB] disabled:opacity-70"
            >
              {loading ? 'Resetting...' : 'Reset Password'}
            </button>

            <button
              type="button"
              onClick={() => navigate('/user/login', { replace: true })}
              className="w-full py-2 text-center text-[14px] font-medium text-[#757575] transition hover:text-[#1A1C1E]"
            >
              Back to Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
