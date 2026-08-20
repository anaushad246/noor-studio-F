import React from "react";
import { AuthProvider } from "@/context/AuthContext";
import { AppRoutes } from "@/routes/AppRoutes";
import { SettingsProvider } from "@/features/settings/context/SettingsContext";
import { NotificationProvider } from "@/features/notification/context/NotificationContext";
import { ToastContainer } from "@/features/notification/components/ToastContainer";

function App() {
  return (
    <AuthProvider>
      <SettingsProvider>
        <NotificationProvider>
          <AppRoutes />
          <ToastContainer />
        </NotificationProvider>
      </SettingsProvider>
    </AuthProvider>
  );
}

export default App;
