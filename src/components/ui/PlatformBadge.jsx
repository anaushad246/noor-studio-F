import React from "react";
import { PLATFORM_CONFIG } from "@/constants/calendar.constants";

export function PlatformBadge({ platform, showLabel = true, compact = false }) {
    const key = platform?.toLowerCase() || "default";
    const config = PLATFORM_CONFIG[key] || PLATFORM_CONFIG.default;

    return (
        <span
            className={`inline-flex items-center gap-1.5 font-semibold border rounded-full select-none ${config.badgeBg} ${
                compact ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-xs"
            }`}
        >
            <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
            {showLabel && <span>{config.label}</span>}
        </span>
    );
}
