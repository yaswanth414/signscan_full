import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeaderBar } from '../../components/HeaderBar';
import { GradientTipsCard } from '../../components/GradientTipsCard';
import { useAppState } from '../../context/AppStateContext';

export const ImageDetectionPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    pendingImageUri,
    pendingImageFile,
    setPendingImageUri,
    setPendingImageFile,
    runSignDetection,
    showToast,
  } = useAppState();
  const [detecting, setDetecting] = useState(false);

  if (!pendingImageUri) {
    return (
      <div className="min-h-screen w-full bg-[#F8F9FF]">
        <HeaderBar
          title="Image Upload Detection"
          variant="white"
          onClose={() => navigate('/user/upload')}
        />
        <main className="mx-auto max-w-[560px] p-5">
          <div className="rounded-[16px] bg-white p-8 text-center shadow-android-4">
            <p className="text-[15px] text-[#757575]">No image selected yet.</p>
            <button
              type="button"
              onClick={() => navigate('/user/upload', { replace: true })}
              className="mt-4 h-[48px] rounded-[12px] bg-[#9C27B0] px-6 text-[15px] font-semibold text-white"
            >
              Choose Image
            </button>
          </div>
        </main>
      </div>
    );
  }

  const handleDetect = async () => {
    setDetecting(true);
    try {
      await runSignDetection(pendingImageFile ?? pendingImageUri);
      navigate('/user/detect/result', { replace: true });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Detection failed. Please try again.';
      showToast(msg);
    } finally {
      setDetecting(false);
    }
  };

  const handleReset = () => {
    setPendingImageFile(null);
    setPendingImageUri(null);
    navigate('/user/upload', { replace: true });
  };

  return (
    <div className="min-h-screen w-full bg-[#F8F9FF]">
      <HeaderBar
        title="Image Upload Detection"
        variant="white"
        onClose={() => navigate('/user/upload')}
      />

      <main className="mx-auto max-w-[560px] space-y-5 p-5">
        <div className="rounded-[16px] bg-white p-5 shadow-android-4">
          <div className="h-[300px] w-full overflow-hidden rounded-[12px] bg-[#F8F9FA] p-2">
            <img
              src={pendingImageUri}
              alt="Selected traffic sign"
              className="h-full w-full object-contain"
            />
          </div>

          <div className="mt-6 flex gap-4">
            <button
              type="button"
              disabled={detecting}
              onClick={handleDetect}
              className="h-[54px] flex-[1.5] rounded-[8px] bg-[#D32F2F] text-[16px] font-semibold text-white transition hover:bg-[#B71C1C] disabled:opacity-70"
            >
              {detecting ? 'Detecting...' : 'Detect Sign'}
            </button>
            <button
              type="button"
              disabled={detecting}
              onClick={handleReset}
              className="h-[54px] flex-1 rounded-[8px] bg-[#455A64] text-[16px] font-semibold text-white transition hover:bg-[#37474F] disabled:opacity-70"
            >
              Reset
            </button>
          </div>
        </div>

        <GradientTipsCard />
      </main>
    </div>
  );
};
