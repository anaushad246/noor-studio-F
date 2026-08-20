import React from "react";

export function GlassCard({ children, className = "", onClick, hover = true }) {
    return (
        <div
            onClick={onClick}
            className={`bg-white/90 border border-slate-200/60 backdrop-blur-md rounded-2xl p-3 sm:p-4 text-slate-800 shadow-sm transition-all duration-150 ${
                hover ? "hover:border-slate-300 hover:shadow-md" : ""
            } ${onClick ? "cursor-pointer" : ""} ${className}`}
        >
            {children}
        </div>
    );
}
