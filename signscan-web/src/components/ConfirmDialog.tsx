import React from 'react';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  title,
  message,
  confirmLabel = 'Delete',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6"
      onClick={onCancel}
    >
      <div
        className="animate-fade-in w-full max-w-[360px] rounded-[20px] bg-white p-6 shadow-android-8"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-[20px] font-bold text-[#1A1C1E]">{title}</h3>
        <p className="mt-2.5 text-[15px] leading-relaxed text-[#5F6368]">{message}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-[10px] px-4 py-2 text-[14px] font-semibold text-[#5F6368] transition hover:bg-black/5"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-[10px] bg-[#E53935] px-5 py-2 text-[14px] font-semibold text-white transition hover:bg-[#C62828]"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
