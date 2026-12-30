import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeaderBar } from '../../components/HeaderBar';
import { SearchBar } from '../../components/SearchBar';
import { FilterChips } from '../../components/FilterChips';
import { CategoryPill } from '../../components/CategoryPill';
import { useAppState } from '../../context/AppStateContext';

const CATEGORIES = ['All', 'Warning', 'Regulatory', 'Informational'];

export const TrafficSignLibraryPage: React.FC = () => {
  const navigate = useNavigate();
  const { signs, loadingSigns, refreshSigns } = useAppState();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    void refreshSigns();
  }, [refreshSigns]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return signs.filter((s) => {
      const matchCat = activeCategory === 'All' || s.category === activeCategory;
      const matchQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.meaning.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [signs, query, activeCategory]);

  return (
    <div className="min-h-screen w-full bg-white">
      <HeaderBar
        title="Traffic Sign Library"
        variant="green"
        onClose={() => navigate('/user/dashboard')}
      />

      <main className="mx-auto max-w-[768px] space-y-4 p-5">
        <SearchBar value={query} onChange={setQuery} placeholder="Search traffic signs ..." />

        <FilterChips
          options={CATEGORIES}
          active={activeCategory}
          onSelect={setActiveCategory}
          activeColor="#4CAF50"
          inactiveBg="#F5F5F5"
        />

        {loadingSigns && signs.length === 0 ? (
          <div className="py-12 text-center text-[15px] text-[#757575]">
            Loading traffic signs from server...
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-12 text-center text-[15px] text-[#757575]">
            No traffic signs found matching your search.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((sign) => (
              <button
                key={sign.id}
                type="button"
                onClick={() => navigate(`/user/library/${sign.id}`)}
                className="overflow-hidden rounded-[16px] bg-white text-left shadow-android-4 transition hover:-translate-y-0.5 hover:shadow-android-6"
              >
                <div className="h-[180px] w-full overflow-hidden bg-[#F8F9FA]">
                  <img
                    src={sign.imageUrl}
                    alt={sign.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-[18px] font-bold text-black">{sign.name}</h3>
                  <div className="mt-2">
                    <CategoryPill category={sign.category} palette="library" size="sm" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Footer Info Card matching original Android XML */}
        <div className="mt-4 rounded-[16px] bg-[#81C784] p-5 text-white">
          <h3 className="text-[16px] font-bold">Indian Traffic Signs</h3>
          <p className="mt-1.5 text-[13px] text-[#E8F5E9]">
            Learn the shapes, colors, and meanings of mandatory, cautionary, and informatory road
            signs prescribed by the Indian Roads Congress.
          </p>
        </div>
      </main>
    </div>
  );
};
