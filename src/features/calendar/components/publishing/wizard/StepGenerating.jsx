import React, { useEffect, useState, useCallback } from "react";
import { IslamicArch } from "@/components/vectors/IslamicArch";
import { useWizard } from "../../../context/WizardContext";
import { useGenerateContent } from "../../../hooks/useGenerateContent";
import { AlertCircle, RefreshCw } from "lucide-react";
import { mapAiGenerationResponse } from "../../../mappers/aiGeneration.mapper";

export default function StepGenerating() {
    const { 
        wizardData, 
        setGeneratedFields, 
        setContentId, 
        goNext, 
        generationStartedRef 
    } = useWizard();
    
    const { loading, error, generate } = useGenerateContent();
    const [localError, setLocalError] = useState(null);
    const [activeTick, setActiveTick] = useState(0);

    const lifecycleLogs = [
        "Constructing pure contextual prompt vectors standard matrix...",
        "Orchestrating text message generation pipeline copying parameters...",
        "Evaluating aesthetic framework parameters inside factory canvas node...",
        "Packaging social media campaign variables configuration block structures..."
    ];

    const triggerGeneration = useCallback(async () => {
        // Enforce StrictMode idempotency check using context ref
        if (generationStartedRef.current || wizardData.creation.contentId) {
            console.log("[AI Wizard] Generation already initiated or complete, skipping duplicate run.");
            return;
        }

        generationStartedRef.current = true;
        setLocalError(null);

        try {
            const payload = {
                platform: wizardData.content.platform,
                type: wizardData.content.preset,
                language: wizardData.content.language,
                metadata: {
                    ...wizardData.content.advanced,
                    prompt: wizardData.content.topic
                }
            };

            console.log("[AI Wizard] Triggering API generation with payload:", payload);
            const rawData = await generate(payload);
            console.log("[AI Wizard] Raw API response received:", rawData);

            if (rawData) {
                const mapped = mapAiGenerationResponse(rawData);
                console.log("[AI Wizard] Mapped response:", mapped);

                if (!mapped) {
                    throw new Error("Failed to map the AI generation response data structure.");
                }

                // Mutate the local wizard states via domain actions
                setContentId(mapped.contentId);
                setGeneratedFields(
                    {
                        title: mapped.title,
                        caption: mapped.caption,
                        hashtags: mapped.hashtags
                    },
                    {
                        url: mapped.imageUrl,
                        altText: mapped.altText
                    }
                );
                
                console.log("[AI Wizard] Context updated successfully. Navigating via goNext().");
                goNext();
            }
        } catch (err) {
            console.error("[AI Wizard] AI Generation exception caught:", err);
            setLocalError(err.message || "An unexpected error occurred during generation.");
            // Reset idempotency ref to allow manual retries
            generationStartedRef.current = false;
        }
    }, [wizardData, generate, setContentId, setGeneratedFields, goNext, generationStartedRef]);

    // Mount hook triggers the request
    useEffect(() => {
        triggerGeneration();
    }, [triggerGeneration]);

    // Ticking animation loop matching loading progress
    useEffect(() => {
        if (loading) {
            const sequenceInterval = setInterval(() => {
                setActiveTick((prev) => {
                    if (prev >= lifecycleLogs.length - 1) {
                        return prev;
                    }
                    return prev + 1;
                });
            }, 1000);
            return () => clearInterval(sequenceInterval);
        }
    }, [loading, lifecycleLogs.length]);

    const activeError = error || localError;

    if (activeError) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] text-center space-y-6 animate-fadeIn text-slate-205 max-w-md mx-auto">
                <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-2xl flex items-start gap-3 text-left">
                    <AlertCircle className="w-6 h-6 shrink-0 mt-0.5" />
                    <div>
                        <h4 className="font-bold text-white text-sm">Generation Failed</h4>
                        <p className="text-xs text-red-405 leading-relaxed mt-1">{activeError}</p>
                    </div>
                </div>
                <button
                    type="button"
                    onClick={triggerGeneration}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-xl text-xs font-bold shadow-sm flex items-center justify-center gap-2 transition-colors cursor-pointer select-none"
                >
                    <RefreshCw className="w-3.5 h-3.5" /> Retry Generation Process
                </button>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-[400px] text-center space-y-8 animate-fadeIn text-slate-200 select-none">
            
            {/* Embedded Islamic Geometric Arch Vector Graphic */}
            <div className="relative w-48 h-48 flex items-center justify-center">
                <IslamicArch />
            </div>

            {/* AI Generator Titles */}
            <div className="space-y-2">
                <h3 className="text-xl font-bold tracking-tight text-white flex items-center justify-center gap-2">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    AI Studio Reflection
                </h3>
                <p className="text-sm text-slate-400 max-w-sm font-medium">
                    Please hold while the intelligence engine structures your authentic context references...
                </p>
            </div>

            {/* Progress Log Steppers Container */}
            <div className="w-full max-w-md bg-slate-950 border border-slate-850 rounded-2xl p-5 space-y-3.5 text-left font-mono">
                {lifecycleLogs.map((log, index) => {
                    const isPassed = index < activeTick;
                    const isActive = index === activeTick;
                    
                    return (
                        <div
                            key={index}
                            className={`flex items-start gap-3 text-xs transition-all duration-305 ${
                                isPassed 
                                    ? "text-emerald-450 opacity-100" 
                                    : isActive 
                                        ? "text-white font-bold opacity-100 scale-[1.01]" 
                                        : "text-slate-650 opacity-40"
                            }`}
                        >
                            <span className="shrink-0 font-bold select-none">
                                {isPassed ? "✓" : isActive ? "▶" : "○"}
                            </span>
                            <span className="leading-relaxed">{log}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
