import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, User } from 'lucide-react';
import { HeaderBar } from '../../components/HeaderBar';
import { useAppState } from '../../context/AppStateContext';

export const AdminQuizResultsPage: React.FC = () => {
  const navigate = useNavigate();
  const { adminQuizResults, loadingQuizResults, refreshAdminQuizResults } = useAppState();

  useEffect(() => {
    void refreshAdminQuizResults();
  }, [refreshAdminQuizResults]);

  return (
    <div className="min-h-screen w-full bg-[#2D237A] pb-10">
      <HeaderBar
        title="Quiz Results"
        variant="quiz-admin"
        onBack={() => navigate('/admin/dashboard')}
      />

      <main className="mx-auto max-w-[640px] space-y-4 px-4 pt-2">
        {loadingQuizResults && adminQuizResults.length === 0 ? (
          <div className="rounded-[12px] bg-white/10 p-8 text-center text-white">
            Loading quiz results...
          </div>
        ) : adminQuizResults.length === 0 ? (
          <div className="rounded-[12px] bg-white/10 p-8 text-center text-white">
            No completed quiz results yet.
          </div>
        ) : (
          adminQuizResults.map((res) => (
          <div key={res.id} className="rounded-[12px] bg-white p-4 shadow-android-2">
            <div className="flex items-center gap-3">
              <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-[#F3E5F5] text-[#673AB7]">
                <User className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[16px] font-bold text-[#1A1C1E]">{res.email}</p>
                <p className="text-[13px] text-[#5F6368]">{res.date}</p>
              </div>
              <CheckCircle2 className="h-7 w-7 shrink-0 text-[#4CAF50]" />
            </div>

            <div className="my-3 h-px bg-[#F1F3F4]" />

            <div className="flex items-center justify-between">
              <span className="text-[12px] text-[#5F6368]">Final Score</span>
              <span className="text-[18px] font-bold text-[#2D237A]">
                {res.score} / {res.total}
              </span>
            </div>
          </div>
        ))
        )}
      </main>
    </div>
  );
};
