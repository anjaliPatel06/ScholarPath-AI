"use client";

import { AlertTriangle, Trash2, X } from "lucide-react";
import { useModalDialog } from "./useModalDialog";

export default function DeleteConfirmModal({
  scholarship,
  onClose,
  onConfirm,
}) {
  const isOpen = Boolean(scholarship);
  const dialogRef = useModalDialog(isOpen, onClose);

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: "any" }}
      aria-labelledby="delete-scholarship-title"
      className="m-auto w-[calc(100%-2rem)] max-w-md overflow-hidden rounded-[24px] border border-[#e6eae7] bg-white p-6 text-[#152728] shadow-2xl [&:modal]:overscroll-contain [&::backdrop]:overflow-hidden [&::backdrop]:overscroll-contain [&::backdrop]:bg-[#0b1718]/55 [&::backdrop]:backdrop-blur-[4px]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
          <AlertTriangle size={22} />
        </div>

        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close confirmation dialog"
          className="rounded-full p-2 text-[#8b9997] transition hover:bg-[#f7f8f6] hover:text-[#152728]"
        >
          <X size={17} />
        </button>
      </div>

      <h1
        id="delete-scholarship-title"
        className="mt-4 font-heading text-lg font-bold text-[#152728]"
      >
        Remove Scholarship?
      </h1>

      <p className="mt-2 text-xs leading-5 text-[#697a79]">
        You are about to remove{" "}
        <strong className="text-[#152728]">
          {scholarship?.name || "this scholarship"}
        </strong>{" "}
        ({scholarship?.id}). Students will no longer see this listing in search
        results.
      </p>

      <div className="mt-6 flex items-center justify-end gap-2.5">
        <button
          type="button"
          autoFocus
          onClick={() => dialogRef.current?.close()}
          className="rounded-full border border-[#e6eae7] px-5 py-2.5 text-xs font-semibold text-[#152728] transition hover:bg-[#f7f8f6]"
        >
          Keep Listing
        </button>

        <button
          type="button"
          onClick={() => {
            if (scholarship) {
              onConfirm(scholarship.id);
            }
          }}
          className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-rose-700"
        >
          <Trash2 size={14} />
          Delete Scholarship
        </button>
      </div>
    </dialog>
  );
}
