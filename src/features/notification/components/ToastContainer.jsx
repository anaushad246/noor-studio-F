import React from "react";
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from "lucide-react";
import { useNotification } from "../hooks/useNotification";

const TOAST_STYLES = {
  success: {
    bg: "bg-slate-900/90",
    border: "border-emerald-500/40",
    iconBg: "bg-emerald-500/15 border-emerald-500/30",
    iconColor: "text-emerald-400",
    icon: CheckCircle2,
    accent: "from-emerald-500/20 to-teal-500/5"
  },
  error: {
    bg: "bg-slate-900/90",
    border: "border-red-500/40",
    iconBg: "bg-red-500/15 border-red-500/30",
    iconColor: "text-red-400",
    icon: AlertCircle,
    accent: "from-red-500/20 to-rose-500/5"
  },
  warning: {
    bg: "bg-slate-900/90",
    border: "border-amber-500/40",
    iconBg: "bg-amber-500/15 border-amber-500/30",
    iconColor: "text-amber-400",
    icon: AlertTriangle,
    accent: "from-amber-500/20 to-orange-500/5"
  },
  info: {
    bg: "bg-slate-900/90",
    border: "border-blue-500/40",
    iconBg: "bg-blue-500/15 border-blue-500/30",
    iconColor: "text-blue-400",
    icon: Info,
    accent: "from-blue-500/20 to-indigo-500/5"
  }
};

export const ToastContainer = () => {
  const { toasts, removeToast } = useNotification();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none font-sans">
      {toasts.map((toast) => {
        const style = TOAST_STYLES[toast.type] || TOAST_STYLES.info;
        const Icon = style.icon;

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto relative overflow-hidden rounded-2xl border ${style.border} ${style.bg} p-4 shadow-2xl backdrop-blur-xl animate-slide-in flex items-start gap-3 text-slate-200 transition-all duration-300`}
          >
            {/* Top gradient highlight */}
            <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${style.accent}`} />

            <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${style.iconBg}`}>
              <Icon className={`w-4 h-4 ${style.iconColor}`} />
            </div>

            <div className="flex-1 min-w-0 space-y-0.5 pt-0.5">
              {toast.title && (
                <h5 className="text-xs font-extrabold text-white leading-tight truncate">
                  {toast.title}
                </h5>
              )}
              {toast.message && (
                <p className="text-xs text-slate-300 leading-snug break-words">
                  {toast.message}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              className="p-1 text-slate-500 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
