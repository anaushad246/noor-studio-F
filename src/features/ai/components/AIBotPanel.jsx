import React from "react";
import { Sparkles, Send, Copy, Check, ArrowRightCircle, HelpCircle } from "lucide-react";
import { PLATFORMS, AI_PLATFORM_OPTIONS, PLATFORM_LABELS, LANGUAGES, LANGUAGE_OPTIONS } from "@/constants/content";
import { useAI } from "../hooks/useAI";

export const AIBotPanel = ({ onApplySuggestion }) => {
    const {
        wizardConfig,
        aiResponse,
        loading,
        error,
        copied,
        actions
    } = useAI();

    // Quick Seed Prompt triggers for fast workflows
    const systemContextPresets = [
        { id: "ramadan", label: "Ramadan Campaign", topic: "The blessings of giving charity during peak night windows" },
        { id: "hadith", label: "Hadith Reference", topic: "Consistency (Istiqaamah) and professional excellence (Ihsan) in daily life" },
        { id: "jummah", label: "Friday Greeting", topic: "Spiritual reflection and reminders regarding reading Surah al-Kahf on Friday" }
    ];

    return (
        <div className="h-full flex flex-col bg-white border border-slate-200/60 rounded-lg sm:rounded-2xl p-3 sm:p-4 shadow-xs font-sans relative max-h-[85vh] overflow-y-auto">
            <div className="absolute inset-0 bg-islamic-pattern opacity-[0.02] pointer-events-none" />
            
            <div className="relative z-10 flex flex-col flex-1 gap-3 sm:gap-4">
                {/* Header Section */}
                <div className="space-y-1 shrink-0 border-b border-slate-100 pb-2 sm:pb-3">
                    <div className="flex items-center gap-2 text-emerald-950">
                        <Sparkles className="h-3 sm:h-4 w-3 sm:w-4 text-emerald-700 shrink-0" />
                        <h3 className="text-xs sm:text-sm font-bold font-serif tracking-tight truncate">AI Content Wizard 🪄</h3>
                    </div>
                    <p className="text-[10px] sm:text-[11px] text-slate-400 leading-normal line-clamp-2">
                        Production-grade contextual assistant synced with network parameters.
                    </p>
                </div>

                {/* Form Input Controllers */}
                <div className="space-y-3 sm:space-y-4 flex-1 overflow-y-auto">
                    {/* Presets */}
                    <div className="space-y-1.5">
                        <span className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Quick Presets</span>
                        <div className="grid grid-cols-3 gap-1 sm:gap-1.5">
                            {systemContextPresets.map((preset) => (
                                <button
                                    key={preset.id}
                                    type="button"
                                    onClick={() => actions.selectPreset(preset)}
                                    className="p-1.5 sm:p-2 rounded-lg text-center border text-[9px] sm:text-[10px] font-semibold bg-slate-50 border-slate-100 text-slate-600 hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-950 active:scale-95 transition-all cursor-pointer truncate leading-tight"
                                    title={preset.label}
                                >
                                    {preset.label.split(" ")[0]}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Master Inputs Grid */}
                    <form onSubmit={actions.generate} className="space-y-3 text-left">
                        {/* Core Concept/Topic Input */}
                        <div className="space-y-1">
                            <label className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Core Concept Topic</label>
                            <textarea
                                name="topic"
                                value={wizardConfig.topic}
                                onChange={actions.inputChange}
                                placeholder="e.g. Ramadan countdown preparation tips..."
                                rows={2}
                                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 sm:p-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-600 focus:bg-white transition-all resize-none"
                            />
                        </div>

                        {/* Configuration Select Matrices - Responsive Grid */}
                        <div className="grid grid-cols-2 lg:grid-cols-2 gap-2 text-[11px]">
                            <div>
                                <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Platform</label>
                                <select name="platform" value={wizardConfig.platform} onChange={actions.inputChange} className="w-full bg-slate-50 border border-slate-200 rounded-md p-1.5 sm:p-2 text-xs focus:outline-none focus:border-emerald-600 focus:bg-white transition-all">
                                    {AI_PLATFORM_OPTIONS.map((plat) => (
                                        <option key={plat} value={plat}>
                                            {PLATFORM_LABELS[plat] || plat}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Audience</label>
                                <select name="audience" value={wizardConfig.audience} onChange={actions.inputChange} className="w-full bg-slate-50 border border-slate-200 rounded-md p-1.5 sm:p-2 text-xs focus:outline-none focus:border-emerald-600 focus:bg-white transition-all">
                                    <option value="General Muslims">General Muslims</option>
                                    <option value="Youth & Students">Youth / Students</option>
                                    <option value="Donors & Backers">Donors / Backers</option>
                                    <option value="Reverts & Seekers">Reverts / Seekers</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Tone</label>
                                <select name="tone" value={wizardConfig.tone} onChange={actions.inputChange} className="w-full bg-slate-50 border border-slate-200 rounded-md p-1.5 sm:p-2 text-xs focus:outline-none focus:border-emerald-600 focus:bg-white transition-all">
                                    <option value="Friendly & Inspiring">Friendly / Inspiring</option>
                                    <option value="Academic & Formal">Academic / Formal</option>
                                    <option value="Urgent & Actionable">Urgent Actionable</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Category</label>
                                <select name="category" value={wizardConfig.category} onChange={actions.inputChange} className="w-full bg-slate-50 border border-slate-200 rounded-md p-1.5 sm:p-2 text-xs focus:outline-none focus:border-emerald-600 focus:bg-white transition-all">
                                    <option value="Quranic Reflection">Quran Reflection</option>
                                    <option value="Authentic Hadith">Authentic Hadith</option>
                                    <option value="Community & Event">Community Event</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">
                                    Language
                                </label>

                                <select
                                    name="language"
                                    value={wizardConfig.language}
                                    onChange={actions.inputChange}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-md p-1.5 sm:p-2 text-xs"
                                >
                                    {LANGUAGE_OPTIONS.map((lang) => (
                                        <option key={lang} value={lang}>
                                            {lang}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* CTA Checkbox */}
                        <div className="flex items-center gap-2 pt-1">
                            <input 
                                type="checkbox" 
                                name="includeCTA" 
                                id="includeCTA" 
                                checked={wizardConfig.includeCTA} 
                                onChange={actions.inputChange} 
                                className="rounded border-slate-300 text-emerald-800 focus:ring-emerald-600 h-3 w-3 cursor-pointer" 
                            />
                            <label htmlFor="includeCTA" className="text-[10px] sm:text-[11px] font-medium text-slate-500 select-none cursor-pointer">
                                Append Strategic Call-To-Action
                            </label>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading || !wizardConfig.topic.trim()}
                            className="w-full mt-2 py-2 px-3 sm:px-4 rounded-lg bg-emerald-800 text-white font-semibold text-xs sm:text-sm hover:bg-emerald-700 disabled:bg-slate-100 disabled:text-slate-400 cursor-pointer disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
                        >
                            <Send className="h-3 w-3 shrink-0" />
                            <span className="hidden sm:inline">{loading ? "Synthesizing Node..." : "Generate Production Package"}</span>
                            <span className="sm:hidden">{loading ? "Generating..." : "Generate"}</span>
                        </button>
                    </form>

                    {/* Error State */}
                    {error && (
                        <div className="p-2 sm:p-3 rounded-lg bg-red-50 text-red-600 text-[10px] sm:text-[11px] font-medium border border-red-100">
                            {error}
                        </div>
                    )}

                    {/* Output Vector Blocks */}
                    {(aiResponse || loading) && (
                        <div className="bg-amber-50/40 border border-amber-100 rounded-lg sm:rounded-xl p-2.5 sm:p-3 space-y-2">
                            <div className="flex items-center justify-between text-[9px] sm:text-[10px] font-bold text-amber-800 border-b border-amber-100 pb-1.5">
                                <span className="truncate">GENERATED METADATA PACKAGE</span>
                                {aiResponse && (
                                    <button 
                                        type="button" 
                                        onClick={actions.copy} 
                                        className="text-amber-700 hover:text-amber-900 flex items-center gap-1 cursor-pointer transition-colors active:scale-95 ml-1 shrink-0"
                                        title={copied ? "Copied to clipboard!" : "Copy all content"}
                                    >
                                        {copied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                                        <span className="hidden sm:inline text-[9px]">{copied ? "Copied" : "Copy"}</span>
                                    </button>
                                )}
                            </div>

                            {loading ? (
                                <div className="text-center py-4 sm:py-6 text-slate-400 text-xs animate-pulse">
                                    Running advanced prompt builders...
                                </div>
                            ) : aiResponse ? (
                                <div className="space-y-2 text-left">
                                    {/* Suggested Title */}
                                    <div className="bg-white p-2 sm:p-2.5 rounded-lg border border-amber-100/50">
                                        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">Suggested Title</span>
                                        <p className="text-xs font-bold text-slate-800 line-clamp-2">{aiResponse.suggestedTitle}</p>
                                    </div>
                                    
                                    {/* Main Caption */}
                                    <div className="bg-white p-2 sm:p-2.5 rounded-lg border border-amber-100/50">
                                        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">Platform Copy</span>
                                        <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-line max-h-[100px] sm:max-h-[120px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-300">
                                            {aiResponse.caption}
                                        </p>
                                    </div>

                                    {/* Tags Display */}
                                    {aiResponse.tags && aiResponse.tags.length > 0 && (
                                        <div className="bg-white p-2 sm:p-2.5 rounded-lg border border-amber-100/50">
                                            <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Hashtags</span>
                                            <div className="flex flex-wrap gap-1">
                                                {aiResponse.tags.map((tag, idx) => (
                                                    <span key={idx} className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full truncate">
                                                        #{tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Action Trigger Transfer Button */}
                                    {onApplySuggestion && (
                                        <button
                                            type="button"
                                            onClick={() => onApplySuggestion(aiResponse)}
                                            className="w-full flex items-center justify-center gap-1.5 bg-emerald-800 hover:bg-emerald-700 text-white text-[10px] sm:text-[11px] font-semibold py-1.5 sm:py-2 rounded-lg transition-all cursor-pointer active:scale-95 shadow-sm mt-1"
                                            title="Send content to creation modal"
                                        >
                                            <span className="hidden sm:inline">Inject Into Creation Matrix</span>
                                            <span className="sm:hidden">Inject to Form</span>
                                            <ArrowRightCircle className="h-3 w-3 shrink-0" />
                                        </button>
                                    )}
                                </div>
                            ) : null}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};