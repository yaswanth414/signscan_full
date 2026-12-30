import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, CheckCircle2 } from 'lucide-react';
import { HeaderBar } from '../../components/HeaderBar';
import { GradientTipsCard } from '../../components/GradientTipsCard';

const FORMAT_ITEMS = [
  'Multiple choice questions',
  'Identify signs from images',
  'Category-based questions',
  'Detailed explanations for each answer',
];

export const QuizLearningPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-[#F8F9FF]">
      <HeaderBar
        title="Quiz & Learning Module"
        variant="white"
        onClose={() => navigate('/user/dashboard')}
      />

      <main className="mx-auto max-w-[560px] space-y-6 p-5">
        <div className="flex flex-col items-center rounded-[16px] bg-white p-6 text-center shadow-android-4">
          <div className="flex h-[100px] w-[100px] items-center justify-center rounded-full bg-[#FCE4EC] text-[#EC4899]">
            <Brain className="h-12 w-12" />
          </div>

          <h2 className="mt-6 text-[22px] font-bold text-black">Test Your Knowledge</h2>
          <p className="mt-3 max-w-[260px] text-[16px] leading-snug text-[#757575]">
            Challenge yourself with 12 questions about Indian traffic signs
          </p>

          {/* Quiz Format Card */}
          <div className="mt-6 w-full rounded-[12px] bg-[#FAF5FF] p-4 text-left">
            <h3 className="text-[16px] font-bold text-black">Quiz Format</h3>
            <ul className="mt-3 space-y-2.5">
              {FORMAT_ITEMS.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-[14px] text-[#333333]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#4CAF50]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => navigate('/user/quiz/play')}
            className="mt-8 h-[54px] rounded-[12px] bg-[#D81B60] px-12 text-[16px] font-bold uppercase tracking-wide text-white transition hover:bg-[#C2185B]"
          >
            START
          </button>
        </div>

        <GradientTipsCard
          title="Why Take This Quiz?"
          description="Understanding traffic signs is crucial for road safety. This quiz will help you test and improve your knowledge of Indian traffic signs, making you a safer and more informed driver."
        />
      </main>
    </div>
  );
};
