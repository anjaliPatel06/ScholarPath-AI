"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  Database,
  FileCheck2,
  Flag,
  ShieldCheck,
  Sparkles,
  UserRound,
  X,
  XCircle,
} from "lucide-react";
import { useModalDialog } from "../shared/useModalDialog";
import { DIALOG_SURFACE_CLASS } from "../shared/adminHelpers";

function TypeIcon({ type, size = 21 }) {
  if (type === "Student Document") return <FileCheck2 size={size} />;
  if (type === "Provider KYC") return <Building2 size={size} />;
  return <Database size={size} />;
}

function AuditBody({ item, onClose, onDecision }) {
  const [notes, setNotes] = useState(item.reviewerNotes || "");

  return (
    <div className="max-h-[72vh] space-y-5 overflow-y-auto p-6 sm:p-7">
      <div className="grid grid-cols-1 gap-3 rounded-2xl bg-[#f7f8f6] p-4 sm:grid-cols-3">
        <div>
          <p className="text-[11px] text-[#8b9997]">Submitted By</p>
          <p className="mt-1 flex items-center gap-1.5 text-xs font-bold text-[#152728]">
            <UserRound size={13} className="text-[#697a79]" />
            {item.submittedBy}
          </p>
        </div>
        <div>
          <p className="text-[11px] text-[#8b9997]">Linked Context</p>
          <p className="mt-1 text-xs font-bold text-[#152728]">
            {item.relatedProgram}
          </p>
        </div>
        <div>
          <p className="text-[11px] text-[#8b9997]">AI Confidence</p>
          <div className="mt-1 flex items-center gap-2">
            <span className="font-heading text-base font-bold text-[#152728]">
              {item.aiConfidence}%
            </span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#e3e8e4]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#152728] to-[#ffca43]"
                style={{ width: `${item.aiConfidence}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#8b9997]">
          AI Extraction & Verification Summary
        </h2>
        <p className="mt-1.5 rounded-xl border border-[#e6eae7] bg-[#fbfcfa] p-3.5 text-sm leading-6 text-[#435451]">
          {item.extractedSummary}
        </p>
      </div>

      <div>
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#8b9997]">
          Automated Signal Checks
        </h2>
        <div className="mt-2 flex flex-wrap gap-2">
          {item.checks.map((check) => {
            const isWarning =
              check.toLowerCase().includes("pending") ||
              check.toLowerCase().includes("missing") ||
              check.toLowerCase().includes("outdated") ||
              check.toLowerCase().includes("invalid") ||
              check.toLowerCase().includes("low") ||
              check.toLowerCase().includes("gap");
            return (
              <span
                key={check}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                  isWarning
                    ? "border-amber-200 bg-amber-50 text-amber-800"
                    : "border-emerald-200 bg-emerald-50 text-emerald-700"
                }`}
              >
                {isWarning ? (
                  <AlertTriangle size={12} />
                ) : (
                  <ShieldCheck size={12} />
                )}
                {check}
              </span>
            );
          })}
        </div>
      </div>

      <div>
        <label
          htmlFor="audit-reviewer-notes"
          className="mb-1.5 block text-xs font-semibold text-[#152728]"
        >
          Admin Reviewer Notes
        </label>
        <textarea
          id="audit-reviewer-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add audit remarks, re-upload instructions, or approval note..."
          className="w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] p-3.5 text-sm text-[#152728] outline-none transition focus:border-[#d6ad39] focus:ring-4 focus:ring-[#ffca43]/15"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#edf0ed] pt-4">
        <button
          type="button"
          onClick={onClose}
          className="rounded-full border border-[#e6eae7] px-4 py-2 text-xs font-semibold text-[#697a79] transition hover:bg-[#f7f8f6]"
        >
          Close
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onDecision(item.id, "Rejected", notes)}
            className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-700 transition hover:bg-rose-100"
          >
            <XCircle size={14} />
            Reject
          </button>

          <button
            type="button"
            onClick={() => onDecision(item.id, "Flagged", notes)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#f4dc95] bg-[#fff5d9] px-4 py-2 text-xs font-bold text-[#9a6b00] transition hover:bg-[#ffebb3]"
          >
            <Flag size={14} />
            Flag
          </button>

          <button
            type="button"
            onClick={() => onDecision(item.id, "Verified", notes)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#152728] px-5 py-2 text-xs font-bold text-[#ffca43] transition hover:bg-[#203c3d]"
          >
            <CheckCircle2 size={14} />
            Approve & Verify
          </button>
        </div>
      </div>
    </div>
  );
}

export default function VerificationAuditModal({ item, onClose, onDecision }) {
  const dialogRef = useModalDialog(Boolean(item), onClose);

  if (!item) {
    return (
      <dialog
        ref={dialogRef}
        {...{ closedby: "any" }}
        aria-labelledby="verification-audit-title"
        className={DIALOG_SURFACE_CLASS}
      >
        <h1
          id="verification-audit-title"
          className="absolute h-px w-px overflow-hidden whitespace-nowrap [clip-path:inset(50%)]"
        >
          Verification Audit
        </h1>
      </dialog>
    );
  }

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: "any" }}
      aria-labelledby="verification-audit-title"
      className={`w-[calc(100%-2rem)] max-w-2xl ${DIALOG_SURFACE_CLASS}`}
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-[#152728] via-[#102227] to-[#0f2028] px-6 py-6 text-white sm:px-7">
        <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#ffca43]/15 blur-2xl" />
        <div className="relative flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#ffca43]/15 text-[#ffca43]">
              <TypeIcon type={item.type} size={22} />
            </div>

            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ffca43]/30 bg-[#ffca43]/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#ffca43]">
                <Sparkles size={11} />
                {item.type.toUpperCase()} • {item.id}
              </span>
              <h1
                id="verification-audit-title"
                className="mt-2 font-heading text-xl font-bold leading-snug"
              >
                {item.subjectTitle}
              </h1>
              <p className="mt-1 text-xs text-white/65">
                Submitted on {item.submittedAt} • Priority: {item.priority}
              </p>
            </div>
          </div>

          <button
            type="button"
            autoFocus
            onClick={() => dialogRef.current?.close()}
            aria-label="Close audit modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 transition hover:bg-white/15 hover:text-[#ffca43]"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      <AuditBody
        key={item.id}
        item={item}
        onClose={() => dialogRef.current?.close()}
        onDecision={(id, nextStatus, notes) => {
          onDecision(id, nextStatus, notes);
          dialogRef.current?.close();
        }}
      />
    </dialog>
  );
}
