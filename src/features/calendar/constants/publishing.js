import { FileText, Sparkles, CalendarClock, LoaderCircle, CheckCircle2, CircleAlert } from "lucide-react";
import { CONTENT_STATUS, PUBLISH_STATUS } from "@/constants/content";

export const STATUS_META = {
  [CONTENT_STATUS.DRAFT]: {
    label: "Draft",
    bg: "bg-slate-500/10",
    border: "border-slate-500/20",
    text: "text-slate-400",
    colorClass: "bg-slate-500/10 text-slate-400 border-slate-500/20",
    icon: FileText,
  },
  [CONTENT_STATUS.GENERATED]: {
    label: "Generated",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    text: "text-emerald-400",
    colorClass: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    icon: Sparkles,
  },
  [CONTENT_STATUS.SCHEDULED]: {
    label: "Scheduled",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    text: "text-amber-400",
    colorClass: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    icon: CalendarClock,
  },
  [PUBLISH_STATUS.IDLE]: {
    label: "Idle",
    bg: "bg-slate-500/10",
    border: "border-slate-500/20",
    text: "text-slate-400",
    colorClass: "bg-slate-500/10 text-slate-400 border-slate-500/20",
    icon: FileText,
  },
  [PUBLISH_STATUS.PUBLISHING]: {
    label: "Publishing",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    text: "text-blue-400",
    colorClass: "bg-blue-500/10 text-blue-400 border-blue-500/20 animate-pulse",
    icon: LoaderCircle,
  },
  [PUBLISH_STATUS.PUBLISHED]: {
    label: "Published",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    text: "text-emerald-400",
    colorClass: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    icon: CheckCircle2,
  },
  [PUBLISH_STATUS.FAILED]: {
    label: "Failed",
    bg: "bg-red-500/10",
    border: "border-red-500/20",
    text: "text-red-400",
    colorClass: "bg-red-500/10 text-red-400 border-red-500/20",
    icon: CircleAlert,
  },
};
