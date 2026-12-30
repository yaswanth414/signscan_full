import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppStateProvider, useAppState } from './context/AppStateContext';
import { Toast } from './components/Toast';

// Shared & Auth (6)
import { SplashPage } from './pages/shared/SplashPage';
import { RoleSelectionPage } from './pages/shared/RoleSelectionPage';
import { UserLoginPage } from './pages/auth/UserLoginPage';
import { UserSignUpPage } from './pages/auth/UserSignUpPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { AdminLoginPage } from './pages/auth/AdminLoginPage';

// User (15)
import { UserDashboardPage } from './pages/user/UserDashboardPage';
import { ProfilePage } from './pages/user/ProfilePage';
import { SubscriptionPage } from './pages/user/SubscriptionPage';
import { ImageUploadPage } from './pages/user/ImageUploadPage';
import { ImageDetectionPage } from './pages/user/ImageDetectionPage';
import { DetectionFinishedPage } from './pages/user/DetectionFinishedPage';
import { TrafficSignLibraryPage } from './pages/user/TrafficSignLibraryPage';
import { SignDetailsPage } from './pages/user/SignDetailsPage';
import { DetectionHistoryPage } from './pages/user/DetectionHistoryPage';
import { UserDetectionDetailsPage } from './pages/user/UserDetectionDetailsPage';
import { UserTrafficFinesPage } from './pages/user/UserTrafficFinesPage';
import { TrafficFineDetailsPage } from './pages/user/TrafficFineDetailsPage';
import { QuizLearningPage } from './pages/user/QuizLearningPage';
import { QuizQuestionsPage } from './pages/user/QuizQuestionsPage';
import { UserQuizResultPage } from './pages/user/UserQuizResultPage';

// Admin (9 active)
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { ManageFinesPage } from './pages/admin/ManageFinesPage';
import { AddFinePage } from './pages/admin/AddFinePage';
import { ManageUsersPage } from './pages/admin/ManageUsersPage';
import { AddUserPage } from './pages/admin/AddUserPage';
import { MonitorDetectionsPage } from './pages/admin/MonitorDetectionsPage';
import { AdminDetectionDetailsPage } from './pages/admin/AdminDetectionDetailsPage';
import { LoginActivityLogsPage } from './pages/admin/LoginActivityLogsPage';
import { AdminQuizResultsPage } from './pages/admin/AdminQuizResultsPage';

const RequireUser: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { session } = useAppState();
  if (!session.isLoggedIn) {
    return <Navigate to="/user/login" replace />;
  }
  return children;
};

const RequireAdmin: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { session } = useAppState();
  if (!session.isLoggedIn || session.userRole !== 'admin') {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
};

export default function App() {
  return (
    <AppStateProvider>
      <BrowserRouter>
        <Routes>
          {/* Shared & Auth */}
          <Route path="/" element={<SplashPage />} />
          <Route path="/role-selection" element={<RoleSelectionPage />} />
          <Route path="/user/login" element={<UserLoginPage />} />
          <Route path="/user/signup" element={<UserSignUpPage />} />
          <Route path="/user/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />

          {/* User Modules */}
          <Route path="/user/dashboard" element={<RequireUser><UserDashboardPage /></RequireUser>} />
          <Route path="/user/profile" element={<RequireUser><ProfilePage /></RequireUser>} />
          <Route path="/user/subscription" element={<RequireUser><SubscriptionPage /></RequireUser>} />
          <Route path="/user/upload" element={<RequireUser><ImageUploadPage /></RequireUser>} />
          <Route path="/user/detect" element={<RequireUser><ImageDetectionPage /></RequireUser>} />
          <Route path="/user/detect/result" element={<RequireUser><DetectionFinishedPage /></RequireUser>} />
          <Route path="/user/library" element={<RequireUser><TrafficSignLibraryPage /></RequireUser>} />
          <Route path="/user/library/:id" element={<RequireUser><SignDetailsPage /></RequireUser>} />
          <Route path="/user/history" element={<RequireUser><DetectionHistoryPage /></RequireUser>} />
          <Route path="/user/history/:id" element={<RequireUser><UserDetectionDetailsPage /></RequireUser>} />
          <Route path="/user/fines" element={<RequireUser><UserTrafficFinesPage /></RequireUser>} />
          <Route path="/user/fines/:id" element={<RequireUser><TrafficFineDetailsPage isAdmin={false} /></RequireUser>} />
          <Route path="/user/quiz" element={<RequireUser><QuizLearningPage /></RequireUser>} />
          <Route path="/user/quiz/play" element={<RequireUser><QuizQuestionsPage /></RequireUser>} />
          <Route path="/user/quiz/result" element={<RequireUser><UserQuizResultPage /></RequireUser>} />

          {/* Admin Modules */}
          <Route path="/admin/dashboard" element={<RequireAdmin><AdminDashboardPage /></RequireAdmin>} />
          <Route path="/admin/fines" element={<RequireAdmin><ManageFinesPage /></RequireAdmin>} />
          <Route path="/admin/fines/add" element={<RequireAdmin><AddFinePage /></RequireAdmin>} />
          <Route path="/admin/fines/:id" element={<RequireAdmin><TrafficFineDetailsPage isAdmin={true} /></RequireAdmin>} />
          <Route path="/admin/users" element={<RequireAdmin><ManageUsersPage /></RequireAdmin>} />
          <Route path="/admin/users/add" element={<RequireAdmin><AddUserPage /></RequireAdmin>} />
          <Route path="/admin/detections" element={<RequireAdmin><MonitorDetectionsPage /></RequireAdmin>} />
          <Route path="/admin/detections/:id" element={<RequireAdmin><AdminDetectionDetailsPage /></RequireAdmin>} />
          <Route path="/admin/login-logs" element={<RequireAdmin><LoginActivityLogsPage /></RequireAdmin>} />
          <Route path="/admin/quiz-results" element={<RequireAdmin><AdminQuizResultsPage /></RequireAdmin>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Toast />
      </BrowserRouter>
    </AppStateProvider>
  );
}
