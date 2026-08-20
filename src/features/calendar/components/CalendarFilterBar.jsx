import React from "react";
import { Search, X, Filter, RotateCcw, Tag } from "lucide-react";
import { PLATFORM_OPTIONS, PLATFORM_LABELS, CONTENT_TYPE_OPTIONS, CONTENT_STATUS } from "@/constants/content";

export const CalendarFilterBar = ({
  searchQuery,
  onSearchChange,
  selectedPlatform,
  onPlatformChange,
  selectedStatus,
  onStatusChange,
  selectedContentType,
  onContentTypeChange,
  onResetFilters,
  totalMatches,
  totalItems
}) => {
  const hasActiveFilters = Boolean(
    searchQuery.trim() || selectedPlatform || selectedStatus || selectedContentType
  );

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-2.5 sm:p-3 shadow-xs space-y-2.5 font-sans select-none shrink-0">
      {/* ROW 1: SEARCH & DROPDOWN FILTERS */}
      <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
        
        {/* SEARCH INPUT */}
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search posts by title, caption, tags, topic..."
            className="w-full bg-slate-50 border border-slate-200/80 rounded-xl py-1.5 pl-9 pr-8 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-600 focus:bg-white transition-all font-sans"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-600 rounded-md transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* PLATFORM FILTER */}
        <div className="min-w-[130px]">
          <select
            value={selectedPlatform}
            onChange={(e) => onPlatformChange(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200/80 rounded-xl py-1.5 px-2.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-emerald-600 focus:bg-white cursor-pointer transition-colors"
          >
            <option value="">All Platforms</option>
            {PLATFORM_OPTIONS.map((plat) => (
              <option key={plat} value={plat}>
                {PLATFORM_LABELS[plat] || plat}
              </option>
            ))}
          </select>
        </div>

        {/* STATUS FILTER */}
        <div className="min-w-[130px]">
          <select
            value={selectedStatus}
            onChange={(e) => onStatusChange(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200/80 rounded-xl py-1.5 px-2.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-emerald-600 focus:bg-white cursor-pointer transition-colors"
          >
            <option value="">All Statuses</option>
            {Object.values(CONTENT_STATUS).map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        {/* CONTENT TYPE FILTER */}
        <div className="min-w-[130px]">
          <select
            value={selectedContentType}
            onChange={(e) => onContentTypeChange(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200/80 rounded-xl py-1.5 px-2.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-emerald-600 focus:bg-white cursor-pointer transition-colors"
          >
            <option value="">All Content Types</option>
            {CONTENT_TYPE_OPTIONS.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* RESET FILTERS ACTION */}
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="px-2.5 py-1.5 text-xs font-bold text-slate-600 hover:text-red-600 bg-slate-100 hover:bg-red-50 border border-slate-200/80 rounded-xl transition-all cursor-pointer flex items-center gap-1 shrink-0"
            title="Clear all active filters"
          >
            <RotateCcw className="w-3 h-3" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        )}
      </div>

      {/* ROW 2: ACTIVE FILTER CHIPS & MATCH COUNTER */}
      {hasActiveFilters && (
        <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-100 flex-wrap">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1 mr-1">
              <Filter className="w-3 h-3 text-emerald-600" /> Active:
            </span>

            {searchQuery && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200/80 shadow-2xs">
                <span>"{searchQuery}"</span>
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  className="hover:text-emerald-950 p-0.5 rounded-full"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {selectedPlatform && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-900 border border-blue-200/80 shadow-2xs">
                <span>Platform: {PLATFORM_LABELS[selectedPlatform] || selectedPlatform}</span>
                <button
                  type="button"
                  onClick={() => onPlatformChange("")}
                  className="hover:text-blue-950 p-0.5 rounded-full"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {selectedStatus && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-900 border border-purple-200/80 shadow-2xs">
                <span>Status: {selectedStatus}</span>
                <button
                  type="button"
                  onClick={() => onStatusChange("")}
                  className="hover:text-purple-950 p-0.5 rounded-full"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {selectedContentType && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200/80 shadow-2xs">
                <span>Type: {selectedContentType}</span>
                <button
                  type="button"
                  onClick={() => onContentTypeChange("")}
                  className="hover:text-amber-950 p-0.5 rounded-full"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
          </div>

          <div className="text-[11px] font-bold text-slate-500 font-mono">
            Showing <span className="text-emerald-700 font-extrabold">{totalMatches}</span> of {totalItems} posts
          </div>
        </div>
      )}
    </div>
  );
};
