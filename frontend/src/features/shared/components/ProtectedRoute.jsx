import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../auth/context/AuthContext';

const ProtectedRoute = () => {
  const { usuario, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="spinner spinner-lg"></div>
      </div>
    );
  }

  return usuario ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;