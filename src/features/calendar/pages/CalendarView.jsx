import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useContent } from "@/hooks";
import { useCalendar } from "../hooks/useCalendar";
import { ContentModal } from "../components/ContentModal";
import { AIBotPanel } from "@/features/ai/components/AIBotPanel";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Plus, Loader2, AlertCircle, Sparkles, CheckCircle2, Clock, FileText, Share2, SearchX } from "lucide-react";
import { PLATFORMS } from "@/constants/content";
import { StatusBadge } from "../components/publishing";
import WizardModalContainer from "../components/WizardModalContainer";
import { CalendarFilterBar } from "../components/CalendarFilterBar";

import { calendarMetricsSelector } from "../selectors/calendarMetrics.selector";
import { MetricCard } from "@/components/ui/MetricCard";
import { PlatformBadge } from "@/components/ui/PlatformBadge";
import { GlassCard } from "@/components/ui/GlassCard";

export const CalendarView = () => {
  const { monthLabel, hijriMonthRange, relevantIslamicEvents, currentYear, currentMonth, nextMonth, prevMonth, resetToToday, jumpToMonth, generateMonthGrid } = useCalendar();
  const { contents: contentItems, loading: isLoading, error, actions } = useContent();

  // URL Query Param Persistence State
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get("q") || "";
  const selectedPlatform = searchParams.get("platform") || "";
  const selectedStatus = searchParams.get("status") || "";
  const selectedContentType = searchParams.get("contentType") || "";

  // Debounced search query state for ultra-smooth typing
  const [debouncedSearch, setDebouncedSearch] = useState(searchQuery);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 250);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const updateParam = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    setSearchParams(params, { replace: true });
  };

  const handleResetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  // Modal & Edit States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAiPostCreatorOpen, setIsAiPostCreatorOpen] = useState(false);
  const [selectedDateKey, setSelectedDateKey] = useState("");
  const [selectedPost, setSelectedPost] = useState(null); // Holds data if Editing, null if Creating
  const [aiTextPayload, setAiTextPayload] = useState("");
  const [aiPanelVisible, setAiPanelVisible] = useState(false);

  // View Mode State (Grid vs Agenda) with breakpoint detection & localStorage persistence
  const [viewMode, setViewMode] = useState(() => {
    const saved = localStorage.getItem("noor_calendar_view_mode");
    if (saved === "grid" || saved === "agenda") return saved;
    return typeof window !== "undefined" && window.innerWidth < 768 ? "agenda" : "grid";
  });

  const toggleViewMode = (mode) => {
    setViewMode(mode);
    localStorage.setItem("noor_calendar_view_mode", mode);
  };

  // 1. FETCH DATA
  useEffect(() => {
    actions.fetch();
  }, [actions]);

  // MEMOIZED MULTI-FIELD FILTERING LOGIC
  const filteredContentItems = useMemo(() => {
    if (!Array.isArray(contentItems)) return [];
    
    return contentItems.filter((item) => {
      // 1. Search Query Filter (Matches title, caption, tags, category, audience, platform, status)
      if (debouncedSearch.trim()) {
        const q = debouncedSearch.toLowerCase().trim();
        const titleMatch = item.title?.toLowerCase().includes(q);
        const captionMatch = item.caption?.toLowerCase().includes(q);
        const tagMatch = Array.isArray(item.tags) && item.tags.some(t => String(t).toLowerCase().includes(q));
        const categoryMatch = item.metadata?.category?.toLowerCase().includes(q);
        const audienceMatch = item.metadata?.audience?.toLowerCase().includes(q);
        const platformMatch = item.platform?.toLowerCase().includes(q);
        const statusMatch = item.status?.toLowerCase().includes(q);

        if (!titleMatch && !captionMatch && !tagMatch && !categoryMatch && !audienceMatch && !platformMatch && !statusMatch) {
          return false;
        }
      }

      // 2. Platform Filter
      if (selectedPlatform && item.platform?.toLowerCase() !== selectedPlatform.toLowerCase()) {
        return false;
      }

      // 3. Status Filter
      if (selectedStatus) {
        const pubStatus = item.publish?.status !== "Idle" && item.publish?.status ? item.publish.status : item.status;
        if (pubStatus?.toLowerCase() !== selectedStatus.toLowerCase()) {
          return false;
        }
      }

      // 4. Content Type Filter
      if (selectedContentType && item.contentType?.toLowerCase() !== selectedContentType.toLowerCase()) {
        return false;
      }

      return true;
    });
  }, [contentItems, debouncedSearch, selectedPlatform, selectedStatus, selectedContentType]);

  const gridCells = generateMonthGrid(filteredContentItems);
  const metrics = calendarMetricsSelector(filteredContentItems);
  const weekdayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const yearOptions = [2024, 2025, 2026, 2027, 2028, 2029, 2030];

  // 2. UI CLICK HANDLER
  const handleCellClick = (dateKey, existingEvent = null) => {
    setSelectedDateKey(dateKey);
    setSelectedPost(existingEvent);
    setAiTextPayload("");
    if (existingEvent) {
      setIsModalOpen(true);
    } else {
      setIsAiPostCreatorOpen(true);
    }
  };

  const [aiPackage, setAiPackage] = useState(null);

  const handleApplyAISuggestion = (aiDataPackage) => {
    setAiPackage(aiDataPackage);
    if (!selectedDateKey) {
      setSelectedDateKey(new Date().toISOString().split("T")[0]);
    }
    setSelectedPost(null);
    setIsModalOpen(true);
  };

  const handleSaveContent = async (formData) => {
    if (selectedPost) {
      await actions.update(selectedPost._id, formData);
    } else {
      await actions.create(formData);
    }
    await actions.fetch();
  };

  const handleDeleteContent = async (id) => {
    await actions.remove(id);
    await actions.fetch();
  };

  const handlePublishContent = async (id) => {
    await actions.publish(id);
  };

  const handleDuplicateContent = async (id) => {
    const newDraft = await actions.duplicate(id);
    if (newDraft) {
      const freshItems = await actions.fetch();
      const freshDraft = freshItems?.find((item) => item._id === newDraft._id) || newDraft;
      setSelectedPost(freshDraft);
    }
  };

  return (
    <div className="p-2 sm:p-3.5 space-y-2.5 max-w-[1700px] mx-auto animate-fadeIn h-full flex flex-col text-slate-800 overflow-hidden">

      {/* ULTRA-COMPACT RESPONSIVE HEADER CONTAINER */}
      <GlassCard hover={false} className="p-2 sm:p-2.5 shrink-0 bg-white border-slate-200/60 shadow-sm space-y-2">
        
        {/* ROW 1: TITLE BANNER & PRIMARY ACTION BUTTONS */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-1.5 bg-emerald-800/10 text-emerald-900 rounded-xl shrink-0">
              <CalendarIcon className="h-4 sm:h-5 w-4 sm:w-5" />
            </div>
            <div className="min-w-0 flex items-center gap-2 flex-wrap">
              <h1 className="text-base sm:text-lg font-bold text-slate-900 font-serif tracking-tight truncate">{monthLabel}</h1>
              <span className="text-[10px] sm:text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-100/80 px-2.5 py-0.5 rounded-full font-serif shrink-0">
                🌙 {hijriMonthRange}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setAiPanelVisible(!aiPanelVisible)}
              className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-xl border transition-all cursor-pointer whitespace-nowrap ${
                aiPanelVisible ? "bg-emerald-50 border-emerald-200 text-emerald-950" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-emerald-700 shrink-0" />
              <span className="hidden sm:inline">AI Assistant</span>
              <span className="sm:hidden">AI</span>
            </button>

            <button
              onClick={() => handleCellClick(new Date().toISOString().split("T")[0])}
              className="flex items-center gap-1 bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs px-3 py-1.5 rounded-xl shadow-sm transition-all cursor-pointer whitespace-nowrap"
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Add Content</span>
              <span className="sm:hidden">Add</span>
            </button>
          </div>
        </div>

        {/* ROW 2: INLINE METRICS, MONTH/YEAR SELECTORS, & VIEW MODE SWITCHER */}
        <div className="flex items-center justify-between gap-2 flex-wrap pt-1.5 border-t border-slate-100">
          
          {/* KPI METRICS INLINE STRIP */}
          <div className="flex items-center gap-1.5 text-xs font-semibold overflow-x-auto scrollbar-none py-0.5">
            <span className="px-2 py-0.5 bg-slate-50 border border-slate-200/80 rounded-lg text-slate-600 whitespace-nowrap">
              Total: <strong className="text-slate-900 font-mono">{metrics.total}</strong>
            </span>
            <span className="px-2 py-0.5 bg-amber-50 border border-amber-100/80 rounded-lg text-amber-800 whitespace-nowrap">
              Scheduled: <strong className="font-mono">{metrics.scheduled}</strong>
            </span>
            <span className="px-2 py-0.5 bg-blue-50 border border-blue-100/80 rounded-lg text-blue-800 whitespace-nowrap">
              Published: <strong className="font-mono">{metrics.published}</strong>
            </span>
          </div>

          {/* CONTROLS (NAV + MONTH/YEAR JUMP + VIEW SWITCHER) */}
          <div className="flex items-center gap-1.5 flex-wrap justify-end">
            <div className="flex items-center gap-1 bg-slate-50 border border-slate-200/80 p-0.5 rounded-xl">
              <select
                value={currentMonth}
                onChange={(e) => jumpToMonth(Number(e.target.value), currentYear)}
                className="bg-white text-xs font-bold text-slate-700 border border-slate-200 rounded-lg px-1.5 py-0.5 focus:outline-none cursor-pointer"
              >
                {monthNames.map((m, idx) => (
                  <option key={m} value={idx}>{m}</option>
                ))}
              </select>
              <select
                value={currentYear}
                onChange={(e) => jumpToMonth(currentMonth, Number(e.target.value))}
                className="bg-white text-xs font-bold text-slate-700 border border-slate-200 rounded-lg px-1.5 py-0.5 focus:outline-none cursor-pointer"
              >
                {yearOptions.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center border border-slate-200/80 rounded-xl bg-slate-50 p-0.5 shadow-inner">
              <button onClick={prevMonth} className="p-1 rounded-lg text-slate-600 hover:bg-white hover:text-slate-900 cursor-pointer transition-colors" title="Previous month"><ChevronLeft className="h-3.5 w-3.5" /></button>
              <button onClick={resetToToday} className="text-xs font-semibold px-2 py-0.5 rounded-lg text-slate-700 hover:bg-white hover:text-slate-900 cursor-pointer transition-colors">Today</button>
              <button onClick={nextMonth} className="p-1 rounded-lg text-slate-600 hover:bg-white hover:text-slate-900 cursor-pointer transition-colors" title="Next month"><ChevronRight className="h-3.5 w-3.5" /></button>
            </div>

            <div className="flex items-center border border-slate-200/80 rounded-xl bg-slate-50 p-0.5">
              <button
                onClick={() => toggleViewMode("grid")}
                className={`px-2 py-0.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  viewMode === "grid" ? "bg-emerald-800 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Grid 📅
              </button>
              <button
                onClick={() => toggleViewMode("agenda")}
                className={`px-2 py-0.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  viewMode === "agenda" ? "bg-emerald-800 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Agenda 📋
              </button>
            </div>
          </div>

        </div>
      </GlassCard>

      {/* CALENDAR SEARCH & FILTER BAR */}
      <CalendarFilterBar
        searchQuery={searchQuery}
        onSearchChange={(val) => updateParam("q", val)}
        selectedPlatform={selectedPlatform}
        onPlatformChange={(val) => updateParam("platform", val)}
        selectedStatus={selectedStatus}
        onStatusChange={(val) => updateParam("status", val)}
        selectedContentType={selectedContentType}
        onContentTypeChange={(val) => updateParam("contentType", val)}
        onResetFilters={handleResetFilters}
        totalMatches={filteredContentItems.length}
        totalItems={Array.isArray(contentItems) ? contentItems.length : 0}
      />

      {/* DYNAMIC CONTEXT-AWARE ISLAMIC EVENTS TIMELINE STRIP */}
      <div className="flex items-center gap-2 overflow-x-auto py-1 px-1 scrollbar-none shrink-0 text-xs select-none">
        <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1 shrink-0 font-serif">
          <span>📅</span> Season Events:
        </span>
        {relevantIslamicEvents.map((evt) => (
          <span
            key={evt.title}
            className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-amber-50/80 border border-amber-100/80 hover:border-amber-200 rounded-full text-amber-900 whitespace-nowrap transition-colors shadow-2xs"
            title={`${evt.title} (${evt.day} ${evt.monthName})`}
          >
            <span className="text-amber-800 font-bold font-serif">{evt.badge}:</span>
            <span>{evt.title}</span>
          </span>
        ))}
      </div>

      {error && (
        <div className="flex items-center gap-3 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm shrink-0">
          <AlertCircle className="h-4 w-4 text-red-500 shrink-0" />
          <span className="text-xs font-medium">{error}</span>
        </div>
      )}

      {/* EMPTY FILTER RESULTS WARNING BANNER */}
      {!isLoading && (searchQuery || selectedPlatform || selectedStatus || selectedContentType) && filteredContentItems.length === 0 && (
        <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex items-center justify-between gap-4 shrink-0 text-amber-900">
          <div className="flex items-center gap-3">
            <SearchX className="w-5 h-5 text-amber-700 shrink-0" />
            <div>
              <h5 className="text-xs font-bold text-slate-900">No matching posts found</h5>
              <p className="text-[11px] text-slate-600">No calendar posts matched your current search and filter criteria.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleResetFilters}
            className="px-3 py-1.5 bg-amber-800 hover:bg-amber-900 text-white text-xs font-bold rounded-xl transition-all shadow-xs shrink-0 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* CORE WORKSPACE MATRIX SECTION */}
      <div className="flex-1 flex flex-col lg:flex-row gap-3 sm:gap-4 items-start overflow-hidden w-full h-full min-h-0">

        <div className="flex-1 bg-white rounded-2xl border border-slate-200/60 shadow-sm flex flex-col overflow-hidden h-full w-full min-h-0">
          
          {/* VIEW MODE: MONTH GRID MATRIX */}
          {viewMode === "grid" ? (
            <div className="flex-1 flex flex-col overflow-x-auto w-full scrollbar-thin h-full min-h-0">
              {/* Enforce 770px min width (7 cols * 110px) to prevent mobile compression */}
              <div className="flex-1 flex flex-col min-w-[770px] h-full min-h-0">
                <div className="grid grid-cols-7 border-b border-slate-100 bg-slate-50/70 text-center py-1.5 shrink-0 select-none">
                  {weekdayLabels.map((day) => (
                    <span key={day} className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{day}</span>
                  ))}
                </div>

                {isLoading ? (
                  <div className="flex-1 flex flex-col items-center justify-center gap-3 text-slate-400">
                    <Loader2 className="h-8 w-8 animate-spin text-emerald-800" />
                    <span className="text-xs font-semibold">Synchronizing campaign matrices...</span>
                  </div>
                ) : (
                  <div className="flex-1 grid grid-cols-7 grid-rows-6 divide-x divide-y divide-slate-200/80 bg-slate-200/40 overflow-hidden h-full">
                    {gridCells.map((cell, idx) => {
                      const isToday = new Date().toISOString().split("T")[0] === cell.dateKey;
                      return (
                        <div
                          key={`${cell.dateKey}-${idx}`}
                          onClick={() => handleCellClick(cell.dateKey)}
                          className={`p-1.5 flex flex-col justify-between relative group cursor-pointer transition-all duration-150 h-full overflow-hidden ${
                            !cell.isCurrentMonth ? "opacity-40 bg-slate-50/70" : "bg-white hover:bg-slate-50/90"
                          } ${isToday ? "bg-emerald-50/40 ring-1 ring-emerald-600/40 z-10" : ""}`}
                        >
                          <div className="flex items-center justify-between w-full select-none pb-1 gap-1">
                            <div className="flex items-center gap-1">
                              <span className={`text-xs font-bold font-mono h-5 w-5 rounded-full flex items-center justify-center ${
                                isToday ? "bg-emerald-800 text-white font-bold shadow-sm" : "text-slate-700"
                              }`}>{cell.dayNumber}</span>
                              
                              {/* QUICK ADD ICON BUTTON ON HOVER */}
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleCellClick(cell.dateKey);
                                }}
                                className="opacity-0 group-hover:opacity-100 p-0.5 rounded-md hover:bg-emerald-100 text-emerald-800 transition-opacity cursor-pointer"
                                title="Add content on this date"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            {cell.hijri?.day && (
                              <span className="text-[9px] font-bold text-amber-800 bg-amber-50 px-1.5 py-0.5 border border-amber-200/70 rounded-md truncate max-w-[65%] font-serif shadow-2xs">
                                {cell.hijri.fullString}
                              </span>
                            )}
                          </div>

                          <div className="flex-1 overflow-y-auto space-y-1 mt-1 scrollbar-none">
                            {cell.events.map((event) => (
                              <div
                                key={event._id}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleCellClick(cell.dateKey, event);
                                }}
                                className="p-1 rounded-lg border border-slate-200/90 bg-white hover:border-emerald-400 hover:shadow-xs shadow-2xs transition-all flex items-center justify-between gap-1.5 text-[11px] font-semibold text-slate-800"
                                title={`${event.title} (${event.status} / Publish: ${event.publish?.status || 'Idle'})`}
                              >
                                <div className="flex items-center gap-1 min-w-0">
                                  <PlatformBadge platform={event.platform} showLabel={false} compact />
                                  <span className="truncate">{event.title}</span>
                                </div>
                                <StatusBadge status={event.publish?.status !== "Idle" && event.publish?.status ? event.publish.status : event.status} compact />
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* VIEW MODE: TOUCH-FRIENDLY MOBILE AGENDA LIST */
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">Chronological Campaign Feed</span>
              {gridCells
                .filter((cell) => cell.isCurrentMonth && (cell.events.length > 0 || new Date().toISOString().split("T")[0] === cell.dateKey))
                .map((cell) => {
                  const isToday = new Date().toISOString().split("T")[0] === cell.dateKey;
                  return (
                    <div
                      key={cell.dateKey}
                      className={`p-4 rounded-xl border transition-all ${
                        isToday ? "bg-emerald-50/30 border-emerald-200" : "bg-white border-slate-200/80"
                      }`}
                    >
                      <div className="flex justify-between items-center pb-2 border-b border-slate-100 mb-3">
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-bold font-mono px-2 py-0.5 rounded-lg ${isToday ? "bg-emerald-800 text-white" : "bg-slate-100 text-slate-800"}`}>
                            {cell.dayNumber}
                          </span>
                          <span className="text-xs font-bold text-slate-700">
                            {cell.date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
                          </span>
                        </div>
                        {cell.hijri?.fullString && (
                          <span className="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-100/60 px-2 py-0.5 rounded-md font-serif">
                            {cell.hijri.fullString}
                          </span>
                        )}
                      </div>

                      {cell.events.length > 0 ? (
                        <div className="space-y-2">
                          {cell.events.map((event) => (
                            <div
                              key={event._id}
                              onClick={() => handleCellClick(cell.dateKey, event)}
                              className="p-3 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 flex justify-between items-center cursor-pointer transition-colors"
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <PlatformBadge platform={event.platform} showLabel={true} compact />
                                <span className="text-xs font-bold text-slate-900 truncate">{event.title}</span>
                              </div>
                              <StatusBadge status={event.publish?.status !== "Idle" && event.publish?.status ? event.publish.status : event.status} compact={false} />
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="flex justify-between items-center text-xs text-slate-500 font-semibold py-1">
                          <span>No posts scheduled for this day</span>
                          <button
                            onClick={() => handleCellClick(cell.dateKey)}
                            className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-lg border border-emerald-200 text-[11px] font-bold cursor-pointer"
                          >
                            + Add Post
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          )}
        </div>

        {/* AI PANEL LAYER INJECTION CHANNEL */}
        {aiPanelVisible && (
          <aside className="w-full sm:w-80 lg:w-80 shrink-0 h-auto lg:h-full animate-slide-in">
            <AIBotPanel onApplySuggestion={handleApplyAISuggestion} />
          </aside>
        )}

      </div>

      {/* THE UPDATED MODAL WITH CRUD PROPS */}
      {isModalOpen && (
        <ContentModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedPost(null);
            setAiPackage(null);
          }}
          onSubmit={handleSaveContent}
          onDelete={handleDeleteContent}
          onPublish={handlePublishContent}
          onDuplicate={handleDuplicateContent}
          initialDate={selectedDateKey}
          selectedItem={selectedPost}
          injectedAiPackage={aiPackage}
        />
      )}

      <WizardModalContainer 
        isOpen={isAiPostCreatorOpen}
        initialDate={selectedDateKey}
        onClose={() => setIsAiPostCreatorOpen(false)}
        onSavePublishedSuccess={(finalWizardPayload) => {
            setIsAiPostCreatorOpen(false);
            actions.fetch();
        }}
      />

    </div>
  );
};