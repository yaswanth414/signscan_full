import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { HeaderBar } from '../../components/HeaderBar';
import { SearchBar } from '../../components/SearchBar';
import { useAppState } from '../../context/AppStateContext';

export const UserTrafficFinesPage: React.FC = () => {
  const navigate = useNavigate();
  const { fines, loadingFines, refreshFines } = useAppState();
  const [query, setQuery] = useState('');

  useEffect(() => {
    void refreshFines(false);
  }, [refreshFines]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return fines;
    return fines.filter(
      (f) =>
        f.violationName.toLowerCase().includes(q) ||
        f.description.toLowerCase().includes(q) ||
        f.legalReference.toLowerCase().includes(q)
    );
  }, [fines, query]);

  return (
    <div className="min-h-screen w-full bg-white">
      <HeaderBar
        title="Indian Traffic Fines"
        subtitle="Select a violation to see details"
        variant="white"
        onClose={() => navigate('/user/dashboard')}
      />

      <main className="mx-auto max-w-[640px] space-y-4 p-5">
        <SearchBar value={query} onChange={setQuery} placeholder="Search violations..." />

        {loadingFines && fines.length === 0 ? (
          <p className="py-12 text-center text-[15px] text-[#757575]">Loading traffic fines...</p>
        ) : filtered.length === 0 ? (
          <p className="py-12 text-center text-[15px] text-[#757575]">No violations found.</p>
        ) : (
          <div className="space-y-2">
            {filtered.map((fine, index) => (
              <button
                key={fine.id}
                type="button"
                onClick={() => navigate(`/user/fines/${fine.id}`)}
                className="flex w-full items-center rounded-[8px] border border-[#E0E0E0] bg-white p-4 text-left transition hover:bg-[#F8F9FA] active:scale-[0.995]"
              >
                <span className="w-[30px] shrink-0 text-[15px] font-bold text-[#757575]">
                  {index + 1}.
                </span>
                <span className="flex-1 text-[16px] font-bold text-[#212121]">
                  {fine.violationName}
                </span>
                <ChevronRight className="ml-2 h-6 w-6 shrink-0 text-[#757575]" />
              </button>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
