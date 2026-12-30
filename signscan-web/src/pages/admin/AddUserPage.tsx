import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeaderBar } from '../../components/HeaderBar';
import { useAppState } from '../../context/AppStateContext';

export const AddUserPage: React.FC = () => {
  const navigate = useNavigate();
  const { addUser, showToast } = useAppState();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('user');
  const [password, setPassword] = useState('');

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !password) {
      showToast('Name, email, and password are required');
      return;
    }
    const normalizedRole = role.trim().toLowerCase() === 'admin' ? 'admin' : 'user';
    setSubmitting(true);
    const res = await addUser({
      fullName: fullName.trim(),
      email: email.trim(),
      role: normalizedRole,
      password,
    });
    setSubmitting(false);
    if (res.ok) {
      navigate('/admin/users', { replace: true });
    } else {
      showToast(res.error ?? 'Failed to add user');
    }
  };

  const inputClass =
    'h-[48px] w-full rounded-[12px] border border-[#E9ECEF] bg-[#F8F9FA] px-4 text-[15px] text-[#1A1C1E] placeholder-[#9E9E9E] focus:border-[#4527A0] focus:outline-none';

  return (
    <div className="min-h-screen w-full bg-white">
      <HeaderBar
        title="Add New User"
        variant="white"
        centered
        onClose={() => navigate('/admin/users')}
      />

      <main className="mx-auto max-w-[520px] p-6">
        <p className="text-center text-[14px] text-[#757575]">
          Create a new user account in the system.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-[14px] font-medium text-[#1A1C1E]">Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter full name"
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[14px] font-medium text-[#1A1C1E]">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email address"
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[14px] font-medium text-[#1A1C1E]">Role</label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Role (e.g., admin, user)"
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[14px] font-medium text-[#1A1C1E]">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className={inputClass}
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={() => navigate('/admin/users')}
              className="rounded-[8px] px-5 py-2.5 text-[14px] font-bold uppercase text-black transition hover:bg-black/5"
            >
              CANCEL
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-[8px] bg-[#4527A0] px-6 py-2.5 text-[14px] font-semibold text-white transition hover:bg-[#5E35B1] disabled:opacity-70"
            >
              {submitting ? 'Saving...' : 'Add User'}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};
