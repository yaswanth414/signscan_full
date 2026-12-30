import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { HeaderBar } from '../../components/HeaderBar';
import { SearchBar } from '../../components/SearchBar';
import { useAppState } from '../../context/AppStateContext';

export const ManageFinesPage: React.FC = () => {
  const navigate = useNavigate();
  const { fines, loadingFines, refreshFines } = useAppState();
  const [query, setQuery] = useState('');

  useEffect(() => {
    void refreshFines(true);
  }, [refreshFines]);

  // Matches Android ManageFinesActivity priorityFilter():
  // moves matching fines to the TOP of the list rather than hiding non-matches.
  const orderedFines = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return fines;
    const matches = fines.filter((f) => f.violationName.toLowerCase().includes(q));
    const others = fines.filter((f) => !f.violationName.toLowerCase().includes(q));
    return [...matches, ...others];
  }, [fines, query]);

  return (
    <div className="min-h-screen w-full bg-[#311B92] pb-24">
      <HeaderBar
        title="Manage Traffic Fines"
        variant="purple"
        onBack={() => navigate('/admin/dashboard')}
      />

      <main className="mx-auto max-w-[640px] space-y-4 p-5 pt-2">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search by violation name"
          roundedClass="rounded-[10px]"
        />

        <div className="space-y-3.5 pt-1">
          {loadingFines && orderedFines.length === 0 && (
            <div className="rounded-[12px] bg-white/10 p-8 text-center text-white">
              Loading traffic fines...
            </div>
          )}
          {orderedFines.map((fine, i) => {
            const isHighlighted =
              query.trim().length > 0 &&
              fine.violationName.toLowerCase().includes(query.trim().toLowerCase());
            return (
              <button
                key={fine.id}
                type="button"
                onClick={() => navigate(`/admin/fines/${fine.id}`)}
                className={`w-full rounded-[12px] bg-white p-5 text-left shadow-android-4 transition hover:-translate-y-0.5 ${
                  isHighlighted ? 'ring-2 ring-[#FFD700]' : ''
                }`}
              >
                <h3 className="text-[19px] font-bold text-[#001F3F]">
                  {i + 1}. {fine.violationName}
                </h3>
                <p className="mt-2 text-[15px] leading-snug text-[#757575]">{fine.description}</p>
                <p className="mt-3 text-[17px] font-bold text-[#D32F2F]">
                  Fine: ₹{fine.amount.toLocaleString('en-IN')}
                </p>
                <p className="mt-1 text-[14px] text-[#37474F]">
                  Legal Reference: {fine.legalReference || '—'}
                </p>
              </button>
            );
          })}
        </div>
      </main>

      <button
        type="button"
        onClick={() => navigate('/admin/fines/add')}
        aria-label="Add Fine"
        className="fixed bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#4527A0] text-white shadow-android-8 transition hover:bg-[#5E35B1] active:scale-95"
      >
        <Plus className="h-7 w-7" />
      </button>
    </div>
  );
};
