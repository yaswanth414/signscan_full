import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye } from 'lucide-react';
import { HeaderBar } from '../../components/HeaderBar';
import { useAppState } from '../../context/AppStateContext';

export const MonitorDetectionsPage: React.FC = () => {
  const navigate = useNavigate();
  const { adminDetections, loadingAdminDetections, refreshAdminDetections } = useAppState();

  useEffect(() => {
    void refreshAdminDetections();
  }, [refreshAdminDetections]);

  return (
    <div className="min-h-screen w-full bg-[#311B92] pb-10">
      <HeaderBar
        title="Monitor Detections"
        variant="purple"
        onBack={() => navigate('/admin/dashboard')}
      />

      <main className="mx-auto max-w-[640px] space-y-3.5 p-5 pt-2">
        {loadingAdminDetections && adminDetections.length === 0 ? (
          <div className="rounded-[12px] bg-white/10 p-8 text-center text-white">
            Loading detections...
          </div>
        ) : adminDetections.length === 0 ? (
          <div className="rounded-[12px] bg-white/10 p-8 text-center text-white">
            No detections recorded yet.
          </div>
        ) : (
          adminDetections.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4 rounded-[12px] bg-white p-5 shadow-android-4"
            >
              <div className="min-w-0 flex-1">
                <h3 className="text-[19px] font-bold text-[#1A1C1E]">{item.signName}</h3>
                <p className="mt-1 truncate text-[15px] text-[#757575]">
                  Detected by: {item.userEmail || 'Guest User'}
                </p>
                <p className="mt-0.5 text-[14px] text-[#757575]">
                  {item.date} {item.time}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate(`/admin/detections/${item.id}`)}
                className="flex shrink-0 items-center gap-1.5 rounded-[8px] bg-[#4527A0] px-4 py-2.5 text-[13px] font-bold uppercase text-white transition hover:bg-[#5E35B1]"
              >
                <Eye className="h-4 w-4" />
                <span>VIEW</span>
              </button>
            </div>
          ))
        )}
      </main>
    </div>
  );
};
