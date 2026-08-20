import React, { useState, useEffect, useCallback } from "react";
import {
  Sparkles,
  PenTool,
  Calendar as CalendarIcon,
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  XCircle,
  ArrowRight,
  Zap,
  Activity,
  RefreshCw
} from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/constants/routes";
import { PLATFORMS, PLATFORM_LABELS } from "@/constants/content";
import { useContent } from "@/hooks";
import { HijriService } from "@/services/hijriService";
import { useSettings } from "@/features/settings/hooks/useSettings";
import WizardModalContainer from "@/features/calendar/components/WizardModalContainer";

// ---------- PLATFORM ICON EMOJIS ----------
const PLATFORM_EMOJI = {
  facebook: "🔵",
  instagram: "📸",
  x: "🐦",
  linkedin: "💼",
  youtube: "▶️",
  website: "🌐"
};

// ---------- STATUS CONFIG ----------
const STATUS_STYLES = {
  Published: {
    bg: "bg-emerald-500/15",
    text: "text-emerald-300",
    border: "border-emerald-500/25",
    dot: "bg-emerald-400"
  },
  Scheduled: {
    bg: "bg-blue-500/15",
    text: "text-blue-300",
    border: "border-blue-500/25",
    dot: "bg-blue-400"
  },
  Failed: {
    bg: "bg-red-500/15",
    text: "text-red-300",
    border: "border-red-500/25",
    dot: "bg-red-400"
  },
  Draft: {
    bg: "bg-amber-500/15",
    text: "text-amber-300",
    border: "border-amber-500/25",
    dot: "bg-amber-400"
  }
};

function getStatusStyle(status) {
  return STATUS_STYLES[status] || STATUS_STYLES.Draft;
}

// ---------- PLATFORM BADGE STYLE ----------
const PLATFORM_STYLES = {
  instagram: "bg-pink-500/15 text-pink-300 border-pink-500/25",
  youtube: "bg-red-500/15 text-red-300 border-red-500/25",
  facebook: "bg-blue-500/15 text-blue-300 border-blue-500/25",
  linkedin: "bg-indigo-500/15 text-indigo-300 border-indigo-500/25",
  x: "bg-sky-500/15 text-sky-300 border-sky-500/25",
  website: "bg-teal-500/15 text-teal-300 border-teal-500/25"
};

function getPlatformStyle(platform) {
  return PLATFORM_STYLES[platform?.toLowerCase()] || "bg-slate-500/15 text-slate-300 border-slate-500/25";
}

// ---------- RELATIVE TIME ----------
function formatRelativeTime(dateStr) {
  if (!dateStr) return "Recently";
  const delta = Math.floor((Date.now() - new Date(dateStr)) / 1000);
  if (delta < 60) return "Just now";
  if (delta < 3600) return `${Math.floor(delta / 60)}m ago`;
  if (delta < 86400) return `${Math.floor(delta / 3600)}h ago`;
  if (delta < 172800) return "Yesterday";
  return `${Math.floor(delta / 86400)}d ago`;
}

// ============================================================
// MAIN COMPONENT
// ============================================================
export const Overview = () => {
  const { actions } = useContent();
  const { settings } = useSettings();

  const [metrics, setMetrics] = useState({ draftsCount: 0, scheduledCount: 0, publishedCount: 0, failedCount: 0 });
  const [upcomingContent, setUpcomingContent] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [wizardDate, setWizardDate] = useState(null);

  const now = new Date();
  const hijri = HijriService.getHijriDate(now, settings.islamic?.hijriAdjustment);
  const isFriday = now.getDay() === 5;
  const dayName = now.toLocaleDateString("en-US", { weekday: "long" });
  const gregFormatted = now.toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" });

  const islamicContext = isFriday
    ? {
        icon: "🕌",
        title: "Blessed Jumu'ah",
        subtitle: "Al-Kahf & Salawat",
        description: "Friday is the master of all days. An ideal moment to share Surah Al-Kahf reminders and Salawat upon the Prophet ﷺ.",
        prompt: "Virtues of Jumu'ah: Surah Al-Kahf and Sending Blessings on Friday",
        badge: "Friday Special",
        accent: "from-emerald-900/60 to-teal-900/40",
        badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
      }
    : {
        icon: "🌙",
        title: "Daily Islamic Focus",
        subtitle: "Quran · Hadith · Dua",
        description: "No major Islamic occasion today. A perfect time to share a Quranic reflection, Hadith, or morning Dua with your audience.",
        prompt: "Daily Quranic Reflection: Guidance on Patience, Gratitude, and Compassion",
        badge: "Daily Focus",
        accent: "from-indigo-900/40 to-slate-900",
        badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/30"
      };

  const loadDashboardData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const data = await actions.fetch();
      let drafts = 0, scheduled = 0, published = 0, failed = 0;

      data.forEach((post) => {
        const s = (post.status || "").toLowerCase();
        if (s === "draft" || s === "generated") drafts++;
        else if (s === "scheduled") scheduled++;
        else if (s === "published" || s === "completed") published++;
        else if (s === "failed") failed++;
        else drafts++;
      });

      setMetrics({ draftsCount: drafts, scheduledCount: scheduled, publishedCount: published, failedCount: failed });

      const upcoming = data
        .filter((i) => i.status === "Scheduled" || (i.scheduledDate && new Date(i.scheduledDate) > new Date()))
        .sort((a, b) => new Date(a.scheduledDate || 0) - new Date(b.scheduledDate || 0))
        .slice(0, 4);

      setUpcomingContent(upcoming);

      const recent = [...data]
        .sort((a, b) => new Date(b.updatedAt || b.createdAt || 0) - new Date(a.updatedAt || a.createdAt || 0))
        .slice(0, 6);

      setRecentActivity(recent);
    } catch (err) {
      setError("Unable to load dashboard data. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [actions]);

  useEffect(() => { loadDashboardData(); }, [loadDashboardData]);

  const openWizard = () => {
    setWizardDate(new Date().toISOString());
    setIsWizardOpen(true);
  };

  // ---------- KPI CONFIG ----------
  const kpiCards = [
    {
      label: "Drafts",
      value: metrics.draftsCount,
      icon: FileText,
      color: "amber",
      desc: "Saved in buffer",
      gradient: "from-amber-500/20 to-amber-500/5",
      ring: "ring-amber-500/20"
    },
    {
      label: "Scheduled",
      value: metrics.scheduledCount,
      icon: Clock,
      color: "blue",
      desc: "Queued for release",
      gradient: "from-blue-500/20 to-blue-500/5",
      ring: "ring-blue-500/20"
    },
    {
      label: "Published",
      value: metrics.publishedCount,
      icon: CheckCircle2,
      color: "emerald",
      desc: "Broadcast live",
      gradient: "from-emerald-500/20 to-emerald-500/5",
      ring: "ring-emerald-500/20"
    },
    {
      label: "Failed",
      value: metrics.failedCount,
      icon: XCircle,
      color: "red",
      desc: "Needs attention",
      gradient: "from-red-500/20 to-red-500/5",
      ring: "ring-red-500/20"
    }
  ];

  const colorMap = {
    amber: { text: "text-amber-400", bg: "bg-amber-500/15", border: "border-amber-500/25", badge: "text-amber-300" },
    blue: { text: "text-blue-400", bg: "bg-blue-500/15", border: "border-blue-500/25", badge: "text-blue-300" },
    emerald: { text: "text-emerald-400", bg: "bg-emerald-500/15", border: "border-emerald-500/25", badge: "text-emerald-300" },
    red: { text: "text-red-400", bg: "bg-red-500/15", border: "border-red-500/25", badge: "text-red-300" }
  };

  // ---------- QUICK ACTIONS ----------
  const quickActions = [
    {
      id: "ai",
      icon: Sparkles,
      label: "Create AI Post",
      desc: "Auto-generate copy, hashtags & media",
      onClick: openWizard,
      color: "emerald",
      glow: "shadow-emerald-500/20",
      gradient: "from-emerald-600 to-teal-600",
      hoverBorder: "hover:border-emerald-500/60"
    },
    {
      id: "manual",
      icon: PenTool,
      label: "Manual Post",
      desc: "Write your own copy & upload media",
      onClick: openWizard,
      color: "blue",
      glow: "shadow-blue-500/20",
      gradient: "from-blue-600 to-indigo-600",
      hoverBorder: "hover:border-blue-500/60"
    },
    {
      id: "calendar",
      icon: CalendarIcon,
      label: "Open Calendar",
      desc: "Browse your Gregorian-Hijri board",
      link: ROUTES.CALENDAR,
      color: "purple",
      glow: "shadow-purple-500/20",
      gradient: "from-purple-600 to-violet-600",
      hoverBorder: "hover:border-purple-500/60"
    },
    {
      id: "drafts",
      icon: FileText,
      label: "View Drafts",
      desc: "Edit and finalize saved drafts",
      link: ROUTES.CALENDAR,
      color: "amber",
      glow: "shadow-amber-500/20",
      gradient: "from-amber-600 to-orange-600",
      hoverBorder: "hover:border-amber-500/60"
    }
  ];

  const actionColorMap = {
    emerald: "bg-emerald-500/15 border-emerald-500/25 text-emerald-300",
    blue: "bg-blue-500/15 border-blue-500/25 text-blue-300",
    purple: "bg-purple-500/15 border-purple-500/25 text-purple-300",
    amber: "bg-amber-500/15 border-amber-500/25 text-amber-300"
  };

  return (
    <div className="min-h-screen bg-[#070b12] text-slate-200">
      {/* Ambient Background Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-emerald-900/20 blur-[120px]" />
        <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full bg-indigo-900/15 blur-[100px]" />
        <div className="absolute bottom-0 left-1/2 w-[500px] h-[300px] rounded-full bg-teal-900/10 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* ═══════════════════════════════════════════
            SECTION 1 — HERO HEADER
        ═══════════════════════════════════════════ */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/90 via-slate-900/80 to-slate-800/60 border border-slate-700/50 shadow-2xl backdrop-blur-xl p-7 sm:p-9">
          {/* Decorative glow line */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-600/40 to-transparent" />

          {/* Background crescent watermark */}
          <div className="absolute right-6 top-1/2 -translate-y-1/2 text-[120px] opacity-[0.04] select-none pointer-events-none hidden md:block">
            ☽
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3">
              {/* Hijri badge row */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold rounded-full tracking-wide">
                  🌙 {hijri.fullString || "Islamic Calendar"}
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  {dayName} · {gregFormatted}
                </span>
              </div>

              {/* Main greeting */}
              <div>
                <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white leading-tight">
                  Assalamu{" "}
                  <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
                    Alaikum
                  </span>
                </h1>
                <p className="mt-2 text-sm text-slate-400 max-w-md">
                  Your Islamic Content Engine Command Center — create, schedule, and broadcast with purpose.
                </p>
              </div>
            </div>

            {/* Header CTA */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={openWizard}
                className="group relative px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 text-sm font-black shadow-xl shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] flex items-center gap-2 overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                <Sparkles className="w-4 h-4 fill-current relative z-10" />
                <span className="relative z-10">✨ Create AI Post</span>
              </button>
              <button
                type="button"
                onClick={loadDashboardData}
                title="Refresh"
                className="p-3 rounded-2xl bg-slate-800/60 border border-slate-700/50 text-slate-400 hover:text-white hover:bg-slate-700/60 transition-all duration-200 hover:scale-[1.05] active:scale-[0.95]"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-950/30 border border-red-500/30 text-red-300 text-sm backdrop-blur-sm">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* ═══════════════════════════════════════════
            SECTION 2 — TODAY'S ISLAMIC CONTEXT
        ═══════════════════════════════════════════ */}
        <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${islamicContext.accent} border border-slate-700/40 p-6 backdrop-blur-sm`}>
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/60 to-transparent pointer-events-none" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />

          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex gap-4 items-start">
              {/* Icon blob */}
              <div className="w-14 h-14 rounded-2xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-center text-2xl shrink-0 shadow-lg">
                {islamicContext.icon}
              </div>
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest rounded-full border ${islamicContext.badgeColor}`}>
                    {islamicContext.badge}
                  </span>
                </div>
                <h2 className="text-lg font-black text-white">{islamicContext.title}</h2>
                <p className="text-sm text-slate-400 leading-relaxed max-w-xl">{islamicContext.description}</p>
                <div className="mt-2 flex items-start gap-2 p-3 bg-slate-950/60 border border-slate-800/60 rounded-xl max-w-lg">
                  <span className="text-xs text-slate-500 shrink-0 mt-0.5">💡</span>
                  <span className="text-xs text-emerald-300/90 font-medium italic leading-relaxed">
                    "{islamicContext.prompt}"
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={openWizard}
              className="group shrink-0 px-5 py-3 rounded-2xl bg-slate-800/80 hover:bg-emerald-500/15 border border-slate-700/60 hover:border-emerald-500/50 text-sm font-bold text-slate-300 hover:text-emerald-300 transition-all duration-300 flex items-center gap-2 whitespace-nowrap active:scale-[0.97]"
            >
              <Sparkles className="w-4 h-4 group-hover:text-emerald-400 transition-colors" />
              Generate Today's Content
            </button>
          </div>
        </div>

        {/* ═══════════════════════════════════════════
            SECTION 3 — QUICK ACTIONS
        ═══════════════════════════════════════════ */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <h2 className="text-xs font-black uppercase tracking-widest text-slate-400">Quick Actions</h2>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {quickActions.map((action) => {
              const Icon = action.icon;
              const iconColorClass = actionColorMap[action.color];
              const inner = (
                <>
                  <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${iconColorClass} group-hover:scale-110 transition-all duration-300 shadow-md`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <h3 className="text-sm font-black text-white group-hover:text-slate-50 transition-colors">
                      {action.label}
                    </h3>
                    <p className="text-xs text-slate-500 leading-tight">{action.desc}</p>
                  </div>
                  <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-1 group-hover:translate-x-0">
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                </>
              );

              const baseClass = `relative group p-5 rounded-3xl bg-slate-900/60 border border-slate-800/60 ${action.hoverBorder} hover:bg-slate-800/50 transition-all duration-300 flex flex-col gap-4 text-left shadow-sm hover:shadow-lg active:scale-[0.97] cursor-pointer`;

              return action.link ? (
                <Link key={action.id} to={action.link} className={baseClass}>
                  {inner}
                </Link>
              ) : (
                <button key={action.id} type="button" onClick={action.onClick} className={baseClass}>
                  {inner}
                </button>
              );
            })}
          </div>
        </div>

        {/* ═══════════════════════════════════════════
            SECTION 4 — UPCOMING + RECENT (2-COL)
        ═══════════════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* UPCOMING SCHEDULED — 3 cols */}
          <div className="lg:col-span-3 rounded-3xl bg-slate-900/60 border border-slate-800/60 overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b border-slate-800/60 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-blue-500/15 border border-blue-500/25 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-blue-400" />
                </div>
                <h3 className="text-sm font-black text-white">Upcoming Schedule</h3>
              </div>
              <Link
                to={ROUTES.CALENDAR}
                className="flex items-center gap-1 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                View All <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-4">
              {loading ? (
                <div className="space-y-3">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="h-16 bg-slate-800/30 rounded-2xl animate-pulse" />
                  ))}
                </div>
              ) : upcomingContent.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 gap-3 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-slate-800/60 border border-slate-700/40 flex items-center justify-center text-2xl">
                    📭
                  </div>
                  <p className="text-sm font-semibold text-slate-400">No upcoming posts</p>
                  <p className="text-xs text-slate-600">Create a post and schedule it to see it here</p>
                  <button
                    type="button"
                    onClick={openWizard}
                    className="mt-1 px-4 py-2 text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl hover:bg-emerald-500/20 transition-colors"
                  >
                    + Create Post
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  {upcomingContent.map((item, idx) => (
                    <div
                      key={item._id}
                      className="group flex items-center gap-4 p-4 rounded-2xl bg-slate-950/40 border border-slate-800/40 hover:border-slate-700/60 hover:bg-slate-800/30 transition-all duration-200"
                    >
                      {/* Order number */}
                      <span className="w-6 h-6 rounded-lg bg-slate-800 border border-slate-700/60 text-xs font-black text-slate-500 flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>

                      {/* Content */}
                      <div className="flex-1 min-w-0 space-y-1">
                        <h4 className="text-sm font-bold text-white truncate">
                          {item.title || "Untitled Campaign"}
                        </h4>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-md border ${getPlatformStyle(item.platform)}`}>
                            {PLATFORM_EMOJI[item.platform?.toLowerCase()] || "📢"} {PLATFORM_LABELS[item.platform?.toLowerCase()] || item.platform || "Universal"}
                          </span>
                        </div>
                      </div>

                      {/* Time */}
                      <div className="text-right shrink-0">
                        <span className="text-xs font-mono font-bold text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-xl">
                          {item.scheduledDate
                            ? new Date(item.scheduledDate).toLocaleString("en-US", { weekday: "short", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })
                            : "Queued"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* RECENT ACTIVITY — 2 cols */}
          <div className="lg:col-span-2 rounded-3xl bg-slate-900/60 border border-slate-800/60 overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b border-slate-800/60 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center">
                  <Activity className="w-4 h-4 text-emerald-400" />
                </div>
                <h3 className="text-sm font-black text-white">Recent Activity</h3>
              </div>
              {/* Live indicator */}
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Live</span>
              </div>
            </div>

            <div className="p-4">
              {loading ? (
                <div className="space-y-3">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="h-12 bg-slate-800/30 rounded-xl animate-pulse" />
                  ))}
                </div>
              ) : recentActivity.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 gap-2 text-center">
                  <span className="text-3xl">📋</span>
                  <p className="text-sm font-semibold text-slate-500">No activity yet</p>
                  <p className="text-xs text-slate-600">Your content actions will appear here</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {recentActivity.map((item) => {
                    const ss = getStatusStyle(item.status || "Draft");
                    return (
                      <div
                        key={item._id}
                        className="flex items-center gap-3 p-3 rounded-2xl bg-slate-950/40 border border-slate-800/40 hover:border-slate-700/60 transition-all duration-200 group"
                      >
                        {/* Status dot */}
                        <div className={`w-2 h-2 rounded-full ${ss.dot} shrink-0 ring-2 ring-offset-1 ring-offset-slate-950 ${ss.dot.replace("bg-", "ring-")} opacity-80`} />

                        <div className="flex-1 min-w-0 space-y-0.5">
                          <p className="text-xs font-bold text-white truncate">
                            {item.title || "Untitled Post"}
                          </p>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-slate-500 font-medium">
                              {formatRelativeTime(item.updatedAt || item.createdAt)}
                            </span>
                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full border ${ss.bg} ${ss.text} ${ss.border}`}>
                              {item.status || "Draft"}
                            </span>
                          </div>
                        </div>

                        <span className={`text-[10px] font-bold px-2 py-1 rounded-lg border ${getPlatformStyle(item.platform)} shrink-0`}>
                          {PLATFORM_EMOJI[item.platform?.toLowerCase()] || "📢"}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════
            SECTION 5 — KPI METRICS STRIP
        ═══════════════════════════════════════════ */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {kpiCards.map(({ label, value, icon: Icon, color, desc, gradient, ring }) => {
            const c = colorMap[color];
            return (
              <div
                key={label}
                className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${gradient} border border-slate-800/60 p-5 shadow-sm hover:shadow-md hover:ring-1 ${ring} transition-all duration-300`}
              >
                <div className="absolute inset-0 bg-slate-900/70 pointer-events-none" />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <span className={`text-[11px] font-black uppercase tracking-widest ${c.badge}`}>{label}</span>
                    <p className="text-4xl font-black text-white font-mono tracking-tight leading-none">
                      {loading ? (
                        <span className="inline-block w-10 h-8 bg-slate-700/50 rounded-lg animate-pulse" />
                      ) : value}
                    </p>
                    <p className="text-[11px] text-slate-500 font-medium">{desc}</p>
                  </div>
                  <div className={`p-3 rounded-2xl border ${c.bg} ${c.border} shrink-0`}>
                    <Icon className={`h-5 w-5 ${c.text}`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* WIZARD MODAL */}
      <WizardModalContainer
        isOpen={isWizardOpen}
        onClose={() => setIsWizardOpen(false)}
        onSavePublishedSuccess={() => {
          setIsWizardOpen(false);
          loadDashboardData();
        }}
        initialDate={wizardDate}
      />
    </div>
  );
};