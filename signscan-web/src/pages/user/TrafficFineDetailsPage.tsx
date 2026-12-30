import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { useAppState } from '../../context/AppStateContext';

interface TrafficFineDetailsPageProps {
  isAdmin?: boolean;
}

export const TrafficFineDetailsPage: React.FC<TrafficFineDetailsPageProps> = ({
  isAdmin = false,
}) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { fines, loadingFines, refreshFines, deleteFine } = useAppState();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const fine = fines.find((f) => f.id === id);

  useEffect(() => {
    if (fines.length === 0) void refreshFines(isAdmin);
  }, [fines.length, isAdmin, refreshFines]);

  if (!fine) {
    return (
      <div className="min-h-screen w-full bg-[#EBE5F5] p-8 text-center">
        <p className="text-[#1A1C1E]">
          {loadingFines ? 'Loading traffic fine...' : 'Traffic fine not found.'}
        </p>
        <button
          type="button"
          onClick={() => navigate(isAdmin ? '/admin/fines' : '/user/fines', { replace: true })}
          className="mt-4 rounded-[32px] bg-[#37474F] px-8 py-3 font-semibold text-white"
        >
          Back
        </button>
      </div>
    );
  }

  const handleConfirmDelete = async () => {
    const res = await deleteFine(fine.id);
    setConfirmOpen(false);
    if (res.ok) {
      navigate('/admin/fines', { replace: true });
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#EBE5F5]">
      <div className="mx-auto flex w-full max-w-[560px] flex-1 flex-col justify-between p-8">
        <div>
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Back"
            className="rounded-full p-1.5 text-[#1A1C1E] transition hover:bg-black/5"
          >
            <ArrowLeft className="h-6 w-6" />
          </button>

          <h1 className="mt-6 text-[26px] font-bold leading-tight text-[#1A1C1E]">
            {fine.violationName}
          </h1>

          <div className="mt-8 space-y-6">
            <div>
              <p className="text-[13px] font-medium text-[#5F6368]">Description</p>
              <p className="mt-1 text-[16px] leading-relaxed text-[#1A1C1E]">{fine.description}</p>
            </div>

            <div>
              <p className="text-[13px] font-medium text-[#5F6368]">Legal Reference</p>
              <p className="mt-1 text-[16px] font-semibold text-[#1A1C1E]">
                {fine.legalReference || '—'}
              </p>
            </div>

            <div>
              <p className="text-[13px] font-medium text-[#5F6368]">Fine Amount</p>
              <p className="mt-1 text-[24px] font-bold text-[#D32F2F]">
                ₹{fine.amount.toLocaleString('en-IN')}
              </p>
            </div>

            <div>
              <p className="text-[13px] font-medium text-[#5F6368]">Additional Penalty</p>
              <p className="mt-1 text-[16px] leading-relaxed text-[#1A1C1E]">
                {fine.penalty || 'None specified'}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 space-y-3">
          {isAdmin && (
            <button
              type="button"
              onClick={() => setConfirmOpen(true)}
              className="h-[64px] w-full rounded-[32px] bg-[#C62828] text-[18px] font-semibold text-white transition hover:bg-[#B71C1C]"
            >
              Delete Fine
            </button>
          )}
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="h-[64px] w-full rounded-[32px] bg-[#37474F] text-[18px] font-semibold text-white transition hover:bg-[#263238]"
          >
            Close
          </button>
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete Fine"
        message="Are you sure you want to delete this traffic fine? This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
};
