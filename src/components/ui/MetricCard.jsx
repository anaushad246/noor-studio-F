import React from "react";
import { GlassCard } from "./GlassCard";

export function MetricCard({ title, value, icon: Icon, color = "emerald", subtitle }) {
    const colorStyles = {
        emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        amber: "bg-amber-500/10 text-amber-400 border-amber-500/20",
        blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
        purple: "bg-purple-500/10 text-purple-400 border-purple-500/20",
        slate: "bg-slate-800 text-slate-300 border-slate-700"
    };

    const activeStyle = colorStyles[color] || colorStyles.emerald;

    return (
        <GlassCard className="flex items-center justify-between gap-4 p-4 select-none">
            <div className="space-y-1 min-w-0">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block truncate">{title}</span>
                <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-white font-mono">{value}</span>
                    {subtitle && <span className="text-xs text-slate-500 truncate">{subtitle}</span>}
                </div>
            </div>
            {Icon && (
                <div className={`p-3 rounded-xl border ${activeStyle} shrink-0`}>
                    <Icon className="w-5 h-5" />
                </div>
            )}
        </GlassCard>
    );
}
