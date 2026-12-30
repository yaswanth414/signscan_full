import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { HeaderBar } from '../../components/HeaderBar';
import { CategoryPill } from '../../components/CategoryPill';
import { ConfidenceBar } from '../../components/ConfidenceBar';
import { useAppState } from '../../context/AppStateContext';

export const DetectionFinishedPage: React.FC = () => {
  const navigate = useNavigate();
  const { latestDetection, setPendingImageUri, setPendingImageFile } = useAppState();

  if (!latestDetection) {
    return (
      <div className="min-h-screen w-full bg-[#F8F9FF]">
        <HeaderBar
          title="Image Upload Detection"
          variant="white"
          onClose={() => navigate('/user/dashboard')}
        />
        <main className="mx-auto max-w-[560px] p-5">
          <div className="rounded-[16px] bg-white p-8 text-center shadow-android-4">
            <p className="text-[15px] text-[#757575]">No detection result available.</p>
            <button
              type="button"
              onClick={() => navigate('/user/upload', { replace: true })}
              className="mt-4 h-[48px] rounded-[8px] bg-[#455A64] px-6 text-[15px] font-semibold text-white"
            >
              Upload Image
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#F8F9FF]">
      <HeaderBar
        title="Image Upload Detection"
        variant="white"
        onClose={() => navigate('/user/dashboard')}
      />

      <main className="mx-auto w-full max-w-[560px] flex-1 space-y-5 p-5 pb-28">
        {/* Result Status Banner */}
        {latestDetection.confidence < 55 ? (
          <div className="flex items-center gap-3 rounded-[12px] bg-[#FFF8E1] p-4">
            <AlertTriangle className="h-6 w-6 shrink-0 text-[#F57C00]" />
            <div>
              <h2 className="text-[16px] font-bold text-[#E65100]">Low Confidence Prediction</h2>
              <p className="text-[13px] text-[#EF6C00]">
                Try uploading a clearer, closer image of the traffic sign
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3 rounded-[12px] bg-[#F1F8E9] p-4">
            <CheckCircle2 className="h-6 w-6 shrink-0 text-[#4CAF50]" />
            <div>
              <h2 className="text-[16px] font-bold text-[#2E7D32]">Detection Result</h2>
              <p className="text-[13px] text-[#4CAF50]">Traffic sign identified successfully</p>
            </div>
          </div>
        )}

        {/* Result Details Card */}
        <div className="overflow-hidden rounded-[16px] bg-white shadow-android-4">
          <div className="h-[250px] w-full bg-[#F8F9FA] p-2">
            <img
              src={latestDetection.imageUrl}
              alt={latestDetection.signName}
              className="h-full w-full object-contain"
            />
          </div>

          <div className="space-y-4 p-5">
            <div>
              <p className="text-[13px] text-[#757575]">Sign Name</p>
              <p className="mt-0.5 text-[20px] font-bold text-[#1A1C1E]">
                {latestDetection.signName}
              </p>
            </div>

            <div>
              <p className="text-[13px] text-[#757575]">Category</p>
              <div className="mt-1.5">
                <CategoryPill category={latestDetection.category} palette="history" />
              </div>
            </div>

            <div>
              <p className="text-[13px] text-[#757575]">Confidence</p>
              <div className="mt-2">
                <ConfidenceBar value={latestDetection.confidence} heightClass="h-[8px]" />
              </div>
            </div>

            <div>
              <p className="text-[13px] text-[#757575]">Meaning</p>
              <p className="mt-1 text-[15px] leading-relaxed text-[#333333]">
                {latestDetection.meaning}
              </p>
            </div>

            <div className="flex items-start gap-2.5 rounded-[8px] bg-[#E3F2FD] p-3 text-[#1976D2]">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              <p className="text-[12px] leading-snug">
                Detection saved to your history. You can review it later in the Detection History
                module.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Fixed bottom button */}
      <div className="sticky bottom-0 w-full bg-[#F8F9FF]/95 p-5 backdrop-blur-sm">
        <div className="mx-auto max-w-[560px]">
          <button
            type="button"
            onClick={() => {
              setPendingImageFile(null);
              setPendingImageUri(null);
              navigate('/user/upload', { replace: true });
            }}
            className="h-[60px] w-full rounded-[8px] bg-[#455A64] text-[16px] font-semibold text-white transition hover:bg-[#37474F]"
          >
            Detect Another Sign
          </button>
        </div>
      </div>
    </div>
  );
};
