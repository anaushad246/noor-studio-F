import React, { useState } from "react";
import {
  Settings as SettingsIcon,
  Globe,
  Sparkles,
  Share2,
  Calendar as CalendarIcon,
  User as UserIcon,
  Check,
  Key,
  LogOut,
  AlertCircle,
  Save,
  Moon,
  Clock,
  Laptop
} from "lucide-react";
import { useSettings } from "../hooks/useSettings";
import { useAuth } from "@/context/AuthContext";
import { changeUserPassword } from "../api/settings.api";
import { useNotification } from "@/features/notification/hooks/useNotification";

export const SettingsPage = () => {
  const { settings, updateSettings, isUpdating } = useSettings();
  const { user, logout } = useAuth();
  const { notifySuccess, notifyError } = useNotification();

  const [activeTab, setActiveTab] = useState("general");

  // Form Local State
  const [formData, setFormData] = useState(() => settings);

  // Sync state when settings arrive
  React.useEffect(() => {
    setFormData(settings);
  }, [settings]);

  // Password State
  const [passwordForm, setPasswordForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordError, setPasswordError] = useState("");

  const handleSaveSettings = async (e) => {
    e?.preventDefault();
    const result = await updateSettings(formData);
    if (result.success) {
      notifySuccess({ title: "Settings Saved", message: "Preferences updated successfully! ✨" });
    } else {
      notifyError({ title: "Save Failed", message: result.error || "Failed to save settings." });
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordError("");

    if (!passwordForm.oldPassword || !passwordForm.newPassword) {
      setPasswordError("Please provide both current and new password.");
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      setPasswordError("New password must be at least 6 characters.");
      return;
    }

    try {
      setPasswordLoading(true);
      await changeUserPassword({
        oldPassword: passwordForm.oldPassword,
        newPassword: passwordForm.newPassword
      });
      setPasswordForm({ oldPassword: "", newPassword: "", confirmPassword: "" });
      triggerToast("Password changed successfully!");
    } catch (err) {
      setPasswordError(err.response?.data?.message || err.message || "Password change failed.");
    } finally {
      setPasswordLoading(false);
    }
  };

  const tabs = [
    { id: "general", label: "General", icon: Globe },
    { id: "ai", label: "AI Preferences", icon: Sparkles },
    { id: "publishing", label: "Publishing", icon: Share2 },
    { id: "islamic", label: "Islamic Calendar", icon: CalendarIcon },
    { id: "account", label: "Account", icon: UserIcon }
  ];

  return (
    <div className="min-h-screen bg-[#070b12] text-slate-200 p-6 sm:p-8 space-y-8 max-w-[1400px] mx-auto animate-fade-in font-sans relative">

      {/* HEADER SECTION */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold rounded-full">
              ⚙️ Workspace Preferences
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-serif">
            Settings & Defaults
          </h1>
          <p className="text-sm text-slate-400">
            Configure application-wide defaults and manage your workspace account.
          </p>
        </div>

        {activeTab !== "account" && (
          <button
            type="button"
            onClick={handleSaveSettings}
            disabled={isUpdating}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-slate-950 text-sm font-bold rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer outline-none active:scale-[0.98] shrink-0"
          >
            <Save className="w-4 h-4 fill-slate-950" />
            {isUpdating ? "Saving..." : "Save Preferences"}
          </button>
        )}
      </div>

      {/* TABS & CONTAINER MATRIX */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* SIDEBAR NAVIGATION TABS */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-3 space-y-1 shadow-sm">
          {tabs.map((t) => {
            const Icon = t.icon;
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-xs font-bold transition-all cursor-pointer text-left ${
                  isActive
                    ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 shadow-sm"
                    : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-emerald-400" : "text-slate-500"}`} />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* TAB CONTENT VIEWPORT */}
        <div className="lg:col-span-3 bg-slate-900/60 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
          
          {/* TAB 1: GENERAL */}
          {activeTab === "general" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-slate-800 pb-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Globe className="w-5 h-5 text-emerald-400" /> General Preferences
                </h3>
                <p className="text-xs text-slate-400 mt-1">Configure interface display language, theme, and primary timezone.</p>
              </div>

              {/* Display Language */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Display Language</label>
                <select
                  value={formData.general?.displayLanguage || "English"}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      general: { ...formData.general, displayLanguage: e.target.value }
                    })
                  }
                  className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-sm font-medium text-white outline-none focus:border-emerald-500"
                >
                  <option value="English">English</option>
                  <option value="Urdu">Urdu (اردو)</option>
                  <option value="Arabic">Arabic (العربية)</option>
                </select>
              </div>

              {/* Theme Placeholder */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Application Theme</label>
                <div className="grid grid-cols-3 gap-3">
                  {["Dark", "Light", "System"].map((th) => (
                    <button
                      key={th}
                      type="button"
                      onClick={() =>
                        setFormData({
                          ...formData,
                          general: { ...formData.general, theme: th }
                        })
                      }
                      className={`p-3 rounded-xl border text-xs font-bold transition-all text-center outline-none cursor-pointer flex items-center justify-center gap-2 ${
                        (formData.general?.theme || "Dark") === th
                          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                          : "bg-slate-950 border-slate-800 text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      {th === "Dark" ? <Moon className="w-3.5 h-3.5" /> : th === "Light" ? <Sparkles className="w-3.5 h-3.5" /> : <Laptop className="w-3.5 h-3.5" />}
                      {th}
                    </button>
                  ))}
                </div>
              </div>

              {/* Timezone */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Primary Timezone</label>
                <input
                  type="text"
                  value={formData.general?.timezone || "UTC"}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      general: { ...formData.general, timezone: e.target.value }
                    })
                  }
                  placeholder="e.g. Asia/Kolkata"
                  className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-sm font-mono text-emerald-400 outline-none focus:border-emerald-500"
                />
                <p className="text-[11px] text-slate-500">Automatically detected IANA timezone used for publishing schedules.</p>
              </div>
            </div>
          )}

          {/* TAB 2: AI PREFERENCES */}
          {activeTab === "ai" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-slate-800 pb-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-emerald-400" /> AI Engine Preferences
                </h3>
                <p className="text-xs text-slate-400 mt-1">Set default AI generation parameters pre-loaded into the AI Post Creator.</p>
              </div>

              {/* AI Model / Provider */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Default AI Provider & Model</label>
                <select
                  value={`${formData.ai?.provider?.id || "gemini"}:${formData.ai?.provider?.model || "gemini-2.5-flash"}`}
                  onChange={(e) => {
                    const [id, model] = e.target.value.split(":");
                    setFormData({
                      ...formData,
                      ai: { ...formData.ai, provider: { id, model } }
                    });
                  }}
                  className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-sm font-medium text-white outline-none focus:border-emerald-500"
                >
                  <option value="gemini:gemini-2.5-flash">Gemini 2.5 Flash (Default)</option>
                  <option value="gemini:gemini-1.5-pro">Gemini 1.5 Pro</option>
                  <option value="openai:gpt-4o">OpenAI GPT-4o (Future Expansion)</option>
                  <option value="claude:claude-3-5-sonnet">Claude 3.5 Sonnet (Future Expansion)</option>
                </select>
              </div>

              {/* Default Tone */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Default Copy Tone</label>
                <select
                  value={formData.ai?.defaultTone || "Friendly & Inspiring"}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      ai: { ...formData.ai, defaultTone: e.target.value }
                    })
                  }
                  className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-sm font-medium text-white outline-none focus:border-emerald-500"
                >
                  <option value="Friendly & Inspiring">Friendly & Inspiring</option>
                  <option value="Educational & Informative">Educational & Informative</option>
                  <option value="Spiritual & Solemn">Spiritual & Solemn</option>
                  <option value="Community Focused">Community Focused</option>
                </select>
              </div>

              {/* AI Output Language */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">AI Output Language</label>
                <select
                  value={formData.ai?.outputLanguage || "English"}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      ai: { ...formData.ai, outputLanguage: e.target.value }
                    })
                  }
                  className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-sm font-medium text-white outline-none focus:border-emerald-500"
                >
                  <option value="English">English</option>
                  <option value="Urdu">Urdu (اردو)</option>
                  <option value="Arabic">Arabic (العربية)</option>
                  <option value="Malay">Malay</option>
                </select>
              </div>
            </div>
          )}

          {/* TAB 3: PUBLISHING */}
          {activeTab === "publishing" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-slate-800 pb-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Share2 className="w-5 h-5 text-emerald-400" /> Publishing Defaults
                </h3>
                <p className="text-xs text-slate-400 mt-1">Configure target social channel and default daily schedule slot.</p>
              </div>

              {/* Default Platform */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Default Target Platform</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { id: "facebook", label: "Facebook" },
                    { id: "instagram", label: "Instagram" },
                    { id: "x", label: "X (Twitter)" },
                    { id: "linkedin", label: "LinkedIn" }
                  ].map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() =>
                        setFormData({
                          ...formData,
                          publishing: {
                            ...formData.publishing,
                            defaults: { ...formData.publishing?.defaults, platform: p.id }
                          }
                        })
                      }
                      className={`p-3 rounded-xl border text-xs font-bold transition-all text-center outline-none cursor-pointer ${
                        (formData.publishing?.defaults?.platform || "facebook") === p.id
                          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                          : "bg-slate-950 border-slate-800 text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Default Schedule Time */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Default Schedule Execution Time</label>
                <input
                  type="time"
                  value={formData.publishing?.defaults?.scheduleTime || "09:00"}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      publishing: {
                        ...formData.publishing,
                        defaults: { ...formData.publishing?.defaults, scheduleTime: e.target.value }
                      }
                    })
                  }
                  className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-sm font-mono text-emerald-400 outline-none focus:border-emerald-500"
                />
                <p className="text-[11px] text-slate-500">Auto-filled into future schedule checkout dates.</p>
              </div>
            </div>
          )}

          {/* TAB 4: ISLAMIC CALENDAR */}
          {activeTab === "islamic" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-slate-800 pb-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5 text-emerald-400" /> Islamic Calendar Configuration
                </h3>
                <p className="text-xs text-slate-400 mt-1">Adjust global Hijri date offset according to your local moon-sighting authority.</p>
              </div>

              {/* Hijri Adjustment */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Hijri Date Adjustment (Days Offset)</label>
                <div className="grid grid-cols-5 gap-3">
                  {[-2, -1, 0, 1, 2].map((adj) => (
                    <button
                      key={adj}
                      type="button"
                      onClick={() =>
                        setFormData({
                          ...formData,
                          islamic: { ...formData.islamic, hijriAdjustment: adj }
                        })
                      }
                      className={`p-3.5 rounded-xl border text-sm font-mono font-extrabold transition-all text-center outline-none cursor-pointer ${
                        (formData.islamic?.hijriAdjustment ?? 0) === adj
                          ? "bg-emerald-600 text-slate-950 border-emerald-500 shadow-md shadow-emerald-500/20"
                          : "bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-900"
                      }`}
                    >
                      {adj > 0 ? `+${adj}` : adj}
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-slate-500">Applied globally to the Calendar board, Dashboard greeting, and Hijri calculations.</p>
              </div>
            </div>
          )}

          {/* TAB 5: ACCOUNT */}
          {activeTab === "account" && (
            <div className="space-y-8 animate-fadeIn">
              <div className="border-b border-slate-800 pb-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <UserIcon className="w-5 h-5 text-emerald-400" /> Account & Security
                </h3>
                <p className="text-xs text-slate-400 mt-1">Manage profile info, authentication credentials, and session state.</p>
              </div>

              {/* Profile Card */}
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-lg">
                  {user?.fullname ? user.fullname.charAt(0).toUpperCase() : "U"}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{user?.fullname || "Workspace Tenant"}</h4>
                  <p className="text-xs text-slate-400">{user?.email || "tenant@noorcalendar.app"}</p>
                </div>
              </div>

              {/* Password Change Form */}
              <form onSubmit={handlePasswordSubmit} className="space-y-4 pt-2">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Key className="w-3.5 h-3.5 text-amber-400" /> Security: Change Password
                </h4>

                {passwordError && (
                  <div className="p-3 bg-red-950/20 border border-red-500/30 text-red-400 text-xs rounded-xl flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{passwordError}</span>
                  </div>
                )}

                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Current Password</label>
                    <input
                      type="password"
                      value={passwordForm.oldPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, oldPassword: e.target.value })}
                      placeholder="••••••••"
                      className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-slate-400 block mb-1">New Password</label>
                    <input
                      type="password"
                      value={passwordForm.newPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                      placeholder="••••••••"
                      className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Confirm New Password</label>
                    <input
                      type="password"
                      value={passwordForm.confirmPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                      placeholder="••••••••"
                      className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={passwordLoading}
                  className="px-5 py-2.5 bg-slate-800 hover:bg-slate-750 text-white font-bold text-xs rounded-xl border border-slate-700 transition-all cursor-pointer outline-none"
                >
                  {passwordLoading ? "Updating..." : "Update Password"}
                </button>
              </form>

              <hr className="border-slate-800" />

              {/* Sign Out Action */}
              <div className="flex justify-between items-center pt-1">
                <div>
                  <h4 className="text-xs font-bold text-white">Sign Out Session</h4>
                  <p className="text-[11px] text-slate-500">Safely invalidate current workspace JWT session cookies.</p>
                </div>
                <button
                  type="button"
                  onClick={logout}
                  className="px-4 py-2 bg-red-950/30 border border-red-500/30 text-red-400 hover:bg-red-950/50 text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" /> Sign Out
                </button>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
