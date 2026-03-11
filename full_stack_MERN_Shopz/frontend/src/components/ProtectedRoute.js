import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ user, children, adminOnly }) => {
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (adminOnly && user.role !== 'ADMIN') {
    return <Navigate to="/" replace />;
  }
  return children;
};

export default ProtectedRoute;