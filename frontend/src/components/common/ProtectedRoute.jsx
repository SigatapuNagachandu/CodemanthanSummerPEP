import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // If logged in but wrong role, send to their own role dashboard
    switch (user.role) {
      case 'admin': return <Navigate to="/dashboard/admin" replace />;
      case 'organizer': return <Navigate to="/dashboard/organizer" replace />;
      case 'judge': return <Navigate to="/dashboard/judge" replace />;
      default: return <Navigate to="/dashboard/candidate" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
