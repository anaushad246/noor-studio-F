import React from "react";
import { Sparkles, Edit3 } from "lucide-react";
import { useWizard } from "../../../context/WizardContext";

export default function StepCreationMethod() {
    const { wizardData, setCreationMode, goNext } = useWizard();
    
    const handleSelectMode = (mode) => {
        setCreationMode(mode);
        // Auto advance upon explicit option interaction
        setTimeout(() => goNext(), 150);
    };

    return (
        <div className="space-y-6 py-4">
            <div className="text-center space-y-2">
                <h3 className="text-xl font-semibold text-emerald-950">✨ Create New Post</h3>
                <p className="text-sm text-slate-500 font-medium">Choose how you would like to engineer your content workspace campaign today.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto pt-2">
                {/* AI Generate Premium SaaS Card */}
                <button
                    onClick={() => handleSelectMode("AI")}
                    className={`group text-left p-6 rounded-2xl border transition-all duration-200 outline-none flex flex-col justify-between cursor-pointer ${
                        wizardData.creation.mode === "AI"
                            ? "border-emerald-600 bg-emerald-500/5 shadow-md shadow-emerald-500/10"
                            : "border-slate-800 hover:border-emerald-600 bg-slate-900/40 hover:shadow-lg hover:shadow-emerald-500/5"
                    }`}
                >
                    <div className="space-y-4 w-full">
                        <div className="p-3 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl w-fit group-hover:scale-110 transition-transform">
                            <Sparkles className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                            <h4 className="font-bold text-slate-200 text-lg">🤖 AI Post Creator</h4>
                            <p className="text-sm text-slate-400 leading-relaxed font-medium">
                                AI drafts localized captions, optimizes authentic Islamic keywords, designs graphics canvas via providers, and wraps hashtags in seconds.
                            </p>
                        </div>
                    </div>
                    <div className="mt-8 px-4 py-2 bg-emerald-600 text-slate-950 font-bold text-sm rounded-xl text-center w-full shadow-sm group-hover:bg-emerald-500 transition-colors">
                        Start with AI
                    </div>
                </button>

                {/* Manual control traditional card */}
                <button
                    onClick={() => handleSelectMode("Manual")}
                    className={`group text-left p-6 rounded-2xl border transition-all duration-200 outline-none flex flex-col justify-between cursor-pointer ${
                        wizardData.creation.mode === "Manual"
                            ? "border-amber-500 bg-amber-500/5 shadow-md shadow-amber-500/10"
                            : "border-slate-800 hover:border-amber-500 bg-slate-900/40 hover:shadow-lg hover:shadow-amber-500/5"
                    }`}
                >
                    <div className="space-y-4 w-full">
                        <div className="p-3 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-xl w-fit group-hover:scale-110 transition-transform">
                            <Edit3 className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                            <h4 className="font-bold text-slate-200 text-lg">✍️ Manual Creation</h4>
                            <p className="text-sm text-slate-400 leading-relaxed font-medium">
                                Draft your own tailored copy, manually drop media attachments, and specify schedule parameters with direct total control.
                            </p>
                        </div>
                    </div>
                    <div className="mt-8 px-4 py-2 bg-slate-800 text-slate-200 border border-slate-700/80 font-bold text-sm rounded-xl text-center w-full shadow-sm group-hover:bg-slate-700 transition-colors">
                        Create Manually
                    </div>
                </button>
            </div>
        </div>
    );
}
