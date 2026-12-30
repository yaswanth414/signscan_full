import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload } from 'lucide-react';
import { HeaderBar } from '../../components/HeaderBar';
import { GradientTipsCard } from '../../components/GradientTipsCard';
import { useAppState } from '../../context/AppStateContext';

export const ImageUploadPage: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const { setPendingImageUri, setPendingImageFile } = useAppState();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPendingImageFile(file);
    setPendingImageUri(url);
    navigate('/user/detect');
  };

  return (
    <div className="min-h-screen w-full bg-[#F8F9FF]">
      <HeaderBar
        title="Image Upload Detection"
        variant="white"
        onClose={() => navigate('/user/dashboard')}
      />

      <main className="mx-auto max-w-[560px] space-y-5 p-5">
        <div className="rounded-[16px] bg-white p-6 shadow-android-4 sm:p-8">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />

          <div
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click();
            }}
            className="dashed-upload-zone flex h-[250px] cursor-pointer flex-col items-center justify-center p-6 text-center transition hover:bg-[#FAF5FF]"
          >
            <div className="flex h-[64px] w-[64px] items-center justify-center rounded-2xl bg-[#F3E5F5] text-[#9C27B0]">
              <Upload className="h-9 w-9" />
            </div>
            <h2 className="mt-4 text-[18px] font-bold text-[#D1874B]">Upload Image</h2>
            <p className="mt-2 max-w-[220px] text-[14px] text-[#757575]">
              Select an image containing a traffic sign from your device
            </p>
          </div>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="mt-6 h-[54px] w-full rounded-[12px] bg-[#9C27B0] text-[16px] font-semibold text-white transition hover:bg-[#7B1FA2]"
          >
            Choose Image
          </button>
        </div>

        <GradientTipsCard />
      </main>
    </div>
  );
};
