import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  AdminQuizResult,
  Detection,
  LoginLog,
  QuizAttemptResult,
  QuizQuestion,
  SessionState,
  TrafficFine,
  TrafficSign,
  User,
  UserRole,
} from '../types';
import {
  apiAddTrafficFine,
  apiAdminAddUser,
  apiAdminDeleteDetection,
  apiAdminDeleteUser,
  apiAdminGetDetections,
  apiAdminGetLoginLogs,
  apiAdminGetQuizResults,
  apiAdminGetUsers,
  apiAdminLogin,
  apiAdminUpdateUser,
  apiDeleteTrafficFine,
  apiDeleteUserDetection,
  apiFinishQuiz,
  apiForgotPassword,
  apiGetAdminTrafficFines,
  apiGetQuizReview,
  apiGetTrafficFines,
  apiGetTrafficSigns,
  apiGetUserDetections,
  apiSignup,
  apiStartQuiz,
  apiSubmitQuizAnswer,
  apiUserLogin,
  clearTokens,
  getAccessToken,
} from '../services/api';
import { classifyTrafficSign, fileToThumbnailDataUrl } from '../services/signClassifier';

interface ToastState {
  message: string;
  id: number;
}

interface ActionResult {
  ok: boolean;
  error?: string;
}

interface AppStateContextValue {
  session: SessionState;
  users: User[];
  signs: TrafficSign[];
  detections: Detection[];
  adminDetections: Detection[];
  fines: TrafficFine[];
  loginLogs: LoginLog[];
  adminQuizResults: AdminQuizResult[];
  quizQuestions: QuizQuestion[];
  pendingImageUri: string | null;
  pendingImageFile: File | null;
  latestDetection: Detection | null;
  latestQuizResult: QuizAttemptResult | null;
  toast: ToastState | null;

  loadingSigns: boolean;
  loadingFines: boolean;
  loadingUsers: boolean;
  loadingDetections: boolean;
  loadingAdminDetections: boolean;
  loadingLoginLogs: boolean;
  loadingQuizResults: boolean;

  showToast: (message: string) => void;
  loginUser: (email: string, password: string) => Promise<ActionResult>;
  loginAdmin: (email: string, password: string) => Promise<ActionResult>;
  registerUser: (fullName: string, email: string, password: string) => Promise<ActionResult>;
  resetPassword: (
    email: string,
    newPassword: string,
    confirmPassword: string
  ) => Promise<ActionResult>;
  logout: () => void;

  refreshSigns: () => Promise<void>;
  refreshFines: (isAdmin?: boolean) => Promise<void>;
  refreshUsers: () => Promise<void>;
  refreshDetections: () => Promise<void>;
  refreshAdminDetections: () => Promise<void>;
  refreshLoginLogs: () => Promise<void>;
  refreshAdminQuizResults: () => Promise<void>;

  setPendingImageUri: (uri: string | null) => void;
  setPendingImageFile: (file: File | null) => void;
  runSignDetection: (imageSource: string | File) => Promise<Detection>;
  deleteDetection: (id: string, isAdmin?: boolean) => Promise<ActionResult>;

  addFine: (fine: Omit<TrafficFine, 'id'>) => Promise<ActionResult>;
  deleteFine: (id: string) => Promise<ActionResult>;

  addUser: (user: Omit<User, 'id'>) => Promise<ActionResult>;
  updateUser: (
    id: string,
    updates: { fullName: string; email: string; role: UserRole }
  ) => Promise<ActionResult>;
  deleteUser: (id: string) => Promise<ActionResult>;

  startQuizAttempt: () => Promise<{ ok: boolean; attemptId?: number; questions?: QuizQuestion[]; error?: string }>;
  submitQuizAnswer: (attemptId: number, questionId: string, selectedOption1Based: number) => Promise<ActionResult>;
  finishQuizAttempt: (attemptId: number) => Promise<{ ok: boolean; result?: QuizAttemptResult; error?: string }>;
  setLatestQuizResult: (result: QuizAttemptResult | null) => void;
}

const SESSION_KEY = 'signscan_session_v2';
const LOCAL_AI_DETECTIONS_KEY = 'signscan_local_ai_detections_v1';
const LATEST_DETECTION_KEY = 'signscan_latest_detection_v2';
const LATEST_QUIZ_KEY = 'signscan_latest_quiz_v2';

const DEFAULT_SESSION: SessionState = {
  isLoggedIn: false,
  userId: null,
  userName: '',
  userEmail: '',
  userRole: null,
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  try {
    if (value === null || value === undefined) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, JSON.stringify(value));
    }
  } catch {
    // Ignore storage quota errors
  }
}

function formatDate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

function formatTime(d: Date): string {
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

const AppStateContext = createContext<AppStateContextValue | undefined>(undefined);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<SessionState>(() => {
    const saved = readJson<SessionState>(SESSION_KEY, DEFAULT_SESSION);
    if (saved.isLoggedIn && !getAccessToken()) return DEFAULT_SESSION;
    return saved;
  });

  const [users, setUsers] = useState<User[]>([]);
  const [signs, setSigns] = useState<TrafficSign[]>([]);
  const [remoteDetections, setRemoteDetections] = useState<Detection[]>([]);
  const [localAiDetections, setLocalAiDetections] = useState<Detection[]>(() =>
    readJson<Detection[]>(LOCAL_AI_DETECTIONS_KEY, [])
  );
  const [adminDetections, setAdminDetections] = useState<Detection[]>([]);
  const [fines, setFines] = useState<TrafficFine[]>([]);
  const [loginLogs, setLoginLogs] = useState<LoginLog[]>([]);
  const [adminQuizResults, setAdminQuizResults] = useState<AdminQuizResult[]>([]);
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);

  const [pendingImageUri, setPendingImageUri] = useState<string | null>(null);
  const [pendingImageFile, setPendingImageFile] = useState<File | null>(null);
  const [latestDetection, setLatestDetection] = useState<Detection | null>(() =>
    readJson<Detection | null>(LATEST_DETECTION_KEY, null)
  );
  const [latestQuizResult, setLatestQuizResultState] = useState<QuizAttemptResult | null>(() =>
    readJson<QuizAttemptResult | null>(LATEST_QUIZ_KEY, null)
  );
  const [toast, setToast] = useState<ToastState | null>(null);

  const [loadingSigns, setLoadingSigns] = useState(false);
  const [loadingFines, setLoadingFines] = useState(false);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [loadingDetections, setLoadingDetections] = useState(false);
  const [loadingAdminDetections, setLoadingAdminDetections] = useState(false);
  const [loadingLoginLogs, setLoadingLoginLogs] = useState(false);
  const [loadingQuizResults, setLoadingQuizResults] = useState(false);

  const detections = React.useMemo(() => {
    const userLocal = session.userEmail
      ? localAiDetections.filter(
          (d) => d.userEmail.toLowerCase() === session.userEmail.toLowerCase()
        )
      : localAiDetections;
    return [...userLocal, ...remoteDetections];
  }, [localAiDetections, remoteDetections, session.userEmail]);

  useEffect(() => {
    writeJson(SESSION_KEY, session);
  }, [session]);

  useEffect(() => {
    writeJson(LOCAL_AI_DETECTIONS_KEY, localAiDetections);
  }, [localAiDetections]);

  useEffect(() => {
    writeJson(LATEST_DETECTION_KEY, latestDetection);
  }, [latestDetection]);

  const setLatestQuizResult = useCallback((result: QuizAttemptResult | null) => {
    setLatestQuizResultState(result);
    writeJson(LATEST_QUIZ_KEY, result);
  }, []);

  const showToast = useCallback((message: string) => {
    const id = Date.now() + Math.random();
    setToast({ message, id });
    window.setTimeout(() => {
      setToast((curr) => (curr && curr.id === id ? null : curr));
    }, 3000);
  }, []);

  // ---------- Refresh Helpers (live Django + MySQL) ----------
  const refreshSigns = useCallback(async () => {
    setLoadingSigns(true);
    try {
      const data = await apiGetTrafficSigns();
      setSigns(data);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to load traffic signs');
    } finally {
      setLoadingSigns(false);
    }
  }, [showToast]);

  const refreshFines = useCallback(
    async (isAdmin = false) => {
      setLoadingFines(true);
      try {
        const data = isAdmin ? await apiGetAdminTrafficFines() : await apiGetTrafficFines();
        setFines(data);
      } catch (err) {
        showToast(err instanceof Error ? err.message : 'Failed to load traffic fines');
      } finally {
        setLoadingFines(false);
      }
    },
    [showToast]
  );

  const refreshUsers = useCallback(async () => {
    setLoadingUsers(true);
    try {
      const data = await apiAdminGetUsers();
      setUsers(data);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to load users');
    } finally {
      setLoadingUsers(false);
    }
  }, [showToast]);

  const refreshDetections = useCallback(async () => {
    setLoadingDetections(true);
    try {
      const data = await apiGetUserDetections(session.userEmail || 'User');
      setRemoteDetections(data);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to load detection history');
    } finally {
      setLoadingDetections(false);
    }
  }, [session.userEmail, showToast]);

  const refreshAdminDetections = useCallback(async () => {
    setLoadingAdminDetections(true);
    try {
      const data = await apiAdminGetDetections();
      setAdminDetections(data);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to load detections');
    } finally {
      setLoadingAdminDetections(false);
    }
  }, [showToast]);

  const refreshLoginLogs = useCallback(async () => {
    setLoadingLoginLogs(true);
    try {
      const data = await apiAdminGetLoginLogs();
      setLoginLogs(data);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to load login logs');
    } finally {
      setLoadingLoginLogs(false);
    }
  }, [showToast]);

  const refreshAdminQuizResults = useCallback(async () => {
    setLoadingQuizResults(true);
    try {
      const data = await apiAdminGetQuizResults();
      setAdminQuizResults(data);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to load quiz results');
    } finally {
      setLoadingQuizResults(false);
    }
  }, [showToast]);

  // ---------- Auth Actions ----------
  const loginUser = useCallback(
    async (email: string, password: string): Promise<ActionResult> => {
      try {
        const res = await apiUserLogin(email.trim(), password);
        const u = res.user;
        setSession({
          isLoggedIn: true,
          userId: u?.id ?? null,
          userName: u?.fullName ?? 'User',
          userEmail: u?.email ?? email.trim(),
          userRole: u?.role ?? 'user',
        });
        showToast(`Welcome ${u?.fullName ?? 'User'}`);
        return { ok: true };
      } catch (err) {
        return { ok: false, error: err instanceof Error ? err.message : 'Invalid credentials' };
      }
    },
    [showToast]
  );

  const loginAdmin = useCallback(
    async (email: string, password: string): Promise<ActionResult> => {
      try {
        const admin = await apiAdminLogin(email.trim(), password);
        setSession({
          isLoggedIn: true,
          userId: admin.id,
          userName: admin.fullName,
          userEmail: admin.email,
          userRole: 'admin',
        });
        showToast('Welcome Admin!');
        return { ok: true };
      } catch (err) {
        return { ok: false, error: err instanceof Error ? err.message : 'Login failed' };
      }
    },
    [showToast]
  );

  const registerUser = useCallback(
    async (fullName: string, email: string, password: string): Promise<ActionResult> => {
      try {
        await apiSignup(fullName.trim(), email.trim(), password);
        showToast('Account created successfully');
        return { ok: true };
      } catch (err) {
        return { ok: false, error: err instanceof Error ? err.message : 'Signup failed' };
      }
    },
    [showToast]
  );

  const resetPassword = useCallback(
    async (
      email: string,
      newPassword: string,
      confirmPassword: string
    ): Promise<ActionResult> => {
      try {
        await apiForgotPassword(email.trim(), newPassword, confirmPassword);
        showToast('Password reset successful! Please login.');
        return { ok: true };
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Password reset failed';
        return {
          ok: false,
          error:
            msg.includes('404')
              ? 'Forgot Password API is not configured in this Django backend.'
              : msg,
        };
      }
    },
    [showToast]
  );

  const logout = useCallback(() => {
    clearTokens();
    setSession(DEFAULT_SESSION);
    setRemoteDetections([]);
    setAdminDetections([]);
    setUsers([]);
    setLoginLogs([]);
    setAdminQuizResults([]);
    showToast('Logged out successfully');
  }, [showToast]);

  // ---------- Real Browser TFLite AI Detection ----------
  const runSignDetection = useCallback(
    async (imageSource: string | File): Promise<Detection> => {
      const result = await classifyTrafficSign(imageSource, 3);
      let displayUrl: string;
      if (typeof imageSource === 'string') {
        displayUrl = imageSource;
      } else {
        try {
          displayUrl = await fileToThumbnailDataUrl(imageSource, 320);
        } catch {
          displayUrl = URL.createObjectURL(imageSource);
        }
      }

      const now = new Date();
      const newDet: Detection = {
        id: `ai-${Date.now()}`,
        signName: result.signName,
        category: result.category,
        confidence: result.confidence,
        meaning: result.meaning,
        date: formatDate(now),
        time: formatTime(now),
        userEmail: session.userEmail || 'Guest User',
        imageUrl: displayUrl,
        topPredictions: result.topPredictions,
      };
      setLocalAiDetections((prev) => [newDet, ...prev]);
      setLatestDetection(newDet);
      return newDet;
    },
    [session.userEmail]
  );

  const deleteDetection = useCallback(
    async (id: string, isAdmin = false): Promise<ActionResult> => {
      if (id.startsWith('ai-')) {
        setLocalAiDetections((prev) => prev.filter((d) => d.id !== id));
        showToast('Detection Deleted');
        return { ok: true };
      }
      try {
        if (isAdmin) {
          await apiAdminDeleteDetection(id);
          setAdminDetections((prev) => prev.filter((d) => d.id !== id));
        } else {
          await apiDeleteUserDetection(id);
          setRemoteDetections((prev) => prev.filter((d) => d.id !== id));
        }
        showToast('Detection Deleted');
        return { ok: true };
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Delete failed';
        showToast(msg);
        return { ok: false, error: msg };
      }
    },
    [showToast]
  );

  // ---------- Fines ----------
  const addFine = useCallback(
    async (fine: Omit<TrafficFine, 'id'>): Promise<ActionResult> => {
      try {
        await apiAddTrafficFine(fine);
        showToast('Fine added successfully!');
        await refreshFines(true);
        return { ok: true };
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Failed to add fine';
        return { ok: false, error: msg };
      }
    },
    [refreshFines, showToast]
  );

  const deleteFine = useCallback(
    async (id: string): Promise<ActionResult> => {
      try {
        await apiDeleteTrafficFine(id);
        setFines((prev) => prev.filter((f) => f.id !== id));
        showToast('Fine deleted successfully!');
        return { ok: true };
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Delete fine failed';
        showToast(
          msg.includes('404')
            ? 'Delete Fine API is not configured in this Django backend.'
            : msg
        );
        return { ok: false, error: msg };
      }
    },
    [showToast]
  );

  // ---------- Admin Users ----------
  const addUser = useCallback(
    async (user: Omit<User, 'id'>): Promise<ActionResult> => {
      try {
        await apiAdminAddUser(user);
        showToast('User added successfully!');
        await refreshUsers();
        return { ok: true };
      } catch (err) {
        return { ok: false, error: err instanceof Error ? err.message : 'Failed to add user' };
      }
    },
    [refreshUsers, showToast]
  );

  const updateUser = useCallback(
    async (
      id: string,
      updates: { fullName: string; email: string; role: UserRole }
    ): Promise<ActionResult> => {
      try {
        await apiAdminUpdateUser(id, updates);
        setUsers((prev) =>
          prev.map((u) =>
            u.id === id
              ? {
                  ...u,
                  fullName: updates.fullName.trim(),
                  email: updates.email.trim(),
                  role: updates.role,
                }
              : u
          )
        );
        setSession((curr) =>
          curr.userId === id
            ? {
                ...curr,
                userName: updates.fullName.trim(),
                userEmail: updates.email.trim(),
                userRole: updates.role,
              }
            : curr
        );
        showToast('User updated successfully');
        return { ok: true };
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Update failed';
        showToast(msg);
        return { ok: false, error: msg };
      }
    },
    [showToast]
  );

  const deleteUser = useCallback(
    async (id: string): Promise<ActionResult> => {
      try {
        await apiAdminDeleteUser(id);
        setUsers((prev) => prev.filter((u) => u.id !== id));
        showToast('User deleted');
        return { ok: true };
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Delete failed';
        showToast(msg);
        return { ok: false, error: msg };
      }
    },
    [showToast]
  );

  // ---------- Quiz (real Django API) ----------
  const startQuizAttempt = useCallback(async () => {
    try {
      const { attemptId, questions } = await apiStartQuiz();
      setQuizQuestions(questions);
      return { ok: true, attemptId, questions };
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to start quiz';
      showToast(msg);
      return { ok: false, error: msg };
    }
  }, [showToast]);

  const submitQuizAnswer = useCallback(
    async (attemptId: number, questionId: string, selectedOption1Based: number) => {
      try {
        await apiSubmitQuizAnswer(attemptId, questionId, selectedOption1Based);
        return { ok: true };
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Failed to submit answer';
        showToast(msg);
        return { ok: false, error: msg };
      }
    },
    [showToast]
  );

  const finishQuizAttempt = useCallback(
    async (attemptId: number) => {
      try {
        const summary = await apiFinishQuiz(attemptId);
        let reviewItems: QuizAttemptResult['reviewItems'] = [];
        try {
          reviewItems = await apiGetQuizReview(attemptId);
        } catch {
          reviewItems = [];
        }
        const result: QuizAttemptResult = {
          attemptId: String(attemptId),
          score: summary.score,
          total: summary.total_questions,
          date: `${formatDate(new Date())} ${formatTime(new Date())}`,
          reviewItems,
        };
        setLatestQuizResult(result);
        return { ok: true, result };
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Failed to finish quiz';
        showToast(msg);
        return { ok: false, error: msg };
      }
    },
    [setLatestQuizResult, showToast]
  );

  return (
    <AppStateContext.Provider
      value={{
        session,
        users,
        signs,
        detections,
        adminDetections,
        fines,
        loginLogs,
        adminQuizResults,
        quizQuestions,
        pendingImageUri,
        pendingImageFile,
        latestDetection,
        latestQuizResult,
        toast,
        loadingSigns,
        loadingFines,
        loadingUsers,
        loadingDetections,
        loadingAdminDetections,
        loadingLoginLogs,
        loadingQuizResults,
        showToast,
        loginUser,
        loginAdmin,
        registerUser,
        resetPassword,
        logout,
        refreshSigns,
        refreshFines,
        refreshUsers,
        refreshDetections,
        refreshAdminDetections,
        refreshLoginLogs,
        refreshAdminQuizResults,
        setPendingImageUri,
        setPendingImageFile,
        runSignDetection,
        deleteDetection,
        addFine,
        deleteFine,
        addUser,
        updateUser,
        deleteUser,
        startQuizAttempt,
        submitQuizAnswer,
        finishQuizAttempt,
        setLatestQuizResult,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return ctx;
}
