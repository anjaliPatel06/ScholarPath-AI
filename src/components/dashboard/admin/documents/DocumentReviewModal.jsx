"use client";

import { useState } from "react";
import {
  CheckCircle2,
  FileImage,
  FileText,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  UserRound,
  X,
  XCircle,
} from "lucide-react";
import { useModalDialog } from "../shared/useModalDialog";
import { DIALOG_SURFACE_CLASS } from "../shared/adminHelpers";

const quickNotes = [
  "Verified against official seal and student profile.",
  "Blurry scan / low DPI — please upload a clearer copy.",
  "Name or date mismatch with application form.",
  "Missing issuing authority stamp or QR code.",
];

function ReviewModalBody({ doc, onClose, onDecision }) {
  const [note, setNote] = useState(doc.reviewerNote || "");

  return (
    <div className="max-h-[72vh] space-y-5 overflow-y-auto p-6 sm:p-7">
      {/* Simulated Document Preview */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#e6eae7] bg-[#f7f8f6] p-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#152728] text-[#ffca43]">
            {doc.fileType === "PDF" ? (
              <FileText size={22} />
            ) : (
              <FileImage size={22} />
            )}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-[#152728]">
              {doc.fileName}
            </p>
            <p className="mt-0.5 text-xs text-[#697a79]">
              {doc.fileType} • {doc.fileSize} • Uploaded {doc.uploadedOn}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 shadow-xs">
          <ShieldCheck
            size={16}
            className={
              doc.aiMatchScore >= 85 ? "text-emerald-600" : "text-[#a47a13]"
            }
          />
          <div>
            <p className="text-[10px] font-medium text-[#8b9997]">
              AI Readability
            </p>
            <p className="font-heading text-sm font-bold text-[#152728]">
              {doc.aiMatchScore}%
            </p>
          </div>
        </div>
      </div>

      {/* Metadata */}
      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-[#e6eae7] bg-white p-4 sm:grid-cols-3">
        <div>
          <p className="text-[11px] text-[#8b9997]">Student</p>
          <p className="mt-1 flex items-center gap-1.5 text-xs font-bold text-[#152728]">
            <UserRound size={13} className="text-[#697a79]" />
            {doc.studentName}
          </p>
          <p className="mt-0.5 truncate text-[11px] text-[#8b9997]">
            {doc.studentEmail}
          </p>
        </div>
        <div>
          <p className="text-[11px] text-[#8b9997]">Application ID</p>
          <p className="mt-1 text-xs font-bold text-[#152728]">
            {doc.applicationId}
          </p>
          <p className="mt-0.5 text-[11px] text-[#697a79]">
            Category: {doc.category}
          </p>
        </div>
        <div>
          <p className="text-[11px] text-[#8b9997]">Target Scholarship</p>
          <p className="mt-1 text-xs font-bold text-[#152728]">
            {doc.scholarshipName}
          </p>
        </div>
      </div>

      {/* Quick templates */}
      <div>
        <p className="mb-2 text-xs font-semibold text-[#152728]">
          Quick Review Remarks
        </p>
        <div className="flex flex-wrap gap-1.5">
          {quickNotes.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setNote(preset)}
              className="rounded-full border border-[#e6eae7] bg-[#fafcfb] px-3 py-1 text-[11px] font-medium text-[#435451] transition hover:border-[#ffca43] hover:bg-[#fff7df]"
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label
          htmlFor="doc-review-note"
          className="mb-1.5 block text-xs font-semibold text-[#152728]"
        >
          Reviewer Note (visible to student if re-upload requested)
        </label>
        <textarea
          id="doc-review-note"
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Add verification remarks or re-upload guidance..."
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
            onClick={() => onDecision(doc.id, "Rejected", note)}
            className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-700 transition hover:bg-rose-100"
          >
            <XCircle size={14} />
            Reject
          </button>

          <button
            type="button"
            onClick={() => onDecision(doc.id, "Needs Re-upload", note)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#f4dc95] bg-[#fff5d9] px-4 py-2 text-xs font-bold text-[#9a6b00] transition hover:bg-[#ffebb3]"
          >
            <RefreshCw size={14} />
            Request Re-upload
          </button>

          <button
            type="button"
            onClick={() => onDecision(doc.id, "Verified", note)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#152728] px-5 py-2 text-xs font-bold text-[#ffca43] transition hover:bg-[#203c3d]"
          >
            <CheckCircle2 size={14} />
            Verify Document
          </button>
        </div>
      </div>
    </div>
  );
}

export default function DocumentReviewModal({ doc, onClose, onDecision }) {
  const dialogRef = useModalDialog(Boolean(doc), onClose);

  if (!doc) {
    return (
      <dialog
        ref={dialogRef}
        {...{ closedby: "any" }}
        aria-labelledby="doc-review-modal-title"
        className={DIALOG_SURFACE_CLASS}
      >
        <h1
          id="doc-review-modal-title"
          className="absolute h-px w-px overflow-hidden whitespace-nowrap [clip-path:inset(50%)]"
        >
          Document Review
        </h1>
      </dialog>
    );
  }

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: "any" }}
      aria-labelledby="doc-review-modal-title"
      className={`w-[calc(100%-2rem)] max-w-2xl ${DIALOG_SURFACE_CLASS}`}
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-[#152728] via-[#102227] to-[#0f2028] px-6 py-6 text-white sm:px-7">
        <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#ffca43]/15 blur-2xl" />
        <div className="relative flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ffca43]/30 bg-[#ffca43]/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#ffca43]">
              <Sparkles size={11} />
              {doc.id} • {doc.category.toUpperCase()}
            </span>
            <h1
              id="doc-review-modal-title"
              className="mt-2 font-heading text-xl font-bold sm:text-2xl"
            >
              {doc.documentName}
            </h1>
            <p className="mt-1 text-xs text-white/70">
              Submitted by {doc.studentName} for {doc.scholarshipName}
            </p>
          </div>

          <button
            type="button"
            autoFocus
            onClick={() => dialogRef.current?.close()}
            aria-label="Close document review modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 transition hover:bg-white/15 hover:text-[#ffca43]"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      <ReviewModalBody
        key={doc.id}
        doc={doc}
        onClose={() => dialogRef.current?.close()}
        onDecision={(id, nextStatus, note) => {
          onDecision(id, nextStatus, note);
          dialogRef.current?.close();
        }}
      />
    </dialog>
  );
}
