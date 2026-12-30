import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock } from 'lucide-react';
import { HeaderBar } from '../../components/HeaderBar';
import { FilterChips } from '../../components/FilterChips';
import { CategoryPill } from '../../components/CategoryPill';
import { useAppState } from '../../context/AppStateContext';

const CATEGORIES = ['All', 'Warning', 'Regulatory', 'Informational'];

export const DetectionHistoryPage: React.FC = () => {
  const navigate = useNavigate();
  const { detections, loadingDetections, refreshDetections } = useAppState();
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    void refreshDetections();
  }, [refreshDetections]);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return detections;
    return detections.filter((d) => d.category === activeCategory);
  }, [detections, activeCategory]);

  const stats = useMemo(
    () => ({
      total: detections.length,
      warning: detections.filter((d) => d.category === 'Warning').length,
      regulatory: detections.filter((d) => d.category === 'Regulatory').length,
      informational: detections.filter((d) => d.category === 'Informational').length,
    }),
    [detections]
  );

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#FDF7F2]">
      <HeaderBar
        title="Detection History"
        variant="peach"
        onClose={() => navigate('/user/dashboard')}
      />

      <main className="mx-auto w-full max-w-[640px] flex-1 space-y-4 p-5 pb-6">
        <FilterChips
          options={CATEGORIES}
          active={activeCategory}
          onSelect={setActiveCategory}
          activeColor="#F4511E"
          inactiveBg="#FFFFFF"
          inactiveBorder
          showFilterIcon
        />

        {loadingDetections && filtered.length === 0 ? (
          <div className="py-12 text-center text-[15px] text-[#757575]">
            Loading detection history...
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-12 text-center text-[15px] text-[#757575]">
            No detections found in this category.
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(`/user/history/${item.id}`)}
                className="w-full overflow-hidden rounded-[16px] bg-white text-left shadow-android-2 transition hover:shadow-android-4"
              >
                <div className="h-[180px] w-full overflow-hidden bg-[#F8F9FA]">
                  <img
                    src={item.imageUrl}
                    alt={item.signName}
                    className="h-full w-full object-contain p-1"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-[18px] font-bold text-[#1A1C1E]">{item.signName}</h3>

                  <div className="mt-2.5 flex items-center justify-between">
                    <CategoryPill category={item.category} palette="history" size="sm" />
                    <span className="text-[14px] font-bold text-[#1A1C1E]">
                      {item.confidence} %
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-5 text-[13px] text-[#757575]">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-4 w-4" />
                      {item.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4" />
                      {item.time}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </main>

      {/* Fixed Bottom Statistics Card */}
      <div className="sticky bottom-0 w-full bg-[#FDF7F2]/95 p-4 backdrop-blur-sm">
        <div className="mx-auto max-w-[640px] rounded-[16px] bg-[#F4511E] p-6 text-white shadow-android-4">
          <h3 className="text-[16px] font-bold">Your Detection Statistics</h3>
          <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4">
            <div>
              <p className="text-[12px] text-[#FFCCBC]">Total Detections</p>
              <p className="text-[24px] font-bold leading-tight">{stats.total}</p>
            </div>
            <div>
              <p className="text-[12px] text-[#FFCCBC]">Warning Signs</p>
              <p className="text-[24px] font-bold leading-tight">{stats.warning}</p>
            </div>
            <div>
              <p className="text-[12px] text-[#FFCCBC]">Regulatory Signs</p>
              <p className="text-[24px] font-bold leading-tight">{stats.regulatory}</p>
            </div>
            <div>
              <p className="text-[12px] text-[#FFCCBC]">Informational Signs</p>
              <p className="text-[24px] font-bold leading-tight">{stats.informational}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
