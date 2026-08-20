import React, { createContext, useContext, useState, useCallback } from "react";

const NotificationContext = createContext(null);

export const NotificationProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(({ type = "info", title, message, duration = 4000 }) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
    const newToast = { id, type, title, message };

    setToasts((prev) => [...prev.slice(-4), newToast]); // Limit to 5 max active toasts

    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }

    return id;
  }, [removeToast]);

  const notifySuccess = useCallback(({ title, message, duration }) => {
    return addToast({ type: "success", title: title || "Success", message, duration });
  }, [addToast]);

  const notifyError = useCallback(({ title, message, duration }) => {
    return addToast({ type: "error", title: title || "Error", message, duration });
  }, [addToast]);

  const notifyWarning = useCallback(({ title, message, duration }) => {
    return addToast({ type: "warning", title: title || "Warning", message, duration });
  }, [addToast]);

  const notifyInfo = useCallback(({ title, message, duration }) => {
    return addToast({ type: "info", title: title || "Notice", message, duration });
  }, [addToast]);

  return (
    <NotificationContext.Provider
      value={{
        toasts,
        notifySuccess,
        notifyError,
        notifyWarning,
        notifyInfo,
        removeToast
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotificationContext = () => useContext(NotificationContext);
