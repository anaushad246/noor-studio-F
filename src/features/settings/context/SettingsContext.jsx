import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { fetchUserSettings, updateUserSettings } from "../api/settings.api";

const getDetectedTimezone = () => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch {
    return "UTC";
  }
};

export const DEFAULT_USER_SETTINGS = Object.freeze({
  version: 1,
  general: {
    displayLanguage: "English",
    theme: "Dark",
    timezone: getDetectedTimezone()
  },
  ai: {
    provider: {
      id: "gemini",
      model: "gemini-2.5-flash"
    },
    defaultTone: "Friendly & Inspiring",
    outputLanguage: "English"
  },
  publishing: {
    defaults: {
      platform: "facebook",
      scheduleTime: "09:00"
    }
  },
  islamic: {
    hijriAdjustment: 0
  }
});

const SettingsContext = createContext(null);

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(DEFAULT_USER_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  const loadSettings = useCallback(async () => {
    try {
      const data = await fetchUserSettings();
      if (data) {
        setSettings({
          version: data.version || 1,
          general: { ...DEFAULT_USER_SETTINGS.general, ...data.general },
          ai: {
            ...DEFAULT_USER_SETTINGS.ai,
            ...data.ai,
            provider: { ...DEFAULT_USER_SETTINGS.ai.provider, ...data.ai?.provider }
          },
          publishing: {
            defaults: { ...DEFAULT_USER_SETTINGS.publishing.defaults, ...data.publishing?.defaults }
          },
          islamic: { ...DEFAULT_USER_SETTINGS.islamic, ...data.islamic }
        });
      }
    } catch (err) {
      console.warn("[SettingsContext] Failed to load remote user settings, fallback defaults applied.", err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  const updateSettings = useCallback(async (newSettingsPayload) => {
    try {
      setIsUpdating(true);
      const updatedData = await updateUserSettings(newSettingsPayload);
      if (updatedData) {
        setSettings({
          version: updatedData.version || 1,
          general: { ...DEFAULT_USER_SETTINGS.general, ...updatedData.general },
          ai: {
            ...DEFAULT_USER_SETTINGS.ai,
            ...updatedData.ai,
            provider: { ...DEFAULT_USER_SETTINGS.ai.provider, ...updatedData.ai?.provider }
          },
          publishing: {
            defaults: { ...DEFAULT_USER_SETTINGS.publishing.defaults, ...updatedData.publishing?.defaults }
          },
          islamic: { ...DEFAULT_USER_SETTINGS.islamic, ...updatedData.islamic }
        });
        return { success: true };
      }
    } catch (err) {
      console.error("[SettingsContext] Update settings failed:", err);
      return { success: false, error: err.response?.data?.message || err.message };
    } finally {
      setIsUpdating(false);
    }
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, loading, isUpdating, updateSettings, refetchSettings: loadSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettingsContext = () => useContext(SettingsContext);
