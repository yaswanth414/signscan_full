import React from 'react';
import { useNavigate } from 'react-router-dom';
import { XCircle } from 'lucide-react';
import { HeaderBar } from '../../components/HeaderBar';
import { QuizResultLogo } from '../../components/QuizResultLogo';
import { useAppState } from '../../context/AppStateContext';

export const UserQuizResultPage: React.FC = () => {
  const navigate = useNavigate();
  const { latestQuizResult } = useAppState();

  if (!latestQuizResult) {
    return (
      <div className="min-h-screen w-full bg-[#FDF7FF]">
        <HeaderBar
          title="Quiz & Learning Module"
          variant="white"
          onClose={() => navigate('/user/dashboard')}
        />
        <div className="mx-auto max-w-[640px] p-6 text-center">
          <p className="text-[#5F6368]">No quiz attempt found.</p>
          <button
            type="button"
            onClick={() => navigate('/user/quiz/play', { replace: true })}
            className="mt-4 h-[52px] rounded-[12px] bg-[#D81B60] px-8 font-bold text-white"
          >
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  const { score, total, reviewItems } = latestQuizResult;
  const incorrect = total - score;
  const percent = total > 0 ? Math.round((score / total) * 100) : 0;
  const wrongOnly = reviewItems.filter((r) => !r.isCorrect);

  return (
    <div className="min-h-screen w-full bg-[#FDF7FF]">
      <HeaderBar
        title="Quiz & Learning Module"
        variant="white"
        onClose={() => navigate('/user/dashboard')}
      />

      <main className="mx-auto max-w-[640px] p-5">
        {/* Summary Card */}
        <div className="flex flex-col items-center rounded-[16px] bg-white px-6 py-5 text-center shadow-android-4">
          <div className="flex h-[80px] w-[80px] items-center justify-center rounded-full bg-[#F3E5F5]">
            <QuizResultLogo className="h-[46px] w-[46px]" />
          </div>

          <h2 className="mt-4 text-[22px] font-bold text-black">Quiz Complete!</h2>
          <p className="mt-1 text-[16px] text-[#5F6368]">
            You scored {score} out of {total}
          </p>
          <p className="mt-2 text-[28px] font-bold text-[#9C27B0]">{percent} %</p>

          {/* Performance Breakdown */}
          <div className="mt-4 w-full rounded-[12px] bg-[#FAF5FF] p-4 text-left">
            <h3 className="text-[16px] font-bold text-black">Performance Breakdown</h3>
            <div className="mt-3 space-y-2 text-[14px]">
              <div className="flex justify-between">
                <span className="text-[#5F6368]">Correct Answers</span>
                <span className="font-bold text-[#4CAF50]">{score}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5F6368]">Incorrect Answers</span>
                <span className="font-bold text-[#D32F2F]">{incorrect}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5F6368]">Accuracy</span>
                <span className="font-bold text-[#9C27B0]">{percent} %</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/user/quiz/play', { replace: true })}
            className="mt-5 h-[64px] rounded-[12px] bg-[#D81B60] px-12 text-[14px] font-bold text-white transition hover:bg-[#C2185B]"
          >
            Retake Quiz
          </button>
        </div>

        {/* Review Answers (ONLY incorrect answers, matching Android Java) */}
        <h3 className="mt-6 text-[18px] font-bold text-[#1A1C1E]">Review Answers</h3>

        {wrongOnly.length === 0 ? (
          <div className="mt-4 rounded-[12px] border border-[#C8E6C9] bg-[#F1F8E9] p-5 text-center text-[15px] font-medium text-[#2E7D32]">
            Perfect score! You answered every question correctly.
          </div>
        ) : (
          <div className="mt-4 space-y-4 pb-6">
            {wrongOnly.map((item) => (
              <div
                key={item.questionIndex}
                className="rounded-[12px] border border-[#FFCDD2] bg-[#FFF5F5] p-4"
              >
                <div className="flex items-start gap-3">
                  <XCircle className="mt-0.5 h-6 w-6 shrink-0 text-[#D32F2F]" />
                  <p className="text-[15px] font-bold text-[#1A1C1E]">
                    Q {item.questionIndex}: {item.question}
                  </p>
                </div>
                <p className="ml-9 mt-3 text-[14px] text-[#D32F2F]">
                  Your answer: {item.yourAnswer}
                </p>
                <p className="ml-9 mt-1 text-[14px] font-bold text-[#388E3C]">
                  Correct answer: {item.correctAnswer}
                </p>
                <p className="ml-9 mt-2 text-[13px] leading-relaxed text-[#5F6368]">
                  {item.explanation}
                </p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
