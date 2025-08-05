import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Page Imports
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AuthCallbackPage from './pages/AuthCallbackPage';
import GoogleRegisterPage from './pages/GoogleRegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import VendorDashboard from './pages/VendorDashboard';
import AdminDashboard from './pages/AdminDashboard';

// Vendor Page Imports
import TaskListPage from './pages/vendor/TaskListPage';
import PackagesPage from './pages/vendor/PackagesPage';
import StatsPage from './pages/vendor/StatsPage';
import ReferralPage from './pages/vendor/ReferralPage'; // Use the combined referral page
import ProfilePage from './pages/vendor/ProfilePage';   // Corrected import path

// Admin Page Imports
import UserManagementPage from './pages/admin/UserManagementPage';
import PackageManagementPage from './pages/admin/PackageManagementPage';
import TaskManagementPage from './pages/admin/TaskManagementPage';
import SubmissionReviewPage from './pages/admin/SubmissionReviewPage';
import ReferralTreePage from './pages/admin/ReferralTreePage';

// Auth Imports
import PrivateRoute from './components/auth/PrivateRoute';
import AdminRoute from './components/auth/AdminRoute';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* --- Public & Auth Routes --- */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/auth/callback" element={<AuthCallbackPage />} />
        <Route path="/google-register" element={<GoogleRegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password/:token" element={<ResetPasswordPage />} />

        {/* --- Protected Vendor Routes --- */}
        <Route path="/dashboard" element={<PrivateRoute />}>
          <Route element={<VendorDashboard />}>
            <Route index element={<Navigate to="tasks" replace />} />
            <Route path="tasks" element={<TaskListPage />} />
            <Route path="packages" element={<PackagesPage />} />
            <Route path="stats" element={<StatsPage />} />
            <Route path="referrals" element={<ReferralPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>
        </Route>
        
        {/* --- Protected Admin Routes --- */}
        <Route path="/admin" element={<AdminRoute />}>
          <Route element={<AdminDashboard />}>
            <Route index element={<Navigate to="users" replace />} />
            <Route path="users" element={<UserManagementPage />} />
            <Route path="packages" element={<PackageManagementPage />} />
            <Route path="tasks" element={<TaskManagementPage />} />
            <Route path="submissions" element={<SubmissionReviewPage />} />
            <Route path="referrals" element={<ReferralTreePage />} />
          </Route>
        </Route>

        {/* --- Default Route redirects to login --- */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;