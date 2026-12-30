import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { HeaderBar } from '../../components/HeaderBar';
import { EditUserBottomSheet } from '../../components/EditUserBottomSheet';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { useAppState } from '../../context/AppStateContext';
import { User } from '../../types';

export const ManageUsersPage: React.FC = () => {
  const navigate = useNavigate();
  const { users, loadingUsers, refreshUsers, updateUser, deleteUser } = useAppState();
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [deletingUser, setDeletingUser] = useState<User | null>(null);

  useEffect(() => {
    void refreshUsers();
  }, [refreshUsers]);

  return (
    <div className="min-h-screen w-full bg-[#311B92] pb-24">
      <HeaderBar
        title="Manage Users"
        variant="purple"
        onBack={() => navigate('/admin/dashboard')}
      />

      <main className="mx-auto max-w-[640px] space-y-3.5 p-5 pt-2">
        {loadingUsers && users.length === 0 && (
          <div className="rounded-[12px] bg-white/10 p-8 text-center text-white">
            Loading users...
          </div>
        )}
        {users.map((user) => (
          <div key={user.id} className="rounded-[12px] bg-white p-5 shadow-android-4">
            <h3 className="text-[19px] font-bold text-[#1A1C1E]">{user.fullName}</h3>
            <p className="mt-1 text-[15px] text-[#757575]">{user.email}</p>
            <p className="mt-1 text-[14px] italic text-[#757575]">Role: {user.role}</p>

            <div className="mt-4 flex items-center gap-6">
              <button
                type="button"
                onClick={() => setEditingUser(user)}
                className="text-[14px] font-bold uppercase text-[#311B92] hover:underline"
              >
                EDIT
              </button>
              <button
                type="button"
                onClick={() => setDeletingUser(user)}
                className="text-[14px] font-bold uppercase text-[#F44336] hover:underline"
              >
                DELETE
              </button>
            </div>
          </div>
        ))}
      </main>

      <button
        type="button"
        onClick={() => navigate('/admin/users/add')}
        aria-label="Add User"
        className="fixed bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#4527A0] text-white shadow-android-8 transition hover:bg-[#5E35B1] active:scale-95"
      >
        <Plus className="h-7 w-7" />
      </button>

      <EditUserBottomSheet
        user={editingUser}
        onClose={() => setEditingUser(null)}
        onSave={(id, updates) => {
          void updateUser(id, updates);
        }}
      />

      <ConfirmDialog
        open={deletingUser !== null}
        title="Delete User"
        message="Are you sure you want to delete this user?"
        confirmLabel="Delete"
        onConfirm={() => {
          if (deletingUser) void deleteUser(deletingUser.id);
          setDeletingUser(null);
        }}
        onCancel={() => setDeletingUser(null)}
      />
    </div>
  );
};
