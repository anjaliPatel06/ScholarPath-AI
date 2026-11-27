import {
  Building2,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Laptop,
  ArrowUp,
  ArrowDown,
  ArrowUpDown,
} from "lucide-react";

export const DIALOG_SURFACE_CLASS =
  "m-auto overflow-hidden rounded-[26px] border border-[#e6eae7] bg-white p-0 text-[#152728] shadow-2xl [&:modal]:overscroll-contain [&::backdrop]:overflow-hidden [&::backdrop]:overscroll-contain [&::backdrop]:bg-[#0b1718]/55 [&::backdrop]:backdrop-blur-[4px]";

export const categoryBadgeStyles = {
  Government: "bg-[#eaf2ff] text-[#355f96] border-[#d6e4fb]",
  Private: "bg-[#f1edff] text-[#6d4cb6] border-[#e2dafc]",
  NGO: "bg-[#eaf5ed] text-[#278653] border-[#d3ebd9]",
  CSR: "bg-[#fff5d9] text-[#a47a13] border-[#f4e2a8]",
};

export function OrgTypeIcon({ type, size = 19, strokeWidth = 1.8, className = "" }) {
  switch (type) {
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

export function SortHeaderButton({ label, columnKey, sortConfig, onColumnSort }) {
  const isActive = sortConfig?.key === columnKey;
  const direction = isActive ? sortConfig.direction : null;

  return (
    <button
      type="button"
      onClick={() => onColumnSort(columnKey)}
      className="flex min-h-6 w-full items-center gap-1.5 px-4 py-3.5 text-left text-[11px] font-semibold uppercase tracking-wider text-[#697a79] transition hover:text-[#152728]"
    >
      <span>{label}</span>
      <span aria-hidden="true" className="text-[#9aa6a3]">
        {direction === "ascending" ? (
          <ArrowUp size={13} className="text-[#152728]" />
        ) : direction === "descending" ? (
          <ArrowDown size={13} className="text-[#152728]" />
        ) : (
          <ArrowUpDown size={13} />
        )}
      </span>
    </button>
  );
}

export function exportRowsToCsv(filename, headers, rows) {
  const escapeCell = (value) =>
    `"${String(value ?? "").replace(/"/g, '""')}"`;
  const csv = [
    headers.join(","),
    ...rows.map((row) => row.map(escapeCell).join(",")),
  ].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
