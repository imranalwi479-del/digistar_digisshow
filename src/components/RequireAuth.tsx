import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../auth/AuthProvider';

export const RequireAuth: React.FC<{ children: React.ReactNode; admin?: boolean }> = ({
  children,
  admin = false,
}) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center gap-2 bg-[#F3EFE5] text-sm text-[#68765A]">
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        Memeriksa sesi…
      </div>
    );
  }

  if (!user) {
    return <Navigate to={`/masuk?next=${encodeURIComponent(location.pathname)}`} replace />;
  }

  if (admin && user.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};
