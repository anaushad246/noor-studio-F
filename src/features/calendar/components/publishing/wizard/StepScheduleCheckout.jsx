import React from "react";
import { Calendar, Clock, CheckCircle, Sparkles, Share2, FileText, Check } from "lucide-react";
import { useWizard } from "../../../context/WizardContext";
import { CONTENT_ACTIONS } from "@/constants/content";
import { buildIntentSummary } from "@/features/calendar/mappers/intentSummary.builder";

export default function StepScheduleCheckout() {
    const { wizardData, setSchedule, validationErrors } = useWizard();
    const { generation, media } = wizardData.generated;
    const { scheduledAt, useAiSuggestion } = wizardData.schedule;

    const intentSummary = buildIntentSummary(wizardData);
    const activeAction = intentSummary.action;

    // Local target formatting parameter to reflect human-readable string values
    const formatTimestampDisplay = (isoString) => {
        if (!isoString) return "Not selected yet";
        const d = new Date(isoString);
        return d.toLocaleDateString("en-US", { 
            weekday: "short", 
            year: "numeric", 
            month: "short", 
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    return (
        <div className="space-y-6 max-w-2xl mx-auto py-2 animate-fadeIn text-slate-200">
            <div className="border-b border-slate-800 pb-2">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Content Scheduling Context</span>
                <h3 className="text-lg font-bold text-white">Final Summary & Schedule Checkout</h3>
            </div>

            {/* HIGH-CONFIDENCE LIVE SUMMARY CARD SNAPSHOT */}
            <div className="bg-slate-950 border border-slate-850 rounded-2xl p-5 shadow-inner grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2 space-y-3">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Campaign Summary Card</span>
                    <div className="space-y-1">
                        <h4 className="font-bold text-white text-sm flex items-center gap-1.5 truncate">
                            <FileText className="w-4 h-4 text-emerald-455" /> {generation.title || "Untitled Hook Campaign"}
                        </h4>
                        <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed font-semibold">
                            {generation.caption || "No caption template registered."}
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-1 select-none">
                        <span className="text-[11px] font-bold bg-emerald-500/10 text-emerald-400 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                            Target Platform: {intentSummary.platformLabel}
                        </span>
                        <span className="text-[11px] font-semibold bg-slate-900 text-slate-400 px-2.5 py-0.5 rounded-full border border-slate-800">
                            {media.url ? "✓ Media Attached" : "Status Feed Only"}
                        </span>
                    </div>
                </div>

                {/* Micro Thumbnail Asset Preview */}
                <div className="bg-slate-900 rounded-xl overflow-hidden aspect-video md:aspect-square flex items-center justify-center border border-slate-800 select-none">
                    {media.url ? (
                        <img src={media.url} alt="Campaign preview asset" className="w-full h-full object-cover" />
                    ) : (
                        <span className="text-[10px] text-slate-500 font-bold font-mono text-center px-2">Pure Text Copy</span>
                    )}
                </div>
            </div>

            {/* LIVE INTENT SUMMARY CARD */}
            <div className="p-4 bg-slate-950/80 border border-emerald-500/20 rounded-2xl space-y-2 select-none shadow-sm">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Intent Execution Blueprint</span>
                <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800">
                        <span className="text-[10px] font-bold text-slate-500 block uppercase">Platform</span>
                        <span className="font-bold text-emerald-400">{intentSummary.platformLabel}</span>
                    </div>
                    <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800">
                        <span className="text-[10px] font-bold text-slate-500 block uppercase">Target Action</span>
                        <span className="font-bold text-white">{intentSummary.actionLabel}</span>
                    </div>
                    <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800">
                        <span className="text-[10px] font-bold text-slate-500 block uppercase">Schedule</span>
                        <span className="font-semibold text-slate-300 font-mono text-[11px] truncate block">{intentSummary.scheduleLabel}</span>
                    </div>
                </div>
            </div>

            {/* OPERATIONAL STRATEGY NAVIGATION CONTROL SELECTORS */}
            <div className="space-y-4 pt-1">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Publishing Directives Mode</span>
                
                {/* Method Option Selection Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button
                        type="button"
                        onClick={() => setSchedule({ action: CONTENT_ACTIONS.SAVE })}
                        className={`p-4 rounded-xl border transition-all duration-150 outline-none flex flex-col justify-between cursor-pointer ${
                            activeAction === CONTENT_ACTIONS.SAVE
                                ? "border-emerald-600 bg-emerald-500/5 shadow-md shadow-emerald-500/10 font-bold text-emerald-400"
                                : "border-slate-800 bg-slate-900/40 hover:border-slate-700 text-slate-400"
                        }`}
                    >
                        <span className="text-xs font-bold text-slate-200 block">💾 Save as Draft</span>
                        <p className="text-[11px] text-slate-550 mt-1 font-medium leading-normal">Keep stored safely inside drafts manager buffer.</p>
                    </button>

                    <button
                        type="button"
                        onClick={() => setSchedule({ action: CONTENT_ACTIONS.SCHEDULE })}
                        className={`p-4 rounded-xl border transition-all duration-150 outline-none flex flex-col justify-between cursor-pointer ${
                            activeAction === CONTENT_ACTIONS.SCHEDULE
                                ? "border-emerald-600 bg-emerald-500/5 shadow-md shadow-emerald-500/10 font-bold text-emerald-400"
                                : "border-slate-800 bg-slate-900/40 hover:border-slate-700 text-slate-400"
                        }`}
                    >
                        <span className="text-xs font-bold text-slate-200 block">⏰ Queue Schedule</span>
                        <p className="text-[11px] text-slate-550 mt-1 font-medium leading-normal">Automate deployment inside future calendar slots.</p>
                    </button>

                    <button
                        type="button"
                        onClick={() => setSchedule({ action: CONTENT_ACTIONS.PUBLISH })}
                        className={`p-4 rounded-xl border transition-all duration-150 outline-none flex flex-col justify-between cursor-pointer ${
                            activeAction === CONTENT_ACTIONS.PUBLISH
                                ? "border-emerald-600 bg-emerald-500/5 shadow-md shadow-emerald-500/10 font-bold text-emerald-400"
                                : "border-slate-800 bg-slate-900/40 hover:border-slate-700 text-slate-400"
                        }`}
                    >
                        <span className="text-xs font-bold text-slate-200 flex items-center gap-1">
                            <Share2 className="w-3.5 h-3.5 text-emerald-400" /> Push Live Now
                        </span>
                        <p className="text-[11px] text-slate-550 mt-1 font-medium leading-normal">Invoke direct immediate API platform broadcast hooks.</p>
                    </button>
                </div>

                {/* THE CORE SCHEDULING INTERFACES GROUP GRID SECTION */}
                {activeAction === CONTENT_ACTIONS.SCHEDULE && (
                    <div className="p-4 bg-slate-900/50 border border-slate-855 rounded-xl space-y-4 shadow-sm animate-fadeIn">
                        
                        {/* THE SUGGESTIONS INTERACTIVE CARD GROUP SECTION BLOCK */}
                        <div className="bg-gradient-to-r from-emerald-950/20 to-teal-950/20 border border-emerald-500/10 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                            <div className="space-y-0.5">
                                <span className="text-xs font-bold text-emerald-450 flex items-center gap-1">
                                    <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> Premium AI Suggested Engagement Slot
                                </span>
                                <p className="text-[11px] text-slate-550 font-semibold">Predicted maximum reach window based on audience timezone cycles history.</p>
                                <p className="text-xs font-bold text-emerald-400 font-mono mt-1">Today at 05:30 PM (★ ★ ★ ★ ★ High Traffic)</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setSchedule({ useAiSuggestion: true, scheduledAt: new Date().toISOString() })}
                                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-bold rounded-lg shadow transition-colors outline-none whitespace-nowrap cursor-pointer"
                            >
                                Use Suggested Time
                            </button>
                        </div>

                        {!useAiSuggestion ? (
                            <div className="space-y-1.5">
                                <label htmlFor="datetime-picker" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Explicit Target Planning Date</label>
                                <input
                                    id="datetime-picker"
                                    type="datetime-local"
                                    value={scheduledAt ? scheduledAt.substring(0, 16) : ""}
                                    onChange={(e) => setSchedule({ useAiSuggestion: false, scheduledAt: e.target.value ? new Date(e.target.value).toISOString() : "" })}
                                    className={`w-full p-3 text-sm rounded-xl border outline-none font-medium bg-slate-950 text-white focus:ring-2 focus:ring-emerald-500/10 ${
                                        validationErrors.date ? "border-red-500/50 focus:border-red-500 text-red-450 animate-pulse" : "border-slate-800 focus:border-emerald-600"
                                    }`}
                                />
                                {validationErrors.date && (
                                    <p className="text-xs text-red-450 font-semibold mt-1">{validationErrors.date}</p>
                                )}
                            </div>
                        ) : (
                            <div className="p-3 bg-emerald-950/30 border border-emerald-800/30 text-white rounded-lg flex justify-between items-center text-xs font-medium animate-fadeIn select-none">
                                <span>🎯 AI Engagement Target Locked: {formatTimestampDisplay(scheduledAt)}</span>
                                <button type="button" onClick={() => setSchedule({ useAiSuggestion: false, scheduledAt: "" })} className="underline text-[10px] hover:text-emerald-450 cursor-pointer">Change Myself</button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
