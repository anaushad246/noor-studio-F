import { useNotificationContext } from "../context/NotificationContext";

export const useNotification = () => {
  const context = useNotificationContext();
  if (!context) {
    // Fallback stub if rendered outside provider
    return {
      toasts: [],
      notifySuccess: () => {},
      notifyError: () => {},
      notifyWarning: () => {},
      notifyInfo: () => {},
      removeToast: () => {}
    };
  }
  return context;
};
