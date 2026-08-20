import React, { useState, useRef } from "react";
import { 
    Monitor, 
    Smartphone, 
    Upload, 
    Image as ImageIcon, 
    AlertTriangle, 
    Copy, 
    Check, 
    Heart, 
    MessageCircle, 
    Send, 
    Bookmark, 
    ThumbsUp, 
    Share2, 
    Repeat, 
    MoreHorizontal,
    Globe,
    FileText,
    RefreshCw
} from "lucide-react";
import { useWizard } from "../../../context/WizardContext";

export default function StepReviewCanvas() {
    const { wizardData, setGeneratedFields, setContent, validationErrors } = useWizard();
    const [previewMode, setPreviewMode] = useState("desktop"); // "desktop" | "mobile"
    const [activePlatformPreview, setActivePlatformPreview] = useState(wizardData.content.platform || "instagram");
    const [copiedField, setCopiedField] = useState(null); // "title" | "caption" | null
    const [toastMessage, setToastMessage] = useState("");
    const fileInputRef = useRef(null);

    const { generation, media } = wizardData.generated;

    // Allowed platforms character constraints mapping
    const PLATFORM_LIMITS = {
        instagram: 2200,
        facebook: 63200,
        x: 280,
        linkedin: 3000
    };

    const currentLimit = PLATFORM_LIMITS[activePlatformPreview.toLowerCase()] || 2200;
    const currentLength = (generation.caption || "").length + (generation.hashtags ? generation.hashtags.length + 1 : 0);
    const isOverLimit = currentLength > currentLimit;

    // Clipboard Copy Helper
    const copyToClipboard = (text, fieldName) => {
        if (!text) return;
        navigator.clipboard.writeText(text);
        setCopiedField(fieldName);
        setTimeout(() => setCopiedField(null), 1500);
    };

    // Local Inline Updates Hook Call
    const handleFieldChange = (field, value) => {
        setGeneratedFields({
            [field]: value
        });
    };

    // Upload Local Image File Handler
    const handleFileUploadClick = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setGeneratedFields({}, {
                file: file,
                previewUrl: URL.createObjectURL(file),
                url: null,
                publicId: null
            });
            triggerLocalToast("Local image selected!");
            
            // Clear input value to ensure re-selecting same file triggers onChange
            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }
        }
    };

    // Mocks local toast triggers
    const triggerLocalToast = (msg) => {
        setToastMessage(msg);
        setTimeout(() => setToastMessage(""), 2000);
    };

    // Render visual mockup feeds based on selection
    const renderPreviewMockup = () => {
        const hasMedia = !!(media.url || media.previewUrl);
        const normalizedPlatform = activePlatformPreview.toLowerCase();

        switch (normalizedPlatform) {
            case "instagram":
                return (
                    <div className="w-full bg-black rounded-xl border border-slate-800 text-[11px] text-slate-300 font-sans shadow-md">
                        {/* Header */}
                        <div className="p-2.5 flex items-center justify-between border-b border-slate-900">
                            <div className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-yellow-500 via-red-500 to-purple-600 flex items-center justify-center text-[8px] font-bold text-white uppercase">NC</div>
                                <div>
                                    <p className="font-bold text-white">noor_workspace</p>
                                    <p className="text-[9px] text-slate-500">Makkah, Saudi Arabia</p>
                                </div>
                            </div>
                            <MoreHorizontal className="w-4 h-4 text-slate-400" />
                        </div>
                        {/* Image */}
                        <div className="bg-slate-950 aspect-square w-full relative flex items-center justify-center border-b border-slate-900">
                            {hasMedia ? (
                                <img src={media.previewUrl || media.url} alt="Instagram Post Mockup" className="w-full h-full object-cover" />
                            ) : (
                                <div className="p-6 text-center space-y-2 text-slate-655">
                                    <ImageIcon className="w-8 h-8 mx-auto opacity-40 animate-pulse" />
                                    <p className="text-[10px] text-slate-500 px-4">No media paired. Broadcasts as status feed text.</p>
                                </div>
                            )}
                        </div>
                        {/* Actions Row */}
                        <div className="p-2.5 flex justify-between items-center text-slate-200">
                            <div className="flex items-center gap-3">
                                <Heart className="w-4 h-4 cursor-pointer hover:text-red-500 transition-colors" />
                                <MessageCircle className="w-4 h-4 cursor-pointer" />
                                <Send className="w-4 h-4 cursor-pointer" />
                            </div>
                            <Bookmark className="w-4 h-4 cursor-pointer" />
                        </div>
                        {/* Caption Area */}
                        <div className="px-2.5 pb-3.5 space-y-1">
                            <p className="font-bold text-white">42 likes</p>
                            <p className="leading-relaxed">
                                <span className="font-bold text-white mr-1.5">noor_workspace</span>
                                <span className="font-bold text-slate-100 block mb-0.5">{generation.title}</span>
                                {generation.caption}
                            </p>
                            {generation.hashtags && <p className="text-blue-400 font-medium mt-1 font-mono">{generation.hashtags}</p>}
                        </div>
                    </div>
                );

            case "facebook":
                return (
                    <div className="w-full bg-[#18191a] rounded-xl border border-slate-800 text-[11px] text-[#b0b3b8] font-sans shadow-md">
                        {/* Header */}
                        <div className="p-3 flex items-center justify-between border-b border-slate-850">
                            <div className="flex items-center gap-2">
                                <div className="w-7 h-7 rounded-full bg-[#242526] border border-slate-800 flex items-center justify-center font-bold text-emerald-400">NC</div>
                                <div>
                                    <p className="font-bold text-slate-200 text-xs">Noor Workspace</p>
                                    <p className="text-[9px] text-[#8a8d91] flex items-center gap-1">Just now · <Globe className="w-2.5 h-2.5" /></p>
                                </div>
                            </div>
                            <MoreHorizontal className="w-4 h-4 text-slate-400" />
                        </div>
                        {/* Caption (Above Image for FB) */}
                        <div className="p-3 space-y-1.5 leading-relaxed text-slate-200">
                            <p className="font-bold text-white text-xs">{generation.title}</p>
                            <p className="whitespace-pre-line">{generation.caption}</p>
                            {generation.hashtags && <p className="text-[#385898] font-semibold font-mono">{generation.hashtags}</p>}
                        </div>
                        {/* Image */}
                        {hasMedia && (
                            <div className="w-full border-y border-slate-855 bg-black flex items-center justify-center max-h-[300px] overflow-hidden">
                                <img src={media.previewUrl || media.url} alt="Facebook Post Mockup" className="w-full object-cover" />
                            </div>
                        )}
                        {/* Interactive Row */}
                        <div className="px-3 py-1 flex items-center justify-between border-t border-slate-850 text-[#b0b3b8] text-[10px] font-semibold select-none">
                            <div className="flex-1 py-1.5 hover:bg-slate-800 rounded-md flex items-center justify-center gap-1.5 cursor-pointer">
                                <ThumbsUp className="w-3.5 h-3.5" /> Like
                            </div>
                            <div className="flex-1 py-1.5 hover:bg-slate-800 rounded-md flex items-center justify-center gap-1.5 cursor-pointer">
                                <MessageCircle className="w-3.5 h-3.5" /> Comment
                            </div>
                            <div className="flex-1 py-1.5 hover:bg-slate-800 rounded-md flex items-center justify-center gap-1.5 cursor-pointer">
                                <Share2 className="w-3.5 h-3.5" /> Share
                            </div>
                        </div>
                    </div>
                );

            case "x":
                return (
                    <div className="w-full bg-black rounded-xl border border-slate-800 text-[11px] text-[#e7e9ea] font-sans p-3 space-y-2.5 shadow-md">
                        {/* User Row */}
                        <div className="flex items-start gap-2">
                            <div className="w-7 h-7 rounded-full bg-slate-900 border border-slate-800 shrink-0 flex items-center justify-center font-bold text-emerald-500 select-none">N</div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-1 min-w-0">
                                        <span className="font-bold text-white truncate text-[12px]">Noor Workspace</span>
                                        <span className="text-slate-500 truncate">@noor_work · Just now</span>
                                    </div>
                                    <MoreHorizontal className="w-4 h-4 text-slate-500 shrink-0" />
                                </div>
                                {/* Caption text */}
                                <div className="mt-1 space-y-1 leading-relaxed text-[12px]">
                                    <p className="font-bold text-white text-[12px]">{generation.title}</p>
                                    <p className="whitespace-pre-line">{generation.caption}</p>
                                    {generation.hashtags && <p className="text-[#1d9bf0] font-mono">{generation.hashtags}</p>}
                                </div>
                            </div>
                        </div>
                        {/* Image card with rounded borders */}
                        {hasMedia && (
                            <div className="ml-9 border border-slate-800 rounded-xl overflow-hidden bg-slate-950 flex items-center justify-center max-h-[220px]">
                                <img src={media.previewUrl || media.url} alt="X Tweet Mockup" className="w-full object-cover" />
                            </div>
                        )}
                        {/* Action counters footer */}
                        <div className="ml-9 pt-1.5 border-t border-slate-900 flex justify-between items-center text-slate-500 text-[10px] select-none max-w-xs">
                            <MessageCircle className="w-3.5 h-3.5 hover:text-[#1d9bf0] cursor-pointer" />
                            <Repeat className="w-3.5 h-3.5 hover:text-[#00ba7c] cursor-pointer" />
                            <Heart className="w-3.5 h-3.5 hover:text-[#f91880] cursor-pointer" />
                            <Bookmark className="w-3.5 h-3.5 hover:text-[#1d9bf0] cursor-pointer" />
                        </div>
                    </div>
                );

            case "linkedin":
                return (
                    <div className="w-full bg-[#1b1f23] rounded-xl border border-slate-800 text-[11px] text-[#e1e3e6] font-sans shadow-md">
                        {/* Company Profile Header */}
                        <div className="p-3 flex items-start justify-between border-b border-slate-900">
                            <div className="flex gap-2">
                                <div className="w-7 h-7 bg-emerald-600/25 border border-emerald-500/20 flex items-center justify-center text-emerald-450 font-bold shrink-0">N</div>
                                <div className="leading-tight">
                                    <p className="font-bold text-white flex items-center gap-1 text-[11px]">Noor Workspace <span className="text-[9px] text-[#86888a] font-normal">· 1st</span></p>
                                    <p className="text-[9px] text-[#86888a] truncate">Islamic Insights Platform • Noor Core</p>
                                    <p className="text-[8px] text-[#86888a] flex items-center gap-1 mt-0.5">Just now · <Globe className="w-2 h-2" /></p>
                                </div>
                            </div>
                            <MoreHorizontal className="w-4 h-4 text-slate-400" />
                        </div>
                        {/* Text Payload Above Media */}
                        <div className="p-3 space-y-1.5 leading-relaxed">
                            <p className="font-bold text-white text-[12px]">{generation.title}</p>
                            <p className="whitespace-pre-line">{generation.caption}</p>
                            {generation.hashtags && <p className="text-[#70b5f9] font-semibold font-mono">{generation.hashtags}</p>}
                        </div>
                        {/* Media Integration */}
                        {hasMedia && (
                            <div className="w-full bg-slate-950 border-y border-slate-900 flex items-center justify-center max-h-[260px] overflow-hidden">
                                <img src={media.previewUrl || media.url} alt="LinkedIn Post Mockup" className="w-full object-cover" />
                            </div>
                        )}
                        {/* Interactivity Row */}
                        <div className="px-2 py-1.5 flex justify-between items-center border-t border-slate-900 text-[#86888a] text-[10px] font-bold select-none">
                            <div className="flex-1 py-1 hover:bg-slate-800 rounded flex items-center justify-center gap-1 cursor-pointer">
                                <ThumbsUp className="w-3.5 h-3.5" /> Like
                            </div>
                            <div className="flex-1 py-1 hover:bg-slate-800 rounded flex items-center justify-center gap-1 cursor-pointer">
                                <MessageCircle className="w-3.5 h-3.5" /> Comment
                            </div>
                            <div className="flex-1 py-1 hover:bg-slate-800 rounded flex items-center justify-center gap-1 cursor-pointer">
                                <Repeat className="w-3.5 h-3.5" /> Repost
                            </div>
                            <div className="flex-1 py-1 hover:bg-slate-800 rounded flex items-center justify-center gap-1 cursor-pointer">
                                <Send className="w-3.5 h-3.5" /> Send
                            </div>
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="flex flex-col lg:flex-row gap-6 h-full min-h-[500px] animate-fadeIn text-slate-200">
            {/* Hidden image uploader channel input trigger */}
            <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/*" 
                className="hidden" 
            />

            {/* LEFT SIDEBAR WORKSPACE: EDITORS PANEL */}
            <div className="flex-1 space-y-4 pr-1 relative">
                {/* Visual Toast Notification Overlay */}
                {toastMessage && (
                    <div className="absolute top-2 right-2 z-10 px-3 py-1.5 bg-emerald-600 text-slate-950 font-bold text-xs rounded-xl shadow-lg flex items-center gap-1 animate-slide-in">
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" /> {toastMessage}
                    </div>
                )}

                <div className="border-b border-slate-800 pb-2">
                    <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Workspace Hub</span>
                    <h3 className="text-lg font-bold text-white">Human Approval Layer</h3>
                </div>

                {/* Title Copy Controller Field Input */}
                <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                        <label htmlFor="edit-title" className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                            Campaign Title / Hook
                        </label>
                        <button
                            type="button"
                            onClick={() => copyToClipboard(generation.title, "title")}
                            className="text-[10px] font-bold text-slate-400 hover:text-white flex items-center gap-1 outline-none cursor-pointer"
                        >
                            {copiedField === "title" ? (
                                <span className="text-emerald-400 flex items-center gap-0.5"><Check className="w-3 h-3" /> Copied!</span>
                            ) : (
                                <span className="flex items-center gap-0.5"><Copy className="w-3 h-3" /> Copy</span>
                            )}
                        </button>
                    </div>
                    <input
                        id="edit-title"
                        type="text"
                        value={generation.title || ""}
                        onChange={(e) => handleFieldChange("title", e.target.value)}
                        placeholder="Enter direct post headline hook..."
                        className="w-full p-3 text-sm rounded-xl border border-slate-800 bg-slate-950 text-white font-medium focus:border-emerald-600 outline-none focus:ring-2 focus:ring-emerald-500/10"
                    />
                </div>

                {/* Caption Text Box Workspace Content Entry Field */}
                <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                        <label htmlFor="edit-caption" className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                            Tailored Text Body Caption *
                        </label>
                        <div className="flex items-center gap-3">
                            <span className={`text-[10px] font-mono font-bold ${isOverLimit ? "text-red-400" : "text-slate-500"}`}>
                                {currentLength} / {currentLimit}
                            </span>
                            <button
                                type="button"
                                onClick={() => copyToClipboard(`${generation.caption || ""}\n\n${generation.hashtags || ""}`, "caption")}
                                className="text-[10px] font-bold text-slate-400 hover:text-white flex items-center gap-1 outline-none cursor-pointer"
                            >
                                {copiedField === "caption" ? (
                                    <span className="text-emerald-400 flex items-center gap-0.5"><Check className="w-3 h-3" /> Copied!</span>
                                ) : (
                                    <span className="flex items-center gap-0.5"><Copy className="w-3 h-3" /> Copy Caption</span>
                                )}
                            </button>
                        </div>
                    </div>
                    <textarea
                        id="edit-caption"
                        rows={7}
                        value={generation.caption || ""}
                        onChange={(e) => handleFieldChange("caption", e.target.value)}
                        placeholder="AI suggestions package text loading..."
                        className={`w-full p-4 text-sm rounded-xl border transition-colors outline-none font-medium text-slate-300 leading-relaxed focus:ring-2 focus:ring-emerald-500/10 ${
                            validationErrors.caption || isOverLimit ? "border-red-500/50 bg-red-950/10 focus:border-red-500" : "border-slate-800 focus:border-emerald-600 bg-slate-950"
                        }`}
                    />
                    {isOverLimit && (
                        <p className="text-[10px] text-red-400 font-semibold mt-1 flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> Caption length exceeds limits for {activePlatformPreview}!</p>
                    )}
                    {validationErrors.caption && (
                        <p className="text-xs text-red-400 font-medium mt-1">{validationErrors.caption}</p>
                    )}
                </div>

                {/* Advanced Hashtags Workspace Content Entry Field */}
                <div className="space-y-1.5">
                    <label htmlFor="edit-hashtags" className="text-xs font-bold text-slate-500 uppercase tracking-wider">Optimized Hashtags Block</label>
                    <textarea
                        id="edit-hashtags"
                        rows={2}
                        value={generation.hashtags || ""}
                        onChange={(e) => handleFieldChange("hashtags", e.target.value)}
                        placeholder="#NoorCalendar #Islam"
                        className="w-full p-3 text-sm rounded-xl border border-slate-800 bg-slate-950 font-mono focus:border-emerald-600 outline-none focus:ring-2 focus:ring-emerald-500/10 text-emerald-455"
                    />
                </div>
            </div>

            {/* RIGHT SIDEBAR PREVIEW: DIGITAL MOCKUPS PANEL */}
            <div className="w-full lg:w-[380px] bg-slate-955 rounded-2xl border border-slate-850 p-4 flex flex-col justify-between space-y-4">
                
                {/* Platform tabs layout switchers */}
                <div className="space-y-2 shrink-0 select-none">
                    <div className="flex items-center justify-between border-b border-slate-850 pb-1.5">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Target Previews</span>
                        <div className="flex items-center gap-1 bg-slate-905 p-1 rounded-lg border border-slate-800 shadow-sm">
                            <button
                                type="button"
                                onClick={() => setPreviewMode("desktop")}
                                className={`p-1 rounded-md transition-colors cursor-pointer ${previewMode === "desktop" ? "bg-emerald-600 text-slate-950 font-bold" : "text-slate-500 hover:text-slate-300"}`}
                            >
                                <Monitor className="w-3 h-3" />
                            </button>
                            <button
                                type="button"
                                onClick={() => setPreviewMode("mobile")}
                                className={`p-1 rounded-md transition-colors cursor-pointer ${previewMode === "mobile" ? "bg-emerald-600 text-slate-950 font-bold" : "text-slate-500 hover:text-slate-300"}`}
                            >
                                <Smartphone className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>
                    {/* Platform Selector buttons row */}
                    <div className="grid grid-cols-4 gap-1.5">
                        {["Instagram", "Facebook", "X", "LinkedIn"].map((plat) => {
                            const pKey = plat.toLowerCase();
                            const isActive = activePlatformPreview.toLowerCase() === pKey;
                            return (
                                <button
                                    key={plat}
                                    type="button"
                                    onClick={() => {
                                        setActivePlatformPreview(pKey);
                                        setContent({ platform: pKey });
                                    }}
                                    className={`py-1 text-[10px] rounded-lg font-bold border transition-all cursor-pointer ${isActive ? "bg-emerald-600/10 border-emerald-500/30 text-emerald-400" : "bg-slate-950 border-slate-850 text-slate-500 hover:text-slate-300"}`}
                                >
                                    {plat}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* THE LIVE PREVIEW CONTAINER */}
                <div className="flex-1 flex items-center justify-center min-h-[300px] bg-slate-900/50 border border-slate-850 rounded-xl overflow-y-auto p-2 relative shadow-inner">
                    <div className={`transition-all duration-300 w-full ${previewMode === "mobile" ? "max-w-[260px]" : "max-w-full"}`}>
                        {renderPreviewMockup()}
                    </div>
                </div>

                {/* REUSABLE MEDIA ACTION MANAGER FOOTER DRAWER PANEL */}
                <div className="bg-slate-900 border border-slate-855 rounded-xl p-3 space-y-2.5 shrink-0 shadow-sm select-none">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Media Integration Panel</span>
                    <div className="grid grid-cols-2 gap-2">
                        <button 
                            type="button" 
                            onClick={() => triggerLocalToast("Coming Soon: AI Image Generation")}
                            className="py-2.5 border border-slate-800 hover:border-emerald-600 bg-slate-950 hover:bg-emerald-500/5 text-slate-300 text-[11px] rounded-lg transition-colors font-bold flex items-center justify-center gap-1.5 outline-none cursor-pointer"
                        >
                            <RefreshCw className="w-3.5 h-3.5 text-emerald-400 animate-spin-slow" /> Regenerate
                        </button>
                        <button 
                            type="button" 
                            onClick={handleFileUploadClick}
                            className="py-2.5 border border-slate-800 hover:border-emerald-600 bg-slate-955 hover:bg-emerald-500/5 text-slate-300 text-[11px] rounded-lg transition-colors font-bold flex items-center justify-center gap-1.5 outline-none cursor-pointer"
                        >
                            <Upload className="w-3.5 h-3.5 text-slate-400" /> Upload Local
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}
