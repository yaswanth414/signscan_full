export type UserRole = 'user' | 'admin';

export type SignCategory = 'Regulatory' | 'Warning' | 'Informational';

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  password?: string;
}

export interface SessionState {
  isLoggedIn: boolean;
  userId: string | null;
  userName: string;
  userEmail: string;
  userRole: UserRole | null;
}

export interface TrafficSign {
  id: string;
  name: string;
  category: SignCategory;
  shape: string;
  color: string;
  meaning: string;
  imageUrl: string;
}

export interface TopPrediction {
  rawLabel: string;
  signName: string;
  category: SignCategory;
  confidence: number;
  meaning: string;
}

export interface Detection {
  id: string;
  signName: string;
  category: SignCategory;
  confidence: number;
  meaning: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  userEmail: string;
  imageUrl: string;
  topPredictions?: TopPrediction[];
}

export interface TrafficFine {
  id: string;
  violationName: string;
  description: string;
  amount: number;
  legalReference: string;
  penalty?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface QuizReviewItem {
  questionIndex: number;
  question: string;
  yourAnswer: string;
  correctAnswer: string;
  explanation: string;
  isCorrect: boolean;
}

export interface QuizAttemptResult {
  attemptId: string;
  score: number;
  total: number;
  date: string;
  reviewItems: QuizReviewItem[];
}

export interface LoginLog {
  id: string;
  email: string;
  timestamp: string; // YYYY-MM-DD HH:mm
  role: UserRole;
}

export interface AdminQuizResult {
  id: string;
  email: string;
  date: string;
  score: number;
  total: number;
}
