import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeaderBar } from '../../components/HeaderBar';
import { ConfidenceBar } from '../../components/ConfidenceBar';
import { useAppState } from '../../context/AppStateContext';
import { QuizQuestion } from '../../types';

export const QuizQuestionsPage: React.FC = () => {
  const navigate = useNavigate();
  const { startQuizAttempt, submitQuizAnswer, finishQuizAttempt, showToast } = useAppState();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [attemptId, setAttemptId] = useState<number | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submittedCurrent, setSubmittedCurrent] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      const res = await startQuizAttempt();
      if (!active) return;
      if (res.ok && res.attemptId && res.questions && res.questions.length > 0) {
        setAttemptId(res.attemptId);
        setQuestions(res.questions);
        setLoading(false);
      } else {
        navigate('/user/quiz', { replace: true });
      }
    })();
    return () => {
      active = false;
    };
  }, [startQuizAttempt, navigate]);

  if (loading || questions.length === 0) {
    return (
      <div className="min-h-screen w-full bg-[#F8F9FF]">
        <HeaderBar
          title="Quiz & Learning Module"
          variant="white"
          onClose={() => navigate('/user/quiz')}
        />
        <main className="mx-auto max-w-[600px] p-5">
          <div className="rounded-[16px] bg-white p-10 text-center text-[#757575] shadow-android-4">
            Loading quiz questions from server...
          </div>
        </main>
      </div>
    );
  }

  const total = questions.length;
  const question = questions[currentIdx];
  const progressPercent = Math.round(((currentIdx + 1) / total) * 100);
  const isLast = currentIdx === total - 1;

  const handleSelectOption = (optIdx: number) => {
    if (submittedCurrent || submitting) return;
    setSelectedOption(optIdx);
  };

  const handleAction = async () => {
    if (!attemptId) return;

    if (!submittedCurrent) {
      if (selectedOption === null) {
        showToast('Please select an answer first');
        return;
      }
      setSubmitting(true);
      // Django expects 1-indexed selected_option (1..4)
      const res = await submitQuizAnswer(attemptId, question.id, selectedOption + 1);
      setSubmitting(false);
      if (res.ok) {
        setSubmittedCurrent(true);
      }
      return;
    }

    if (isLast) {
      setSubmitting(true);
      const res = await finishQuizAttempt(attemptId);
      setSubmitting(false);
      if (res.ok) {
        navigate('/user/quiz/result', { replace: true });
      }
    } else {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
      setSubmittedCurrent(false);
    }
  };

  const buttonLabel = submitting
    ? 'Please wait...'
    : !submittedCurrent
    ? 'Submit Answer'
    : isLast
    ? 'Finish Test'
    : 'Next Question';

  return (
    <div className="min-h-screen w-full bg-[#F8F9FF]">
      <HeaderBar
        title="Quiz & Learning Module"
        variant="white"
        onClose={() => navigate('/user/quiz')}
      />

      <main className="mx-auto max-w-[600px] p-5">
        <div className="rounded-[16px] bg-white p-6 shadow-android-4">
          <div className="flex items-center justify-between text-[14px]">
            <span className="text-[#757575]">
              Question {currentIdx + 1} of {total}
            </span>
            <span className="font-bold text-[#9C27B0]">{progressPercent}%</span>
          </div>

          <div className="mt-3">
            <ConfidenceBar value={progressPercent} heightClass="h-[8px]" showLabel={false} />
          </div>

          <h2 className="mt-8 text-[20px] font-bold leading-snug text-black">
            {question.question}
          </h2>

          <div className="mt-8 space-y-4">
            {question.options.map((opt, idx) => {
              const selected = selectedOption === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={submittedCurrent || submitting}
                  onClick={() => handleSelectOption(idx)}
                  className={`flex w-full items-center gap-3 rounded-[12px] border p-4 text-left text-[16px] transition ${
                    selected
                      ? 'border-[#9C27B0] bg-[#F3E5F5] text-[#1A1C1E]'
                      : 'border-[#EEEEEE] bg-white text-[#5F6368] hover:bg-gray-50'
                  } ${submittedCurrent ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                      selected ? 'border-[#9C27B0]' : 'border-[#9E9E9E]'
                    }`}
                  >
                    {selected && <span className="h-2.5 w-2.5 rounded-full bg-[#9C27B0]" />}
                  </span>
                  <span className="flex-1">{opt}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={submitting}
            onClick={handleAction}
            className="mt-8 h-[64px] w-full rounded-[12px] bg-[#37474F] text-[18px] font-medium text-white transition hover:bg-[#263238] disabled:opacity-70"
          >
            {buttonLabel}
          </button>
        </div>
      </main>
    </div>
  );
};
