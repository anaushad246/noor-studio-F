import React, { useState, useEffect, useCallback, useRef } from "react";
import { Bell, Clock, RefreshCw, Sparkles, Send, CheckCircle2, AlertTriangle, FileText, X } from "lucide-react";
import axios from "axios";

const EVENT_CONFIG = {
  CREATED: { icon: FileText, color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20", label: "Created" },
  UPDATED: { icon: FileText, color: "text-slate-400", bg: "bg-slate-500/10", border: "border-slate-500/20", label: "Updated" },
  SCHEDULED: { icon: Clock, color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20", label: "Scheduled" },
  WORKER_STARTED: { icon: Sparkles, color: "text-indigo-400", bg: "bg-indigo-500/10", border: "border-indigo-500/20", label: "Worker Started" },
  BUFFER_DISPATCHED: { icon: Send, color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/20", label: "Buffer Dispatch" },
  PUBLISHED: { icon: CheckCircle2, color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20", label: "Published" },
  FAILED: { icon: AlertTriangle, color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/20", label: "Publish Failed" },
  RETRY_SCHEDULED: { icon: RefreshCw, color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/20", label: "Retry Queued" }
};

function formatRelativeTime(dateStr) {
  if (!dateStr) return "";
  const delta = Math.floor((Date.now() - new Date(dateStr)) / 1000);
  if (delta < 60) return "Just now";
  if (delta < 3600) return `${Math.floor(delta / 60)}m ago`;
  if (delta < 86400) return `${Math.floor(delta / 3600)}h ago`;
  if (delta < 172800) return "Yesterday";
  return `${Math.floor(delta / 86400)}d ago`;
}

export const RecentActivityBell = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(false);
  const dropdownRef = useRef(null);

  const fetchRecentActivity = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get("/api/v1/audit/recent?limit=20", { withCredentials: true });
      if (res.data?.data?.items) {
        setActivities(res.data.data.items);
      }
    } catch (err) {
      console.warn("[RecentActivityBell] Failed to fetch audit activity:", err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRecentActivity();
  }, [fetchRecentActivity]);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleToggle = () => {
    if (!isOpen) {
      fetchRecentActivity();
    }
    setIsOpen(!isOpen);
  };

  return (
    <div className="relative font-sans" ref={dropdownRef}>
      {/* BELL TRIGGER BUTTON */}
      <button
        type="button"
        onClick={handleToggle}
        title="Recent Activity Feed"
        className="relative p-2.5 rounded-xl bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700/50 text-slate-300 hover:text-white transition-all cursor-pointer outline-none active:scale-[0.95]"
      >
        <Bell className="w-4 h-4" />
        {activities.length > 0 && (
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-400 animate-pulse ring-2 ring-slate-900" />
        )}
      </button>

      {/* DROPDOWN MENU DRAWER */}
      {isOpen && (
        <div className="absolute right-0 mt-3 w-80 sm:w-96 rounded-3xl bg-slate-900/95 border border-slate-700/80 shadow-2xl backdrop-blur-2xl z-50 p-4 space-y-3 animate-slide-in">
          
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center">
                <Bell className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <h4 className="text-sm font-black text-white">Recent Activity</h4>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={fetchRecentActivity}
                disabled={loading}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                title="Refresh feed"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Activity Feed List */}
          <div className="max-h-96 overflow-y-auto space-y-2 pr-1 scrollbar-thin">
            {loading && activities.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-500 space-y-2">
                <div className="w-5 h-5 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin mx-auto" />
                <p>Fetching workspace activity...</p>
              </div>
            ) : activities.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-500">
                No recent activity recorded.
              </div>
            ) : (
              activities.map((item) => {
                const cfg = EVENT_CONFIG[item.event] || EVENT_CONFIG.UPDATED;
                const Icon = cfg.icon;
                const postTitle = item.content?.title || "Workspace Post";

                return (
                  <div
                    key={item._id}
                    className="p-3 rounded-2xl bg-slate-950/60 border border-slate-800/60 hover:border-slate-700/60 transition-all flex items-start gap-3"
                  >
                    <div className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${cfg.bg} ${cfg.border} ${cfg.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>

                    <div className="flex-1 min-w-0 space-y-0.5">
                      <div className="flex items-center justify-between gap-1">
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full border ${cfg.bg} ${cfg.color} ${cfg.border}`}>
                          {cfg.label}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">
                          {formatRelativeTime(item.createdAt)}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-white truncate">{postTitle}</p>
                      <p className="text-[11px] text-slate-400 leading-tight line-clamp-2">
                        {item.details || "Activity logged."}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="pt-2 border-t border-slate-800/80 text-center">
            <span className="text-[10px] text-slate-500 font-mono">
              Showing latest {activities.length} activity logs
            </span>
          </div>

        </div>
      )}
    </div>
  );
};
