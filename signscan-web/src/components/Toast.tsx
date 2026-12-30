import React from 'react';
import { useAppState } from '../context/AppStateContext';

export const Toast: React.FC = () => {
  const { toast } = useAppState();
  if (!toast) return null;

  return (
    <div
      key={toast.id}
      className="animate-toast fixed bottom-6 left-1/2 z-[100] max-w-[90vw] -translate-x-1/2 rounded-full bg-[#323232] px-5 py-2.5 text-center text-[14px] font-medium text-white shadow-android-6"
    >
      {toast.message}
    </div>
  );
};
