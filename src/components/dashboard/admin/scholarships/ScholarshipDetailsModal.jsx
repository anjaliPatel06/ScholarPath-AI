"use client";

import {
  BadgeCheck,
  CalendarDays,
  GraduationCap,
  Pencil,
  ShieldCheck,
  Star,
  Users,
  X,
} from "lucide-react";
import { useModalDialog } from "./useModalDialog";
import {
  categoryMeta,
  CategoryIcon,
  formatDeadlineLabel,
  statusMeta,
  StatusIcon,
} from "./scholarshipMeta";

export default function ScholarshipDetailsModal({
  scholarship,
  onClose,
  onEdit,
}) {
  const isOpen = Boolean(scholarship);
  const dialogRef = useModalDialog(isOpen, onClose);

  if (!scholarship) {
    return (
      <dialog
        ref={dialogRef}
        {...{ closedby: "any" }}
        aria-labelledby="scholarship-detail-title"
        className="[&:modal]:overscroll-contain [&::backdrop]:overflow-hidden [&::backdrop]:overscroll-contain"
      >
        <h1
          id="scholarship-detail-title"
          className="absolute h-px w-px overflow-hidden whitespace-nowrap [clip-path:inset(50%)]"
        >
          Scholarship Details
        </h1>
      </dialog>
    );
  }

  const categoryStyle =
    categoryMeta[scholarship.category]?.badge ||
    "bg-[#f3f5f2] text-[#697a79] border-[#e6eae7]";
  const statusInfo = statusMeta[scholarship.status] || statusMeta.Draft;

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: "any" }}
      aria-labelledby="scholarship-detail-title"
      className="m-auto w-[calc(100%-2rem)] max-w-xl overflow-hidden rounded-[26px] border border-[#e6eae7] bg-white p-0 text-[#152728] shadow-2xl [&:modal]:overscroll-contain [&::backdrop]:overflow-hidden [&::backdrop]:overscroll-contain [&::backdrop]:bg-[#0b1718]/55 [&::backdrop]:backdrop-blur-[4px]"
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-[#152728] via-[#102227] to-[#0f2028] px-6 py-6 text-white sm:px-7">
        <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#ffca43]/15 blur-2xl" />

        <div className="relative flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#ffca43]/15 text-[#ffca43]">
              <CategoryIcon category={scholarship.category} size={23} />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold tracking-wider text-white/60">
                  {scholarship.id}
                </span>
                {scholarship.verified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                    <BadgeCheck size={12} />
                    Verified
                  </span>
                )}
                {scholarship.featured && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#ffca43]/20 px-2 py-0.5 text-[10px] font-semibold text-[#ffca43]">
                    <Star size={11} fill="currentColor" />
                    Featured
                  </span>
                )}
              </div>

              <h1
                id="scholarship-detail-title"
                className="mt-1.5 font-heading text-xl font-bold leading-snug sm:text-2xl"
              >
                {scholarship.name}
              </h1>
              <p className="mt-1 text-xs text-white/70">
                {scholarship.provider}
              </p>
            </div>
          </div>

          <button
            type="button"
            autoFocus
            onClick={() => dialogRef.current?.close()}
            aria-label="Close scholarship details"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 transition hover:bg-white/15 hover:text-[#ffca43]"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      <div className="space-y-5 p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex rounded-full border px-3 py-1 text-xs font-bold ${categoryStyle}`}
          >
            {scholarship.category}
          </span>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${statusInfo.badge}`}
          >
            <StatusIcon status={scholarship.status} size={13} />
            {scholarship.status}
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e6eae7] bg-[#f7f8f6] px-3 py-1 text-xs font-medium text-[#697a79]">
            <GraduationCap size={13} />
            {scholarship.level}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3 rounded-2xl bg-[#f7f8f6] p-4">
          <div>
            <p className="text-[11px] text-[#8b9997]">Award</p>
            <p className="mt-1 font-heading text-base font-bold text-[#152728]">
              {scholarship.amount}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#8b9997]">Deadline</p>
            <p className="mt-1 flex items-center gap-1 text-xs font-bold text-[#152728]">
              <CalendarDays size={13} className="text-[#a47a13]" />
              {formatDeadlineLabel(scholarship.deadline)}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#8b9997]">Applicants</p>
            <p className="mt-1 flex items-center gap-1 font-heading text-base font-bold text-[#152728]">
              <Users size={14} className="text-[#697a79]" />
              {scholarship.applicants.toLocaleString("en-IN")}
            </p>
          </div>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#8b9997]">
            Program Overview
          </h2>
          <p className="mt-1.5 text-sm leading-6 text-[#435451]">
            {scholarship.description}
          </p>
        </div>

        <div className="rounded-xl border border-[#e6eae7] bg-[#fbfcfa] p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-[#152728]">
            <ShieldCheck size={15} className="text-[#a47a13]" />
            Eligibility Summary
          </div>
          <p className="mt-1.5 text-xs leading-5 text-[#697a79]">
            {scholarship.eligibilitySummary}
          </p>
        </div>

        {scholarship.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {scholarship.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-[#e6eae7] bg-white px-2.5 py-1 text-[11px] font-medium text-[#697a79]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between border-t border-[#edf0ed] pt-4">
          <span className="text-[11px] text-[#8b9997]">
            Last updated: {scholarship.updatedAt}
          </span>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="rounded-full border border-[#e6eae7] px-4 py-2 text-xs font-semibold text-[#697a79] transition hover:bg-[#f7f8f6] hover:text-[#152728]"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                dialogRef.current?.close();
                onEdit(scholarship);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#152728] px-5 py-2 text-xs font-bold text-[#ffca43] transition hover:bg-[#203c3d]"
            >
              <Pencil size={13} />
              Edit Scholarship
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
