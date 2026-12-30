import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { User, UserRole } from '../types';

interface EditUserBottomSheetProps {
  user: User | null;
  onClose: () => void;
  onSave: (id: string, updates: { fullName: string; email: string; role: UserRole }) => void;
}

export const EditUserBottomSheet: React.FC<EditUserBottomSheetProps> = ({
  user,
  onClose,
  onSave,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('user');

  useEffect(() => {
    if (user) {
      setName(user.fullName);
      setEmail(user.email);
      setRole(user.role);
    }
  }, [user]);

  if (!user) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    onSave(user.id, { fullName: name, email, role });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="animate-slide-up w-full max-w-[480px] rounded-t-[28px] bg-white p-6 shadow-android-8 sm:rounded-[28px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-[22px] font-bold text-[#1A1C1E]">Edit User</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-1.5 text-[#757575] transition hover:bg-black/5"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-[14px] font-medium text-[#1A1C1E]">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-[52px] w-full rounded-[12px] border border-[#E9ECEF] bg-[#F8F9FA] px-4 text-[15px] text-[#1A1C1E] focus:border-[#2962FF] focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[14px] font-medium text-[#1A1C1E]">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-[52px] w-full rounded-[12px] border border-[#E9ECEF] bg-[#F8F9FA] px-4 text-[15px] text-[#1A1C1E] focus:border-[#2962FF] focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[14px] font-medium text-[#1A1C1E]">Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="h-[52px] w-full rounded-[12px] border border-[#E9ECEF] bg-[#F8F9FA] px-4 text-[15px] text-[#1A1C1E] focus:border-[#2962FF] focus:outline-none"
            >
              <option value="user">user</option>
              <option value="admin">admin</option>
            </select>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="h-[52px] flex-1 rounded-[12px] border border-[#E9ECEF] bg-white text-[15px] font-semibold text-[#1A1C1E] transition hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-[52px] flex-1 rounded-[12px] bg-[#2962FF] text-[15px] font-semibold text-white transition hover:bg-[#1E50DB]"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
