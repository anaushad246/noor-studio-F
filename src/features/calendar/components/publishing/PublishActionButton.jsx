import React from "react";

/**
 * Pure presentation component.
 * No business logic.
 * No API calls.
 * No state management.
 * 
 * Renders the contextual call-to-action button for scheduling or publishing.
 */
export const PublishActionButton = ({ label, disabled, variant, onClick }) => {
  const getVariantClasses = () => {
    switch (variant) {
      case "primary":
        return "bg-blue-500 hover:bg-blue-600 text-white cursor-pointer shadow-sm";
      case "danger":
        return "bg-red-500 hover:bg-red-650 text-white cursor-pointer shadow-sm";
      case "success":
        return "bg-slate-900 text-emerald-400 border border-emerald-500/20 cursor-not-allowed";
      case "disabled":
      default:
        return "bg-slate-800 text-slate-500 border border-slate-700/60 cursor-not-allowed";
    }
  };

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`px-5 py-2 text-xs font-bold rounded-xl border border-transparent transition-all duration-200 ${getVariantClasses()}`}
    >
      {label}
    </button>
  );
};
