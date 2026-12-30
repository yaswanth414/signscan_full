import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { HeaderBar } from '../../components/HeaderBar';
import { CategoryPill } from '../../components/CategoryPill';
import { useAppState } from '../../context/AppStateContext';

export const SignDetailsPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { signs, loadingSigns, refreshSigns } = useAppState();
  const sign = signs.find((s) => s.id === id);

  useEffect(() => {
    if (signs.length === 0) void refreshSigns();
  }, [signs.length, refreshSigns]);

  if (!sign) {
    return (
      <div className="min-h-screen w-full bg-white">
        <HeaderBar title="Sign Details" variant="white" onClose={() => navigate('/user/library')} />
        <p className="p-6 text-center text-[#757575]">
          {loadingSigns ? 'Loading sign details...' : 'Sign not found.'}
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-white">
      <HeaderBar title={sign.name} variant="white" onClose={() => navigate(-1)} />

      <main className="mx-auto max-w-[560px] space-y-5 px-6 py-6">
        <div className="h-[250px] w-full overflow-hidden rounded-[16px] border border-[#E9ECEF] bg-[#F8F9FA]">
          <img src={sign.imageUrl} alt={sign.name} className="h-full w-full object-contain p-3" />
        </div>

        <div>
          <p className="text-[13px] text-[#757575]">Category</p>
          <div className="mt-1.5">
            <CategoryPill category={sign.category} palette="library" />
          </div>
        </div>

        <div>
          <p className="text-[13px] text-[#757575]">Shape</p>
          <p className="mt-1 text-[18px] font-medium text-[#1A1C1E]">{sign.shape}</p>
        </div>

        <div>
          <p className="text-[13px] text-[#757575]">Color</p>
          <p className="mt-1 text-[18px] font-medium text-[#1A1C1E]">{sign.color}</p>
        </div>

        <div>
          <p className="text-[13px] text-[#757575]">Meaning</p>
          <p className="mt-1 text-[16px] leading-relaxed text-[#333333]">{sign.meaning}</p>
        </div>
      </main>
    </div>
  );
};
