import React from "react";
import { FileText, Sparkles, CalendarClock, LoaderCircle, CheckCircle2, CircleAlert } from "lucide-react";
import { CONTENT_STATUS, PUBLISH_STATUS } from "@/constants/content";

/**
 * Pure presentation component.
 * No business logic.
 * No API calls.
 * No state management.
 * 
 * Renders the publishing lifecycle progress timeline nodes (Draft -> Generated -> Scheduled -> Published/Failed).
 */
export const PublishTimeline = ({ contentStatus, publishStatus, error }) => {
  return (
    <div className="space-y-2 select-none">
      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Publishing Timeline</span>
      <div className="flex items-center justify-between text-[11px] text-slate-400 bg-slate-900 border border-slate-850/60 p-3 rounded-xl">
        {/* Step 1: Draft */}
        <div className="flex flex-col items-center gap-1.5 flex-1">
          <div className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold border ${
            contentStatus === CONTENT_STATUS.DRAFT ? "bg-emerald-500 text-slate-950 border-emerald-400" : "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
          }`}>
            <FileText className="h-3 w-3" />
          </div>
          <span>Draft</span>
        </div>
        <div className="h-[2px] bg-slate-800 flex-1 -mt-4" />
        
        {/* Step 2: Generated */}
        <div className="flex flex-col items-center gap-1.5 flex-1">
          <div className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold border ${
            contentStatus === CONTENT_STATUS.GENERATED ? "bg-emerald-500 text-slate-950 border-emerald-400" :
            [CONTENT_STATUS.SCHEDULED].includes(contentStatus) ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" : "bg-slate-800 text-slate-500 border-slate-700/60"
          }`}>
            <Sparkles className="h-3 w-3" />
          </div>
          <span>Generated</span>
        </div>
        <div className="h-[2px] bg-slate-800 flex-1 -mt-4" />
        
        {/* Step 3: Scheduled */}
        <div className="flex flex-col items-center gap-1.5 flex-1">
          <div className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold border ${
            contentStatus === CONTENT_STATUS.SCHEDULED ? "bg-emerald-500 text-slate-950 border-emerald-400" : "bg-slate-800 text-slate-500 border-slate-700/60"
          }`}>
            <CalendarClock className="h-3 w-3" />
          </div>
          <span>Scheduled</span>
        </div>
        <div className="h-[2px] bg-slate-800 flex-1 -mt-4" />
        
        {/* Step 4: Published/Failed */}
        <div className="flex flex-col items-center gap-1.5 flex-1">
          <div className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold border ${
            publishStatus === PUBLISH_STATUS.PUBLISHED ? "bg-emerald-500 text-slate-950 border-emerald-400" :
            publishStatus === PUBLISH_STATUS.FAILED ? "bg-red-500 text-white border-red-400" :
            publishStatus === PUBLISH_STATUS.PUBLISHING ? "bg-blue-500 text-white border-blue-400 animate-pulse" : "bg-slate-800 text-slate-500 border-slate-700/60"
          }`}>
            {publishStatus === PUBLISH_STATUS.FAILED ? (
              <CircleAlert className="h-3 w-3" />
            ) : publishStatus === PUBLISH_STATUS.PUBLISHING ? (
              <LoaderCircle className="h-3 w-3 animate-spin" />
            ) : (
              <CheckCircle2 className="h-3 w-3" />
            )}
          </div>
          <span className="truncate max-w-[80px]">
            {publishStatus === PUBLISH_STATUS.FAILED ? "Failed" : 
             publishStatus === PUBLISH_STATUS.PUBLISHING ? "Publishing" : "Published"}
          </span>
        </div>
      </div>
      
      {publishStatus === PUBLISH_STATUS.FAILED && error && (
        <div className="p-3 bg-red-950/20 border border-red-900/40 rounded-xl text-xs text-red-400 font-medium flex gap-2 items-start">
          <CircleAlert className="h-4 w-4 shrink-0 mt-0.5" />
          <div>
            <strong>Publishing Rejection Log:</strong> {error}
          </div>
        </div>
      )}
    </div>
  );
};
