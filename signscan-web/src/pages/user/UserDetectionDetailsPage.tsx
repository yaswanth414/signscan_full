import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Trash2, X } from 'lucide-react';
import { CategoryPill } from '../../components/CategoryPill';
import { ConfidenceBar } from '../../components/ConfidenceBar';
import { useAppState } from '../../context/AppStateContext';

export const UserDetectionDetailsPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { detections, deleteDetection, refreshDetections } = useAppState();
  const [deleting, setDeleting] = useState(false);
  const item = detections.find((d) => d.id === id);

  useEffect(() => {
    if (!item && id && !id.startsWith('ai-')) {
      void refreshDetections();
    }
  }, [item, id, refreshDetections]);

  if (!item) {
    return (
      <div className="min-h-screen w-full bg-white p-6 text-center">
        <p className="text-[#757575]">Detection not found.</p>
        <button
          type="button"
          onClick={() => navigate('/user/history', { replace: true })}
          className="mt-4 rounded-[12px] bg-[#455A64] px-6 py-2.5 text-white"
        >
          Back to History
        </button>
      </div>
    );
  }

  const handleDelete = async () => {
    setDeleting(true);
    const res = await deleteDetection(item.id, false);
    setDeleting(false);
    if (res.ok) {
      navigate('/user/history', { replace: true });
    }
  };

  return (
    <div className="min-h-screen w-full bg-white">
      <header className="sticky top-0 z-30 w-full bg-white">
        <div className="mx-auto flex h-[72px] max-w-[560px] items-center justify-between px-5">
          <h1 className="text-[22px] font-bold text-[#001F3F]">Detection Details</h1>
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Close"
            className="rounded-full p-1.5 text-[#1A1C1E] transition hover:bg-black/5"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[560px] space-y-5 px-5 pb-10 pt-2">
        <div className="flex h-[250px] w-full items-center justify-center overflow-hidden rounded-[16px] bg-[#F5F5F5] p-2">
          <img
            src={item.imageUrl}
            alt={item.signName}
            className="h-full w-full object-contain"
          />
        </div>

        <div>
          <p className="text-[13px] text-[#757575]">Sign Name</p>
          <p className="mt-1 text-[20px] font-bold text-[#1A1C1E]">{item.signName}</p>
        </div>

        <div>
          <p className="text-[13px] text-[#757575]">Category</p>
          <div className="mt-1.5">
            <CategoryPill category={item.category} palette="history" />
          </div>
        </div>

        <div>
          <p className="text-[13px] text-[#757575]">Confidence</p>
          <div className="mt-2">
            <ConfidenceBar value={item.confidence} heightClass="h-[10px]" />
          </div>
        </div>

        <div>
          <p className="text-[13px] text-[#757575]">Detected On</p>
          <p className="mt-1 text-[16px] font-medium text-[#1A1C1E]">
            {item.date} {item.time}
          </p>
        </div>

        <button
          type="button"
          disabled={deleting}
          onClick={handleDelete}
          className="mt-4 flex h-[56px] w-full items-center justify-center gap-2 rounded-[12px] bg-[#E53935] text-[16px] font-semibold text-white transition hover:bg-[#C62828] disabled:opacity-70"
        >
          <Trash2 className="h-5 w-5" />
          <span>{deleting ? 'Deleting...' : 'Delete Detection'}</span>
        </button>
      </main>
    </div>
  );
};
