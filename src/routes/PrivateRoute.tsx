
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

// This is a mock authentication check. Replace with your actual auth logic.
const useAuth = () => {
  // For demonstration, we'll assume the user is logged in.
  // In a real app, you'd check for a token in localStorage, context, etc.
  return { isAuthenticated: true };
};

const PrivateRoute: React.FC = () => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute;
