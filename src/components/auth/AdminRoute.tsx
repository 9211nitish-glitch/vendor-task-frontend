import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const decodeJwt = (token: string) => {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch (e) {
    return null;
  }
};

const AdminRoute: React.FC = () => {
  const token = localStorage.getItem('token');

  if (!token) {
    return <Navigate to="/login" />;
  }

  const decodedToken = decodeJwt(token);

  if (decodedToken && decodedToken.user.role === 'admin') {
    return <Outlet />;
  } else {
    // If not an admin, send them to the regular user dashboard
    return <Navigate to="/dashboard" />;
  }
};

export default AdminRoute;