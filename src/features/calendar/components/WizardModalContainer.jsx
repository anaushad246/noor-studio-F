import React, { useState } from "react";
import { X, Sparkles, AlertTriangle } from "lucide-react";
import { WizardSteps } from "../constants/aiPostCreator";
import { WizardProvider, useWizard } from "../context/WizardContext";
import { useSaveContent } from "../hooks/useSaveContent";
import { buildContentPayload } from "../mappers/contentPayload.builder";
import { buildIntentSummary } from "@/features/calendar/mappers/intentSummary.builder";

import StepCreationMethod from "./publishing/wizard/StepCreationMethod";
import StepContentSettings from "./publishing/wizard/StepContentSettings";
import StepGenerating from "./publishing/wizard/StepGenerating";
import StepReviewCanvas from "./publishing/wizard/StepReviewCanvas";
import StepScheduleCheckout from "./publishing/wizard/StepScheduleCheckout";

function WizardInnerContents({ onSavePublishedSuccess }) {
    const { currentStep, wizardData, isWizardDirty, setGeneratedFields, goNext, goBack, onClose } = useWizard();
    const { loading: isSaving, error: saveError, save } = useSaveContent();
    
    const [showConfirmDiscard, setShowConfirmDiscard] = useState(false);
    const [localToast, setLocalToast] = useState(null); // { message: "", type: "success" | "error" }

    const isProcessingImmutableState = 
        currentStep === WizardSteps.GENERATING || currentStep === WizardSteps.PUBLISHING || isSaving;

    const stepsTimelineList = [
        { id: WizardSteps.CREATE_METHOD, name: "Mode" },
        { id: WizardSteps.CONTENT_SETTINGS, name: "Settings" },
        { id: WizardSteps.GENERATING, name: "AI Studio" },
        { id: WizardSteps.REVIEW, name: "Human Approval" },
        { id: WizardSteps.SCHEDULE, name: "Checkout" }
    ];

    // Intercepts close action to prompt discard confirmation when dirty edits exist
    const handleCloseAttempt = () => {
        const hasUnsavedChanges = 
            (currentStep === WizardSteps.REVIEW || currentStep === WizardSteps.SCHEDULE) && isWizardDirty;
        
        if (hasUnsavedChanges) {
            setShowConfirmDiscard(true);
        } else {
            onClose();
        }
    };

    const handleFinish = async () => {
        try {
            const payload = buildContentPayload(wizardData);
            const result = await save(payload, wizardData.creation.contentId, wizardData.generated.media);
            if (result) {
                // Update context with final Cloudinary mappings and clear local File/preview Blob
                setGeneratedFields(
                    {
                        title: result.title,
                        caption: result.caption,
                        hashtags: result.tags ? result.tags.map(t => `#${t}`).join(" ") : ""
                    },
                    {
                        url: result.imageUrl,
                        publicId: result.publicId,
                        file: null,
                        previewUrl: null
                    }
                );

                // Determine Toast message
                const successMsg = payload.status === "Scheduled" 
                    ? "Scheduled Successfully! 📅" 
                    : "Draft Saved Successfully! 💾";
                
                setLocalToast({ message: successMsg, type: "success" });
                
                // Show success feedback for 1.5 seconds, then conclude modal session
                setTimeout(() => {
                    setLocalToast(null);
                    goNext(); // Transition FSM to complete state
                    setTimeout(() => {
                        onClose();
                        onSavePublishedSuccess(payload);
                    }, 500);
                }, 1500);
            }
        } catch (err) {
            console.error("Content checkout persistence failed:", err);
            setLocalToast({ message: err.message || "Failed to persist content details.", type: "error" });
            setTimeout(() => setLocalToast(null), 3000);
        }
    };

    const intentSummary = buildIntentSummary(wizardData);

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-955/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
            
            {/* Visual Local Toast Notifications Layer */}
            {localToast && (
                <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[60] px-4 py-2.5 rounded-xl shadow-lg border text-xs font-bold flex items-center gap-2 select-none animate-slide-in text-white bg-slate-950 border-slate-800">
                    <div className={`w-2 h-2 rounded-full ${localToast.type === "success" ? "bg-emerald-500 animate-pulse" : "bg-red-500"}`} />
                    {localToast.message}
                </div>
            )}

            {/* Confirmation Discard Alert Dialog */}
            {showConfirmDiscard && (
                <div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl max-w-sm w-full text-center space-y-4 shadow-xl select-none animate-fadeIn">
                        <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto">
                            <AlertTriangle className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                            <h4 className="text-white font-bold text-base">Discard Unsaved Changes?</h4>
                            <p className="text-xs text-slate-400 leading-normal">
                                You have unsaved edits in this post. Discarding will permanently lose all changes.
                            </p>
                        </div>
                        <div className="flex gap-3">
                            <button
                                type="button"
                                onClick={() => setShowConfirmDiscard(false)}
                                className="flex-1 py-2 bg-slate-800 hover:bg-slate-750 text-slate-200 font-bold text-xs rounded-xl transition-colors cursor-pointer"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setShowConfirmDiscard(false);
                                    onClose();
                                }}
                                className="flex-1 py-2 bg-red-600 hover:bg-red-500 text-slate-950 font-bold text-xs rounded-xl transition-colors cursor-pointer"
                            >
                                Discard
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="bg-slate-900 rounded-3xl w-full max-w-4xl shadow-2xl border border-slate-850 overflow-hidden flex flex-col max-h-[90vh]">
                
                {/* Unified Header Progression Row */}
                <div className="px-6 py-4 bg-slate-850 border-b border-slate-800 flex justify-between items-center shrink-0">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-emerald-600 text-slate-950 rounded-xl"><Sparkles className="w-4 h-4" /></div>
                        <h2 className="text-base font-bold text-white tracking-tight">AI Post Creator</h2>
                    </div>

                    <div className="hidden md:flex items-center gap-2">
                        {stepsTimelineList.map((s, idx) => {
                            const isActive = currentStep === s.id;
                            return (
                                <div key={s.id} className="flex items-center gap-2 select-none">
                                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border transition-all ${isActive ? "bg-emerald-600 border-emerald-500 text-slate-950 shadow-sm scale-105 font-bold" : "bg-slate-955 border-slate-855 text-slate-500"}`}>
                                        {idx + 1}. {s.name}
                                    </span>
                                    {idx < stepsTimelineList.length - 1 && <span className="text-slate-800 text-xs">→</span>}
                                </div>
                            );
                        })}
                    </div>

                    <button 
                        onClick={handleCloseAttempt} 
                        disabled={isProcessingImmutableState} 
                        className="p-1.5 rounded-lg text-slate-455 hover:bg-slate-855 hover:text-slate-200 transition-colors disabled:opacity-30 outline-none cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Viewport Render Block Router */}
                <div className="p-6 overflow-y-auto flex-1 bg-slate-900 text-slate-205">
                    {currentStep === WizardSteps.CREATE_METHOD && <StepCreationMethod />}
                    {currentStep === WizardSteps.CONTENT_SETTINGS && <StepContentSettings />}
                    {currentStep === WizardSteps.GENERATING && <StepGenerating />}
                    {currentStep === WizardSteps.REVIEW && <StepReviewCanvas />}
                    {currentStep === WizardSteps.SCHEDULE && <StepScheduleCheckout />}
                </div>

                {/* Action Drawers Footer Controls */}
                {currentStep !== WizardSteps.CREATE_METHOD && currentStep !== WizardSteps.GENERATING && currentStep !== WizardSteps.COMPLETE && (
                    <div className="px-6 py-4 bg-slate-850 border-t border-slate-800 flex flex-col gap-2 shrink-0">
                        {saveError && (
                            <div className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/20 px-3 py-1.5 rounded-lg text-left">
                                {saveError}
                            </div>
                        )}
                        <div className="flex justify-between items-center w-full">
                            <button 
                                type="button" 
                                onClick={goBack} 
                                disabled={isProcessingImmutableState} 
                                className="px-4 py-2 text-sm font-bold text-slate-300 bg-slate-955 border border-slate-800 rounded-xl shadow-sm hover:bg-slate-905 disabled:opacity-40 transition-colors flex items-center gap-1.5 cursor-pointer"
                            >
                                Back
                            </button>
                            <button 
                                type="button" 
                                onClick={currentStep === WizardSteps.SCHEDULE ? handleFinish : goNext} 
                                disabled={isProcessingImmutableState} 
                                className="px-5 py-2 text-sm font-bold text-slate-955 bg-emerald-600 rounded-xl border border-emerald-700 shadow-sm hover:bg-emerald-500 transition-colors cursor-pointer"
                            >
                                {isSaving ? "Saving..." : currentStep === WizardSteps.SCHEDULE ? intentSummary.buttonLabel : "Continue"}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default function WizardModalContainer({ isOpen, onClose, onSavePublishedSuccess, initialDate }) {
    if (!isOpen) return null;
    return (
        <WizardProvider onSuccessCompletion={onSavePublishedSuccess} onClose={onClose} initialDate={initialDate}>
            <WizardInnerContents onSavePublishedSuccess={onSavePublishedSuccess} />
        </WizardProvider>
    );
}
