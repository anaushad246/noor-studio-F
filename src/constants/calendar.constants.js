import { PLATFORMS } from "./content";

/**
 * Platform Configuration Map for Noor UI v1.0
 */
export const PLATFORM_CONFIG = {
    facebook: {
        id: "facebook",
        label: "Facebook",
        bg: "bg-blue-950/40",
        border: "border-blue-500/30",
        text: "text-blue-400",
        badgeBg: "bg-blue-500/10 text-blue-400 border-blue-500/20"
    },
    instagram: {
        id: "instagram",
        label: "Instagram",
        bg: "bg-pink-950/40",
        border: "border-pink-500/30",
        text: "text-pink-400",
        badgeBg: "bg-pink-500/10 text-pink-400 border-pink-500/20"
    },
    x: {
        id: "x",
        label: "X",
        bg: "bg-slate-900",
        border: "border-slate-700",
        text: "text-slate-200",
        badgeBg: "bg-slate-800 text-slate-300 border-slate-700"
    },
    default: {
        id: "default",
        label: "Social",
        bg: "bg-slate-900",
        border: "border-slate-800",
        text: "text-slate-300",
        badgeBg: "bg-slate-850 text-slate-300 border-slate-800"
    }
};
