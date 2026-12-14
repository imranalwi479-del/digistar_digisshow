import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import App from './App';
import { RequireAuth } from './components/RequireAuth';
import { AdminDashboard } from './pages/AdminDashboard';
import { AuthPage } from './pages/AuthPage';
import { UserDashboard } from './pages/UserDashboard';

export const Router: React.FC = () => (
  <Routes>
    <Route path="/" element={<App />} />
    <Route path="/masuk" element={<AuthPage mode="signin" />} />
    <Route path="/daftar" element={<AuthPage mode="signup" />} />
    <Route
      path="/dashboard"
      element={
        <RequireAuth>
          <UserDashboard />
        </RequireAuth>
      }
    />
    <Route
      path="/admin"
      element={
        <RequireAuth admin>
          <AdminDashboard />
        </RequireAuth>
      }
    />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);
