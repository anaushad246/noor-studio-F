import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { AuthLayout } from "@/layouts/AuthLayout";
import { DashboardLayout } from "@/layouts/DashboardLayout";
import { Login } from "@/features/auth/pages/Login";
import { Signup } from "@/features/auth/pages/Signup";
import { Overview } from "@/features/dashboard/pages/Overview";
import { CalendarView } from "@/features/calendar/pages/CalendarView";
import { SettingsPage } from "@/features/settings/pages/SettingsPage";
import { ROUTES } from "@/constants/routes";

const UnknownRouteRedirect = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50 text-emerald-800">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-700"></div>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to={ROUTES.ROOT} replace />;
  } else {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }
};

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<AuthLayout />}>
        <Route path={ROUTES.LOGIN} element={<Login />} />
        <Route path={ROUTES.SIGNUP} element={<Signup />} />
      </Route>

      {/* Protected Workspace Routes */}
      <Route path={ROUTES.ROOT} element={<DashboardLayout />}>
        <Route index element={<Overview />} />
        <Route path="calendar" element={<CalendarView />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      {/* Unknown Routes */}
      <Route path={ROUTES.WILDCARD} element={<UnknownRouteRedirect />} />
    </Routes>
  );
};
