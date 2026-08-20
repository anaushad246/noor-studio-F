import React, { useState, useEffect, useCallback } from "react";
import { Clock, CheckCircle2, AlertTriangle, RefreshCw, Sparkles, Send, ShieldAlert, FileText } from "lucide-react";
import { fetchContentHistory } from "@/api/content.api";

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

function formatTimestamp(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
}

export const PublishHistoryTimeline = ({ contentId }) => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadHistory = useCallback(async () => {
    if (!contentId) return;
    try {
      setLoading(true);
      setError("");
      const res = await fetchContentHistory(contentId);
      if (res?.data?.logs) {
        setLogs(res.data.logs);
      }
    } catch (err) {
      console.error("[PublishHistoryTimeline] Error loading audit history:", err);
      setError("Unable to load execution history.");
    } finally {
      setLoading(false);
    }
  }, [contentId]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  if (loading) {
    return (
      <div className="py-8 text-center space-y-3">
        <div className="w-6 h-6 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-slate-400">Loading audit execution timeline...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-950/20 border border-red-500/30 rounded-2xl text-red-400 text-xs flex items-center gap-2">
        <ShieldAlert className="w-4 h-4 shrink-0" />
        <span>{error}</span>
      </div>
    );
  }

  if (logs.length === 0) {
    return (
      <div className="py-8 text-center text-slate-500 text-xs space-y-1">
        <p className="font-semibold">No audit logs recorded yet.</p>
        <p className="text-[11px] text-slate-600">History events will appear here as post actions execute.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 font-sans">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-3.5 h-3.5 text-emerald-400" />
          Execution Audit Log ({logs.length})
        </h4>
        <button
          type="button"
          onClick={loadHistory}
          className="text-[11px] font-bold text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
        >
          <RefreshCw className="w-3 h-3" /> Refresh
        </button>
      </div>

      <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
        {logs.map((log) => {
          const cfg = EVENT_CONFIG[log.event] || EVENT_CONFIG.UPDATED;
          const Icon = cfg.icon;
          return (
            <div key={log._id} className="relative group">
              {/* Timeline Dot Node */}
              <div className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full ${cfg.bg} ${cfg.border} border flex items-center justify-center`}>
                <Icon className={`w-3 h-3 ${cfg.color}`} />
              </div>

              {/* Event Card Content */}
              <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-1.5 hover:border-slate-700 transition-colors">
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${cfg.bg} ${cfg.color} ${cfg.border}`}>
                    {cfg.label}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">
                    {formatTimestamp(log.createdAt)}
                  </span>
                </div>

                <p className="text-xs text-slate-300 font-medium leading-relaxed">
                  {log.details || "Action recorded."}
                </p>

                {/* Error Details if any */}
                {log.errorMessage && (
                  <div className="p-2.5 bg-red-950/30 border border-red-500/25 rounded-xl text-[11px] font-mono text-red-300 space-y-1">
                    <div className="font-bold flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3 text-red-400" />
                      [{log.errorCode || "ERROR"}]
                    </div>
                    <div>{log.errorMessage}</div>
                  </div>
                )}

                {/* Trace ID Badge */}
                {log.traceId && (
                  <div className="pt-1 flex items-center gap-2">
                    <span className="text-[10px] font-mono text-slate-500 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded-md">
                      Trace: {log.traceId}
                    </span>
                    {log.actor?.type && (
                      <span className="text-[10px] text-slate-600 font-medium">
                        • {log.actor.type}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
