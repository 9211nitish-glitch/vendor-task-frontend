import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const PrivateRoute: React.FC = () => {
  const token = localStorage.getItem('token');

  // If a token exists, show the page. If not, go to login.
  return token ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute;