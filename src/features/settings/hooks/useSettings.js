import { useSettingsContext, DEFAULT_USER_SETTINGS } from "../context/SettingsContext";

export const useSettings = () => {
  const context = useSettingsContext();
  if (!context) {
    // Fallback if rendered outside provider
    return {
      settings: DEFAULT_USER_SETTINGS,
      loading: false,
      isUpdating: false,
      updateSettings: async () => ({ success: false, error: "SettingsProvider missing" }),
      refetchSettings: async () => {}
    };
  }
  return context;
};
