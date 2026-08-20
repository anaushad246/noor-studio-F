import React, { useState } from "react";
import { ChevronDown, ChevronUp, AlertCircle } from "lucide-react";
import { ContentPresets } from "../../../constants/aiPostCreator";
import { useWizard } from "../../../context/WizardContext";

import { normalizePlatform } from "@/utils/platform.util";

export default function StepContentSettings() {
    const { 
        wizardData, 
        setContent, 
        setAdvancedContent, 
        validationErrors 
    } = useWizard();
    
    const [showAdvanced, setShowAdvanced] = useState(false);

    const presetsList = [
        { id: ContentPresets.QURAN, label: "📖 Quran Reflection" },
        { id: ContentPresets.HADITH, label: "📜 Hadith Teachings" },
        { id: ContentPresets.FRIDAY_REMINDER, label: "🕌 Friday Reminder" },
        { id: ContentPresets.DUA, label: "🤲 Supplication / Dua" },
        { id: ContentPresets.CUSTOM, label: "✨ Custom Prompt" }
    ];

    const platforms = [
        { id: "facebook", label: "Facebook" },
        { id: "instagram", label: "Instagram" },
        { id: "x", label: "X" },
        { id: "linkedin", label: "LinkedIn" }
    ];
    const languages = ["English", "Arabic", "Urdu", "Malay"];
    const tones = ["Friendly & Inspiring", "Educational & Informative", "Spiritual & Solemn", "Community Focused"];
    const audiences = ["General Muslims", "Youth & Students", "Interfaith / General Public", "Community Elders"];

    const currentPlatform = normalizePlatform(wizardData.content.platform);

    return (
        <div className="space-y-6 max-w-2xl mx-auto py-2">
            {/* Quick Preset Selector Group */}
            <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Select Campaign Preset</label>
                <div className="flex flex-wrap gap-2">
                    {presetsList.map((p) => (
                        <button
                            key={p.id}
                            type="button"
                            onClick={() => setContent({ preset: p.id })}
                            className={`px-4 py-2 rounded-xl border text-sm font-semibold transition-all duration-150 outline-none cursor-pointer ${
                                wizardData.content.preset === p.id
                                    ? "bg-emerald-600 border-emerald-500 text-slate-950 shadow-sm shadow-emerald-500/10"
                                    : "bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-850 hover:text-slate-200"
                            }`}
                        >
                            {p.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Core Required Topic Textarea Input Field */}
            <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                    <label htmlFor="topic" className="text-sm font-semibold text-slate-350">What would you like to create? *</label>
                    <span className="text-xs text-slate-500">Min 5 characters</span>
                </div>
                <div className="relative">
                    <textarea
                        id="topic"
                        rows={3}
                        value={wizardData.content.topic}
                        onChange={(e) => setContent({ topic: e.target.value })}
                        placeholder="e.g. Guidance on patience and mercy during unexpected hardship and trials..."
                        className={`w-full p-4 text-sm rounded-xl border transition-colors outline-none focus:ring-2 focus:ring-emerald-500/10 ${
                            validationErrors.topic 
                                ? "border-red-500/50 focus:border-red-500 bg-red-950/10 text-white placeholder-slate-600" 
                                : "border-slate-800 focus:border-emerald-600 bg-slate-950 text-white placeholder-slate-650"
                        }`}
                    />
                </div>
                {validationErrors.topic && (
                    <p className="text-xs text-red-400 flex items-center gap-1 mt-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {validationErrors.topic}
                    </p>
                )}
            </div>

            {/* Platform Selection Segment */}
            <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Target Platform Node</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {platforms.map((p) => (
                        <button
                            key={p.id}
                            type="button"
                            onClick={() => setContent({ platform: p.id })}
                            className={`p-3 rounded-xl border text-sm font-semibold transition-all text-center outline-none cursor-pointer ${
                                currentPlatform === p.id
                                    ? "bg-emerald-500/10 border-emerald-500 text-emerald-400"
                                    : "bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-900"
                            }`}
                        >
                            {p.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Language Selection Dynamic Dropdown */}
            <div className="space-y-1.5">
                <label htmlFor="language" className="text-sm font-semibold text-slate-350">Output Copy Language</label>
                <select
                    id="language"
                    value={wizardData.content.language}
                    onChange={(e) => setContent({ language: e.target.value })}
                    className="w-full p-3 text-sm rounded-xl border border-slate-800 bg-slate-950 focus:border-emerald-600 outline-none text-slate-300 font-medium"
                >
                    {languages.map((l) => <option key={l} value={l} className="bg-slate-950 text-slate-300">{l}</option>)}
                </select>
            </div>

            <hr className="border-slate-800/80" />

            {/* Advanced folding toggle zone context option */}
            <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-900/30">
                <button
                    type="button"
                    onClick={() => setShowAdvanced(!showAdvanced)}
                    className="w-full p-4 flex justify-between items-center bg-slate-900/60 hover:bg-slate-850 transition-colors text-slate-300 font-bold text-sm outline-none cursor-pointer"
                >
                    <span className="flex items-center gap-1.5">💼 Advanced Strategy Settings</span>
                    {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {showAdvanced && (
                    <div className="p-4 bg-slate-950 grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fadeIn border-t border-slate-800">
                        <div className="space-y-1.5">
                            <label htmlFor="tone" className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tone of Copy</label>
                            <select
                                id="tone"
                                value={wizardData.content.advanced.tone}
                                onChange={(e) => setAdvancedContent({ tone: e.target.value })}
                                className="w-full p-2.5 text-sm rounded-lg border border-slate-800 bg-slate-950 text-slate-300 outline-none focus:border-emerald-600"
                            >
                                {tones.map((t) => <option key={t} value={t} className="bg-slate-950 text-slate-300">{t}</option>)}
                            </select>
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="audience" className="text-xs font-bold text-slate-500 uppercase tracking-wider">Target Audience Persona</label>
                            <select
                                id="audience"
                                value={wizardData.content.advanced.audience}
                                onChange={(e) => setAdvancedContent({ audience: e.target.value })}
                                className="w-full p-2.5 text-sm rounded-lg border border-slate-800 bg-slate-950 text-slate-300 outline-none focus:border-emerald-600"
                            >
                                {audiences.map((a) => <option key={a} value={a} className="bg-slate-950 text-slate-300">{a}</option>)}
                            </select>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
