import React, { useState } from "react";
import { Outlet, Navigate, Link, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import {
  CalendarDays,
  LayoutDashboard,
  Calendar,
  FolderKanban,
  Megaphone,
  Settings,
  HelpCircle,
  LogOut,
  Menu,
  X,
  User
} from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { RecentActivityBell } from "@/features/notification/components/RecentActivityBell";

export const DashboardLayout = () => {
  const { isAuthenticated, user, logout, loading } = useAuth();
  const location = useLocation();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50 text-emerald-800">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-700"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  const menuItems = [
    { name: "Dashboard", path: ROUTES.ROOT, icon: LayoutDashboard },
    { name: "Calendar View", path: ROUTES.CALENDAR, icon: Calendar },
    { name: "Projects", path: ROUTES.PROJECTS, icon: FolderKanban },
    { name: "Campaigns", path: ROUTES.CAMPAIGNS, icon: Megaphone },
  ];

  const utilityItems = [
    { name: "Settings", path: ROUTES.SETTINGS, icon: Settings },
    { name: "Help & FAQ", path: ROUTES.HELP, icon: HelpCircle },
  ];

  const SidebarContent = () => (
    <div className="flex h-full flex-col justify-between bg-[#FDFCFA] p-6 border-r border-slate-200/60 font-sans">
      <div className="space-y-8">
        {/* App Logo Identity branding */}
        <div className="flex items-center gap-3 px-2">
          <div className="p-2 bg-emerald-800 text-white rounded-xl shadow-md">
            <CalendarDays className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold tracking-wide text-emerald-950 font-serif">NoorCalendar</span>
        </div>

        {/* Primary Navigation Routing Stack */}
        <nav className="space-y-1">
          <span className="block px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            Workspace Core
          </span>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMobileSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${isActive
                  ? "bg-[#EAF2EC] text-emerald-900 shadow-sm"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? "text-emerald-700" : "text-slate-400"}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Configurations Section */}
        <div className="space-y-1">
          <span className="block px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            Management
          </span>
          {utilityItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMobileSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${isActive
                  ? "bg-[#EAF2EC] text-emerald-900 shadow-sm"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? "text-emerald-700" : "text-slate-400"}`} />
                {item.name}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Profile Section & Sign Out Anchor */}
      <div className="pt-4 border-t border-slate-200/80 space-y-3">
        <div className="flex items-center gap-3 px-2 py-1">
          <div className="h-9 w-9 rounded-xl bg-emerald-800/10 text-emerald-900 flex items-center justify-center font-bold shadow-inner">
            {user?.fullname ? user.fullname.charAt(0).toUpperCase() : <User className="h-4 w-4" />}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-slate-900 truncate">{user?.fullname || "Workspace Tenant"}</p>
            <p className="text-xs text-slate-400 truncate">@{user?.username || "tenant"}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50/60 transition-colors duration-150 cursor-pointer"
        >
          <LogOut className="h-4 w-4 text-red-500" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen w-screen bg-[#F8F7F4] text-slate-800 overflow-hidden relative">

      {/* DESKTOP SIDEBAR VIEWPORT LAYER */}
      <aside className="hidden lg:block w-64 shrink-0 h-full z-20">
        <SidebarContent />
      </aside>

      {/* MOBILE DRAWERS OVERLAY SIDEBAR CONFIG */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setMobileSidebarOpen(false)} />
          <aside className="relative w-64 max-w-xs h-full animate-slide-in shadow-xl z-50">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* APP INTERACTIVE VIEWPORT GRID */}
      <div className="flex flex-1 flex-col min-w-0 overflow-hidden h-full">

        {/* TOP WORKSPACE HEADER BAR (CONTAINING RECENT ACTIVITY BELL) */}
        <div className="bg-[#070b12] border-b border-slate-800 px-4 sm:px-6 py-2.5 flex items-center justify-between z-10 shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer border border-slate-800"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="text-xs font-extrabold tracking-wider text-emerald-400 font-serif uppercase hidden sm:inline">
              ✨ Noor Calendar Workspace
            </span>
          </div>

          <div className="flex items-center gap-3">
            <RecentActivityBell />
          </div>
        </div>

        {/* DYNAMIC SCROLLABLE CONTENT INJECTION NODE */}
        <main className="flex-1 overflow-y-auto min-w-0 w-full relative bg-[#070b12]">
          <Outlet />
        </main>

      </div>
    </div>
  );
};
