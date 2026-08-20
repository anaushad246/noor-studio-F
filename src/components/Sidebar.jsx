import React from "react";
import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Calendar, LogOut, CalendarDays } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { ROUTES } from "../constants/routes";

export const Sidebar = () => {
  const { logout } = useAuth();
  const location = useLocation();

  const navigation = [
    { name: "Overview", path: ROUTES.DASHBOARD, icon: LayoutDashboard },
    { name: "Calendar", path: ROUTES.DASHBOARD_CALENDAR, icon: Calendar },
  ];

  return (
    <div className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col h-screen font-sans text-slate-300 select-none">
      {/* Brand Header */}
      <div className="h-16 flex items-center gap-3 px-6 border-b border-slate-800">
        <div className="p-1.5 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
          <CalendarDays className="h-6 w-6 text-emerald-400" />
        </div>
        <span className="text-lg font-bold tracking-wider text-emerald-300">NoorCalendar</span>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-6 space-y-1.5">
        {navigation.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-200 group font-medium text-sm ${
                isActive
                  ? "bg-gradient-to-r from-emerald-500/20 to-emerald-500/5 text-emerald-300 border-l-2 border-emerald-400"
                  : "hover:bg-slate-800/60 hover:text-slate-100"
              }`}
            >
              <Icon
                className={`h-5 w-5 transition-transform duration-200 group-hover:scale-105 ${
                  isActive ? "text-emerald-400" : "text-slate-400 group-hover:text-slate-300"
                }`}
              />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Footer / Logout Button */}
      <div className="p-4 border-t border-slate-800">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3.5 px-4 py-3 rounded-xl hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition-all duration-200 group font-medium text-sm text-left"
        >
          <LogOut className="h-5 w-5 text-slate-400 group-hover:text-red-400 transition-transform duration-200 group-hover:-translate-x-0.5" />
          Logout
        </button>
      </div>
    </div>
  );
};
