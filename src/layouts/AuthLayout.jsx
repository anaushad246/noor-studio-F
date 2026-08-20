import React from "react";
import { Outlet, Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { CalendarDays } from "lucide-react";
import { IslamicArch } from "@/components/vectors/IslamicArch";
import { ROUTES } from "@/constants/routes";

export const AuthLayout = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-950 text-emerald-400">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500"></div>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to={ROUTES.ROOT} replace />;
  }

  return (
    <div className="min-h-screen flex bg-[#FAF8F5] font-sans text-slate-800 relative overflow-hidden">

      {/* ================= LEFT COLUMN: VECTOR BRAND INTERFACE ================= */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#F3EFE6] relative overflow-hidden flex-col justify-between p-12 border-r border-amber-100/60 select-none">

        {/* Layer 1: Infinite Repeating Geometric SVG Mesh Grid */}
        <div className="absolute inset-0 bg-islamic-pattern opacity-60 pointer-events-none" />

        {/* Layer 2: Fixed Absolute Centered Vector Arch Frame */}
        <div className="absolute inset-y-0 -left-12 flex items-center justify-center pointer-events-none mix-blend-multiply">
          <IslamicArch className="h-[90vh] w-auto text-emerald-900/15" />
        </div>

        {/* Branding Overlay */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="p-2.5 bg-emerald-800 text-white rounded-xl shadow-md">
            <CalendarDays className="h-6 w-6" />
          </div>
          <span className="text-xl font-bold tracking-wider text-emerald-950">NoorCalendar</span>
        </div>

        <div className="relative z-10 max-w-md space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight text-emerald-950 leading-tight font-serif">
            Plan, Create & Streamline Your Islamic Content
          </h1>
          <p className="text-emerald-900/80 text-base leading-relaxed">
            A specialized, unified hub for NGOs and content creators to plan schedules, track status, and coordinate media across all platforms.
          </p>
        </div>

        <div className="relative z-10 text-xs font-semibold text-emerald-900/40">
          &copy; {new Date().getFullYear()} NoorCalendar. Production Ecosystem Core.
        </div>
      </div>

      {/* ================= RIGHT COLUMN: INTERACTIVE VIEWPORT ================= */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 md:p-16 relative bg-white">
        <div className="absolute inset-0 block lg:hidden bg-islamic-pattern opacity-5 pointer-events-none" />
        <div className="w-full max-w-md z-10">
          <Outlet />
        </div>
      </div>

    </div>
  );
};
