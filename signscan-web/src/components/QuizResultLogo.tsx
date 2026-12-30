import React from 'react';
import { Brain } from 'lucide-react';

export const QuizResultLogo: React.FC<{ className?: string }> = ({ className = 'h-12 w-12' }) => (
  <div
    className={`gradient-quiz-logo flex items-center justify-center rounded-full text-white ${className}`}
  >
    <Brain className="h-[58%] w-[58%]" strokeWidth={1.8} />
  </div>
);
