import React from "react";
import { useAuth } from "../context/AuthContext";
import { User, Bell } from "lucide-react";

export const Navbar = () => {
  const { user } = useAuth();

  // Get initials for profile placeholder
  const getInitials = (name) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  return (
    <header className="h-16 bg-slate-900 border-b border-slate-800 px-8 flex items-center justify-between font-sans">
      {/* Title / Welcome info */}
      <div>
        <h2 className="text-sm font-medium text-slate-400">Assalamu Alaikum,</h2>
        <h1 className="text-lg font-bold text-slate-100 mt-0.5">
          {user?.fullname || "User"}
        </h1>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        {/* Notifications Mock Button */}
        <button className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 rounded-xl transition-all duration-200 relative">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-emerald-500 rounded-full ring-2 ring-slate-900" />
        </button>

        <div className="h-8 w-px bg-slate-800" />

        {/* User Profile */}
        <div className="flex items-center gap-3">
          <div className="flex flex-col text-right hidden sm:block">
            <span className="text-xs font-semibold text-slate-300 block">
              {user?.fullname || "User"}
            </span>
            <span className="text-[10px] text-slate-500 block">
              @{user?.username || "username"}
            </span>
          </div>

          <div className="h-10 w-10 bg-gradient-to-br from-emerald-500 to-teal-600 text-slate-900 font-bold rounded-xl flex items-center justify-center border border-emerald-400/20 shadow-md shadow-emerald-500/10">
            {getInitials(user?.fullname)}
          </div>
        </div>
      </div>
    </header>
  );
};
