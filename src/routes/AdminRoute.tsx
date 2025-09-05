
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

// This is a mock authentication and role check. Replace with your actual logic.
const useAdminAuth = () => {
  // In a real app, you'd check the user's role from your auth context/token.
  return { isAdmin: true };
};

const AdminRoute: React.FC = () => {
  const { isAdmin } = useAdminAuth();
  return isAdmin ? <Outlet /> : <Navigate to="/login" />;
};

export default AdminRoute;
