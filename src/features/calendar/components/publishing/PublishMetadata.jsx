import React from "react";
import { getPublishHistoryList } from "../../utils/publish";

/**
 * Pure presentation component.
 * No business logic.
 * No API calls.
 * No state management.
 * 
 * Displays formatted meta attributes dynamically, hiding empty logs.
 */
export const PublishMetadata = ({ publish, createdAt, updatedAt }) => {
  const logs = getPublishHistoryList(publish, createdAt, updatedAt);

  if (logs.length === 0) return null;

  return (
    <div className="bg-slate-900/40 border border-slate-850 p-4 rounded-xl space-y-2.5 text-xs select-none">
      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block border-b border-slate-850 pb-1.5">Publish History Metadata</span>
      <div className="grid grid-cols-2 gap-y-2 text-slate-400">
        {logs.map((log, index) => (
          <React.Fragment key={index}>
            <div>{log.label}:</div>
            <div className={`text-slate-200 truncate font-medium ${
              log.label.includes("ID") || log.label.includes("Count") ? "font-mono text-[10px]" : ""
            }`} title={log.value}>
              {log.value}
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
