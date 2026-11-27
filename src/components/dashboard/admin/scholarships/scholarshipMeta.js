import {
  Building2,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Laptop,
  CheckCircle2,
  Clock3,
  FileEdit,
  XCircle,
} from "lucide-react";

export const categoryMeta = {
  Government: {
    badge: "bg-[#eaf2ff] text-[#355f96] border-[#d6e4fb]",
    icon: Landmark,
  },
  Private: {
    badge: "bg-[#f1edff] text-[#6d4cb6] border-[#e2dafc]",
    icon: Building2,
  },
  NGO: {
    badge: "bg-[#eaf5ed] text-[#278653] border-[#d3ebd9]",
    icon: HeartHandshake,
  },
  CSR: {
    badge: "bg-[#fff5d9] text-[#a47a13] border-[#f4e2a8]",
    icon: Laptop,
  },
};

export const statusMeta = {
  Active: {
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    dot: "bg-emerald-500",
    icon: CheckCircle2,
  },
  "Closing Soon": {
    badge: "bg-[#fff5d9] text-[#9a6b00] border-[#f4dc95]",
    dot: "bg-[#d5a928]",
    icon: Clock3,
  },
  Draft: {
    badge: "bg-slate-100 text-slate-700 border-slate-200",
    dot: "bg-slate-400",
    icon: FileEdit,
  },
  Closed: {
    badge: "bg-rose-50 text-rose-700 border-rose-200/80",
    dot: "bg-rose-500",
    icon: XCircle,
  },
};

export function CategoryIcon({ category, size = 20, strokeWidth = 1.8, className = "" }) {
  switch (category) {
    case "Government":
      return <Landmark size={size} strokeWidth={strokeWidth} className={className} />;
    case "Private":
      return <Building2 size={size} strokeWidth={strokeWidth} className={className} />;
    case "NGO":
      return <HeartHandshake size={size} strokeWidth={strokeWidth} className={className} />;
    case "CSR":
      return <Laptop size={size} strokeWidth={strokeWidth} className={className} />;
    default:
      return <GraduationCap size={size} strokeWidth={strokeWidth} className={className} />;
  }
}

export function StatusIcon({ status, size = 12, className = "" }) {
  switch (status) {
    case "Active":
      return <CheckCircle2 size={size} className={className} />;
    case "Closing Soon":
      return <Clock3 size={size} className={className} />;
    case "Closed":
      return <XCircle size={size} className={className} />;
    case "Draft":
    default:
      return <FileEdit size={size} className={className} />;
  }
}

export function formatDeadlineLabel(dateStr) {
  if (!dateStr) return "No deadline";
  const parts = dateStr.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateStr;

  const [year, month, day] = parts;
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function computeDaysLeft(dateStr, referenceTimestamp) {
  if (!dateStr || referenceTimestamp == null) return null;
  const parts = dateStr.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;

  const [year, month, day] = parts;
  const deadlineUtc = Date.UTC(year, month - 1, day);
  return Math.ceil((deadlineUtc - referenceTimestamp) / (1000 * 60 * 60 * 24));
}
