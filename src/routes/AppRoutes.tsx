
import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Layouts
import AdminLayout from '../components/layout/AdminLayout';
import UserLayout from '../components/layout/UserLayout';

// Route Guards
import PrivateRoute from './PrivateRoute';
import AdminRoute from './AdminRoute';

// Standalone Pages
import LandingPage from '../features/landing/pages/LandingPage';
import Login from '../features/auth/pages/Login';
import Signup from '../features/auth/pages/Signup';
import TermsOfService from '../features/legal/pages/TermsOfService';
import ForgotPassword from '../features/auth/pages/ForgotPassword';
import ResetPassword from '../features/auth/pages/ResetPassword';

// User Pages
import UserDashboard from '../features/dashboard/user/pages/UserDashboard';
import Portfolio from '../features/dashboard/user/pages/Portfolio';
import Transactions from '../features/dashboard/user/pages/Transactions';
import UserSettings from '../features/dashboard/user/pages/UserSettings';

// Admin Pages
import AdminDashboard from '../features/dashboard/admin/pages/AdminDashboard';
import AdminUsers from '../features/dashboard/admin/pages/Users';
import AddUser from '../features/dashboard/admin/pages/AddUser';
import UserDetail from '../features/dashboard/admin/pages/UserDetail';
import RolesPage from '../features/dashboard/admin/pages/Roles';
import AccessControl from '../features/dashboard/admin/pages/AccessControl';
import AdminInvestments from '../features/dashboard/admin/pages/Investments';
import AdminReports from '../features/dashboard/admin/pages/Reports';
import AdminEmail from '../features/dashboard/admin/pages/Email';
import AdminSettings from '../features/dashboard/admin/pages/AdminSettings';
import FileManager from '../features/dashboard/admin/pages/FileManager';

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Standalone Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/terms-of-service" element={<TermsOfService />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      {/* User Routes with Layout */}
      <Route element={<PrivateRoute />}>
        <Route element={<UserLayout />}>
          <Route path="/dashboard" element={<UserDashboard />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/settings" element={<UserSettings />} />
        </Route>
      </Route>

      {/* Admin Routes with Layout */}
      <Route element={<AdminRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/users/add" element={<AddUser />} />
          <Route path="/admin/users/:id" element={<UserDetail />} />
          <Route path="/admin/roles" element={<RolesPage />} />
          <Route path="/admin/access-control" element={<AccessControl />} />
          <Route path="/admin/investments" element={<AdminInvestments />} />
          <Route path="/admin/reports" element={<AdminReports />} />
          <Route path="/admin/email" element={<AdminEmail />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
          <Route path="/admin/file_manager" element={<FileManager />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default AppRoutes;
