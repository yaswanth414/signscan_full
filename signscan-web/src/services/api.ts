import {
  AdminQuizResult,
  Detection,
  LoginLog,
  QuizQuestion,
  QuizReviewItem,
  SignCategory,
  TrafficFine,
  TrafficSign,
  User,
  UserRole,
} from '../types';

const TOKEN_STORAGE_KEY = 'signscan_jwt_access';
const REFRESH_STORAGE_KEY = 'signscan_jwt_refresh';

export function getAccessToken(): string | null {
  return localStorage.getItem(TOKEN_STORAGE_KEY);
}

export function saveTokens(access?: string | null, refresh?: string | null) {
  if (access) localStorage.setItem(TOKEN_STORAGE_KEY, access);
  if (refresh) localStorage.setItem(REFRESH_STORAGE_KEY, refresh);
}

export function clearTokens() {
  localStorage.removeItem(TOKEN_STORAGE_KEY);
  localStorage.removeItem(REFRESH_STORAGE_KEY);
}

export function resolveMediaUrl(url?: string | null): string {
  if (!url) return '';
  if (url.startsWith('data:') || url.startsWith('blob:')) return url;
  const mediaIdx = url.indexOf('/media/');
  if (mediaIdx !== -1) return url.slice(mediaIdx);
  if (url.startsWith('/')) return url;
  return `/media/${url}`;
}

export function normalizeCategory(raw?: string | null): SignCategory {
  const lower = (raw || '').toLowerCase();
  if (lower.includes('reg')) return 'Regulatory';
  if (lower.includes('info')) return 'Informational';
  return 'Warning';
}

export function normalizeRole(raw?: string | null): UserRole {
  return (raw || '').toLowerCase() === 'admin' ? 'admin' : 'user';
}

export function splitIsoTimestamp(raw?: string | null): { date: string; time: string } {
  if (!raw) return { date: '', time: '' };
  if (raw.includes('T')) {
    const [d, rest] = raw.split('T');
    return { date: d, time: (rest || '').slice(0, 5) };
  }
  const parts = raw.split(' ');
  return { date: parts[0] || raw, time: (parts[1] || '').slice(0, 5) };
}

function extractErrorMessage(data: unknown, status: number): string {
  if (typeof data === 'string' && data.trim()) {
    const lower = data.toLowerCase();
    if (lower.includes('<!doctype html') || lower.includes('<html')) {
      return `Backend returned HTTP ${status}`;
    }
    return data.slice(0, 180);
  }
  if (data && typeof data === 'object') {
    const obj = data as Record<string, unknown>;
    if (typeof obj.error === 'string') return obj.error;
    if (typeof obj.detail === 'string') return obj.detail;
    if (typeof obj.message === 'string') return obj.message;
    const firstVal = Object.values(obj)[0];
    if (Array.isArray(firstVal) && typeof firstVal[0] === 'string') return firstVal[0];
    if (typeof firstVal === 'string') return firstVal;
  }
  return `Request failed (${status})`;
}

async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
  useAuth = false
): Promise<T> {
  const headers = new Headers(options.headers || {});
  if (!(options.body instanceof FormData) && options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (useAuth) {
    const token = getAccessToken();
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
  }

  let res: Response;
  try {
    res = await fetch(`/api/${path}`, { ...options, headers });
  } catch {
    throw new Error('Cannot connect to Django server (make sure manage.py runserver is running on port 8000)');
  }

  const contentType = res.headers.get('content-type') || '';
  const body = contentType.includes('application/json') ? await res.json() : await res.text();

  if (!res.ok) {
    throw new Error(extractErrorMessage(body, res.status));
  }

  return body as T;
}

// ---------- Auth ----------
interface RawLoginResponse {
  message: string;
  access?: string;
  refresh?: string;
  user?: {
    id: number;
    full_name: string;
    email: string;
    role: string;
  };
  admin?: {
    id: number;
    email: string;
    is_superuser: boolean;
  };
}

export async function apiUserLogin(email: string, password: string) {
  const data = await apiRequest<RawLoginResponse>('login/', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  saveTokens(data.access, data.refresh);
  return {
    access: data.access || null,
    refresh: data.refresh || null,
    user: data.user
      ? {
          id: String(data.user.id),
          fullName: data.user.full_name,
          email: data.user.email,
          role: normalizeRole(data.user.role),
        }
      : null,
  };
}

export async function apiAdminLogin(email: string, password: string) {
  // 1) Check admin access via Django's /api/admin/login/ (enforces is_staff check)
  const adminRes = await apiRequest<RawLoginResponse>('admin/login/', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

  // 2) Obtain JWT Bearer tokens from /api/login/ because myproject's admin_login
  //    does not return access/refresh tokens required by /api/admin/detections/.
  let access: string | null = adminRes.access || null;
  let refresh: string | null = adminRes.refresh || null;
  let fullName = 'Admin';
  if (!access) {
    const tokenRes = await apiRequest<RawLoginResponse>('login/', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    access = tokenRes.access || null;
    refresh = tokenRes.refresh || null;
    if (tokenRes.user?.full_name) fullName = tokenRes.user.full_name;
  }
  saveTokens(access, refresh);

  const info = adminRes.admin || adminRes.user;
  return {
    id: info ? String(info.id) : 'admin',
    fullName,
    email: info?.email || email,
    role: 'admin' as UserRole,
  };
}

export async function apiSignup(fullName: string, email: string, password: string) {
  return apiRequest<{ message: string }>('signup/', {
    method: 'POST',
    body: JSON.stringify({ full_name: fullName, email, password }),
  });
}

export async function apiForgotPassword(
  email: string,
  newPassword: string,
  confirmPassword: string
) {
  return apiRequest('forgot-password/', {
    method: 'POST',
    body: JSON.stringify({
      email,
      new_password: newPassword,
      confirm_password: confirmPassword,
    }),
  });
}

// ---------- Traffic Signs ----------
interface RawTrafficSign {
  id: number;
  title: string;
  image: string | null;
  category: string;
  shape: string;
  color: string;
  meaning: string;
}

export async function apiGetTrafficSigns(category?: string): Promise<TrafficSign[]> {
  const qs = category && category.toLowerCase() !== 'all' ? `?category=${encodeURIComponent(category.toLowerCase())}` : '';
  const data = await apiRequest<RawTrafficSign[]>(`signs/${qs}`);
  return data.map((s) => ({
    id: String(s.id),
    name: s.title,
    category: normalizeCategory(s.category),
    shape: s.shape ? s.shape.charAt(0).toUpperCase() + s.shape.slice(1) : '—',
    color: s.color ? s.color.charAt(0).toUpperCase() + s.color.slice(1) : '—',
    meaning: s.meaning,
    imageUrl: resolveMediaUrl(s.image),
  }));
}

// ---------- Traffic Fines ----------
interface RawTrafficFine {
  id: number;
  violation_name: string;
  description: string;
  fine_amount: number;
  legal_reference: string;
  additional_penalty?: string | null;
}

function mapFine(f: RawTrafficFine): TrafficFine {
  return {
    id: String(f.id),
    violationName: f.violation_name,
    description: f.description,
    amount: Number(f.fine_amount),
    legalReference: f.legal_reference || '',
    penalty: f.additional_penalty || undefined,
  };
}

export async function apiGetTrafficFines(): Promise<TrafficFine[]> {
  const data = await apiRequest<RawTrafficFine[]>('traffic-fines/');
  return data.map(mapFine);
}

export async function apiGetAdminTrafficFines(): Promise<TrafficFine[]> {
  const data = await apiRequest<RawTrafficFine[]>('admin/traffic-fines/');
  return data.map(mapFine);
}

export async function apiAddTrafficFine(fine: Omit<TrafficFine, 'id'>) {
  return apiRequest('admin/traffic-fines/add/', {
    method: 'POST',
    body: JSON.stringify({
      violation_name: fine.violationName,
      description: fine.description,
      fine_amount: Math.round(fine.amount),
      legal_reference: fine.legalReference,
      additional_penalty: fine.penalty || '',
    }),
  });
}

export async function apiDeleteTrafficFine(id: string) {
  return apiRequest(`admin/traffic-fines/${encodeURIComponent(id)}/delete/`, {
    method: 'POST',
  });
}

// ---------- Admin Users ----------
interface RawUser {
  id: number;
  full_name: string;
  email: string;
  role: string;
}

export async function apiAdminGetUsers(): Promise<User[]> {
  const data = await apiRequest<RawUser[]>('admin/users/');
  return data.map((u) => ({
    id: String(u.id),
    fullName: u.full_name,
    email: u.email,
    role: normalizeRole(u.role),
  }));
}

export async function apiAdminAddUser(user: Omit<User, 'id'>) {
  return apiRequest('admin/users/add/', {
    method: 'POST',
    body: JSON.stringify({
      full_name: user.fullName,
      email: user.email,
      role: user.role === 'admin' ? 'Admin' : 'User',
      password: user.password,
    }),
  });
}

export async function apiAdminUpdateUser(
  id: string,
  updates: { fullName: string; email: string; role: UserRole }
) {
  // Note: myproject/myapp/urls.py defines PATCH /api/admin/users/<user_id>/
  return apiRequest(`admin/users/${encodeURIComponent(id)}/`, {
    method: 'PATCH',
    body: JSON.stringify({
      full_name: updates.fullName,
      email: updates.email,
      role: updates.role === 'admin' ? 'Admin' : 'User',
    }),
  });
}

export async function apiAdminDeleteUser(id: string) {
  return apiRequest(`admin/users/${encodeURIComponent(id)}/delete/`, {
    method: 'DELETE',
  });
}

// ---------- Admin Logs & Quiz Results ----------
interface RawLoginLog {
  id: number;
  email: string;
  role: string;
  login_time: string;
}

export async function apiAdminGetLoginLogs(): Promise<LoginLog[]> {
  const data = await apiRequest<RawLoginLog[]>('admin/login-activity/');
  return data.map((l) => {
    const { date, time } = splitIsoTimestamp(l.login_time);
    return {
      id: String(l.id),
      email: l.email,
      timestamp: `${date} ${time}`.trim(),
      role: normalizeRole(l.role),
    };
  });
}

interface RawAdminQuizResult {
  id: number;
  email: string;
  date: string;
  score_text: string;
}

export async function apiAdminGetQuizResults(): Promise<AdminQuizResult[]> {
  const data = await apiRequest<RawAdminQuizResult[]>('admin/quiz-results/');
  return data.map((r) => {
    const parts = (r.score_text || '0 / 12').split('/').map((s) => Number(s.trim()));
    return {
      id: String(r.id),
      email: r.email || 'Guest',
      date: r.date,
      score: Number.isFinite(parts[0]) ? parts[0] : 0,
      total: Number.isFinite(parts[1]) ? parts[1] : 12,
    };
  });
}

// ---------- Detections ----------
interface RawDetection {
  id: number;
  user_email?: string;
  sign_name: string;
  category: string;
  confidence: number;
  meaning: string;
  image: string | null;
  detected_at: string;
}

function mapDetection(d: RawDetection, fallbackEmail = 'User'): Detection {
  const { date, time } = splitIsoTimestamp(d.detected_at);
  return {
    id: String(d.id),
    signName: d.sign_name,
    category: normalizeCategory(d.category),
    confidence: Math.round(Number(d.confidence) * 10) / 10,
    meaning: d.meaning || '',
    date,
    time,
    userEmail: d.user_email || fallbackEmail,
    imageUrl: resolveMediaUrl(d.image),
  };
}

export async function apiGetUserDetections(userEmail: string): Promise<Detection[]> {
  const data = await apiRequest<RawDetection[]>('detection-history/', {}, true);
  return data.map((d) => mapDetection(d, userEmail));
}

export async function apiAdminGetDetections(): Promise<Detection[]> {
  const data = await apiRequest<RawDetection[]>('admin/detections/', {}, true);
  return data.map((d) => mapDetection(d, 'Guest User'));
}

export async function apiDeleteUserDetection(id: string) {
  return apiRequest(`detection-history/${encodeURIComponent(id)}/delete/`, {
    method: 'DELETE',
  }, true);
}

export async function apiAdminDeleteDetection(id: string) {
  return apiRequest(`admin/detections/${encodeURIComponent(id)}/delete/`, {
    method: 'DELETE',
  }, true);
}

// ---------- Quiz ----------
interface RawQuizQuestion {
  id: number;
  question_text: string;
  options: string[];
  category: string;
}

export async function apiStartQuiz(): Promise<{
  attemptId: number;
  questions: QuizQuestion[];
}> {
  const data = await apiRequest<{ attempt_id: number; questions: RawQuizQuestion[] }>(
    'quiz/start/',
    { method: 'POST' },
    true
  );
  return {
    attemptId: data.attempt_id,
    questions: data.questions.map((q) => ({
      id: String(q.id),
      question: q.question_text,
      options: [
        q.options[0] ?? '',
        q.options[1] ?? '',
        q.options[2] ?? '',
        q.options[3] ?? '',
      ],
      correctIndex: -1, // Evaluated by Django backend
      explanation: '',
    })),
  };
}

export async function apiSubmitQuizAnswer(
  attemptId: number,
  questionId: string,
  selectedOption1Based: number
) {
  return apiRequest<{ is_correct: boolean }>(
    'quiz/answer/',
    {
      method: 'POST',
      body: JSON.stringify({
        attempt_id: attemptId,
        question_id: Number(questionId),
        selected_option: selectedOption1Based,
      }),
    },
    true
  );
}

export async function apiFinishQuiz(attemptId: number) {
  return apiRequest<{ score: number; total_questions: number; accuracy: number }>(
    'quiz/finish/',
    {
      method: 'POST',
      body: JSON.stringify({ attempt_id: attemptId }),
    },
    true
  );
}

interface RawQuizReviewItem {
  question: string;
  your_answer: string;
  correct_answer: string;
  is_correct: boolean;
  explanation: string;
}

export async function apiGetQuizReview(attemptId: number): Promise<QuizReviewItem[]> {
  const data = await apiRequest<RawQuizReviewItem[]>(
    `quiz/review/${encodeURIComponent(String(attemptId))}/`
  );
  return data.map((item, idx) => ({
    questionIndex: idx + 1,
    question: item.question,
    yourAnswer: item.your_answer,
    correctAnswer: item.correct_answer,
    explanation: item.explanation,
    isCorrect: Boolean(item.is_correct),
  }));
}
