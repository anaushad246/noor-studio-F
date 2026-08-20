import React from "react";

/**
 * Pure presentation component.
 * No business logic.
 * No API calls.
 * No state management.
 * 
 * Future-ready history logger. Displays publishing attempts details and list entries.
 */
export const PublishHistory = ({ attempts = 0, lastAttemptAt = null, history = [] }) => {
  if (attempts === 0 && !lastAttemptAt && (!history || history.length === 0)) {
    return null;
  }

  return (
    <div className="space-y-2 select-none">
      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Detailed Publish Log</span>
      <div className="bg-slate-900/30 border border-slate-850/60 rounded-xl divide-y divide-slate-850 overflow-hidden p-3 space-y-2.5 text-xs text-slate-400">
        {attempts > 0 && (
          <div className="flex justify-between items-center">
            <span>Publish Attempts Counter:</span>
            <span className="font-mono text-slate-200 font-semibold">{attempts}</span>
          </div>
        )}
        {lastAttemptAt && (
          <div className="flex justify-between items-center">
            <span>Last Attempt Timestamp:</span>
            <span className="text-slate-200 font-medium">{new Date(lastAttemptAt).toLocaleString()}</span>
          </div>
        )}
        {history && history.length > 0 && (
          <div className="pt-2 mt-2 border-t border-slate-850/80 space-y-2">
            {history.map((attempt, index) => (
              <div key={index} className="flex justify-between items-center text-[11px]">
                <div>
                  <span className="font-semibold text-slate-350">Attempt #{index + 1}</span>
                  <span className="ml-2 font-mono text-[10px] text-slate-500">{new Date(attempt.attemptedAt || attempt.date).toLocaleString()}</span>
                </div>
                <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold border ${
                  attempt.status === "Published" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-red-500/10 text-red-400 border-red-500/20"
                }`}>
                  {attempt.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
