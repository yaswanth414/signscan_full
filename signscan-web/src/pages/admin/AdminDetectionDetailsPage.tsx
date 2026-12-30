import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Trash2, X } from 'lucide-react';
import { HeaderBar } from '../../components/HeaderBar';
import { CategoryPill } from '../../components/CategoryPill';
import { ConfidenceBar } from '../../components/ConfidenceBar';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { useAppState } from '../../context/AppStateContext';

export const AdminDetectionDetailsPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { adminDetections, refreshAdminDetections, deleteDetection } = useAppState();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const item = adminDetections.find((d) => d.id === id);

  useEffect(() => {
    if (!item) void refreshAdminDetections();
  }, [item, refreshAdminDetections]);

  if (!item) {
    return (
      <div className="min-h-screen w-full bg-[#1A1147] text-white">
        <HeaderBar
          title="Monitor Detections"
          variant="detail-admin"
          onBack={() => navigate('/admin/detections')}
        />
        <p className="p-8 text-center text-white/80">Detection not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#1A1147] pb-10">
      <HeaderBar
        title="Monitor Detections"
        variant="detail-admin"
        onBack={() => navigate('/admin/detections')}
      />

      <main className="mx-auto max-w-[560px] p-4">
        <div className="rounded-[24px] bg-white p-6 shadow-android-8">
          <div className="flex items-center justify-between">
            <h2 className="text-[22px] font-bold text-black">Detection Details</h2>
            <button
              type="button"
              onClick={() => navigate('/admin/detections')}
              aria-label="Close"
              className="rounded-full p-1.5 text-[#757575] transition hover:bg-black/5"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="mt-6 h-[220px] w-full overflow-hidden rounded-[16px] border border-[#E9ECEF] bg-[#F5F5F5] p-2">
            <img
              src={item.imageUrl}
              alt={item.signName}
              className="h-full w-full object-contain"
            />
          </div>

          <div className="mt-6 space-y-5">
            <div>
              <p className="text-[14px] text-[#2962FF]">Sign Name</p>
              <p className="mt-1 text-[18px] font-bold text-black">{item.signName}</p>
            </div>

            <div>
              <p className="text-[14px] text-[#2962FF]">Category</p>
              <div className="mt-2">
                <CategoryPill category={item.category} palette="history" />
              </div>
            </div>

            <div>
              <p className="text-[14px] text-[#2962FF]">Confidence</p>
              <div className="mt-2.5">
                <ConfidenceBar
                  value={item.confidence}
                  heightClass="h-[8px]"
                  labelSpacing={false}
                />
              </div>
            </div>

            <div>
              <p className="text-[14px] text-[#2962FF]">Detected On</p>
              <p className="mt-1 text-[16px] font-medium text-[#1A1C1E]">
                {item.date} {item.time}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setConfirmOpen(true)}
              className="mt-2 flex h-[56px] w-full items-center justify-center gap-2 rounded-[12px] bg-[#E53935] text-[16px] font-semibold text-white transition hover:bg-[#C62828]"
            >
              <Trash2 className="h-5 w-5" />
              <span>Delete Detection</span>
            </button>
          </div>
        </div>
      </main>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete Detection"
        message="Are you sure you want to delete this detection history?"
        confirmLabel="Delete"
        onConfirm={() => {
          void (async () => {
            const res = await deleteDetection(item.id, true);
            setConfirmOpen(false);
            if (res.ok) {
              navigate('/admin/detections', { replace: true });
            }
          })();
        }}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
};
