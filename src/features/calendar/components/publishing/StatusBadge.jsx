import React from "react";
import { STATUS_META } from "../../constants/publishing";

/**
 * Pure presentation component.
 * No business logic.
 * No API calls.
 * No state management.
 * 
 * Renders consistent badge designs for Content or Publish state keys.
 * Supports compact mode for space-constrained layouts (like calendar cells).
 */
export const StatusBadge = ({ status, compact = false }) => {
  const meta = STATUS_META[status];
  if (!meta) return null;

  const Icon = meta.icon;

  if (compact) {
    return (
      <span 
        className={`inline-flex items-center justify-center p-0.5 rounded-full border ${meta.colorClass}`}
        title={meta.label}
      >
        <Icon className="h-3 w-3 shrink-0" />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold border ${meta.colorClass}`}>
      <Icon className="h-3 w-3 shrink-0" />
      {meta.label}
    </span>
  );
};
