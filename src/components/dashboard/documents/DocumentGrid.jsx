import {
  FileText,
  FileImage,
  FileCheck2,
  UploadCloud,
  MoreVertical,
  CalendarDays,
  HardDrive,
  ShieldCheck,
  Clock3,
  AlertCircle,
  Download,
  Trash2,
} from "lucide-react";

const statusConfig = {
  Verified: {
    icon: ShieldCheck,
    style: "border-emerald-100 bg-emerald-50 text-emerald-700",
  },
  "Under Review": {
    icon: Clock3,
    style: "border-amber-100 bg-amber-50 text-amber-700",
  },
  Missing: {
    icon: AlertCircle,
    style: "border-rose-100 bg-rose-50 text-rose-700",
  },
};

function formatFileSize(bytes) {
  if (!bytes) return "";
  return bytes < 1024 * 1024
    ? `${(bytes / 1024).toFixed(0)} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function DocumentCard({ document, onUpload, onRemove }) {
  const status = statusConfig[document.status] || statusConfig.Missing;
  const StatusIcon = status.icon;
  const isImage = ["JPG", "JPEG", "PNG"].includes(document.fileType);
  const FileIcon = isImage ? FileImage : FileText;
  const inputId = `upload-${document.id}`;

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (file) onUpload(document.id, file);
    event.target.value = "";
  };

  const handleDownload = () => {
    if (!document.file) return;

    const url = URL.createObjectURL(document.file);
    const link = window.document.createElement("a");
    link.href = url;
    link.download = document.file.name;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <article className="group rounded-2xl border border-[#e6eae7] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#ffca43]/70 hover:shadow-xl hover:shadow-[#152728]/[0.05]">
      <div className="flex items-start justify-between gap-3">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
            document.status === "Missing"
              ? "bg-rose-50 text-rose-600"
              : "bg-[#152728] text-[#ffca43]"
          }`}
        >
          {document.status === "Missing" ? (
            <UploadCloud size={22} />
          ) : (
            <FileIcon size={22} />
          )}
        </div>

        <div className="flex items-center gap-2">
          {document.required && (
            <span className="rounded-md bg-[#f4f6f4] px-2 py-1 text-[10px] font-semibold text-[#697a79]">
              REQUIRED
            </span>
          )}

          {document.file && (
            <button
              type="button"
              onClick={() => onRemove(document.id)}
              title="Remove document"
              className="rounded-lg p-2 text-[#9aa6a3] transition hover:bg-rose-50 hover:text-rose-600"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="mt-5">
        <h3 className="font-heading text-base font-bold text-[#152728]">
          {document.name}
        </h3>
        <p className="mt-1 min-h-5 text-xs text-[#8b9997]">
          {document.description}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-semibold ${status.style}`}
        >
          <StatusIcon size={13} />
          {document.status}
        </span>

        {document.fileType && (
          <span className="rounded-full bg-[#f3f5f3] px-2.5 py-1.5 text-[11px] font-semibold text-[#697a79]">
            {document.fileType}
          </span>
        )}
      </div>

      {document.fileName ? (
        <div className="mt-4 rounded-xl bg-[#f7f8f6] p-3">
          <div className="flex items-center gap-2">
            <FileCheck2 size={17} className="shrink-0 text-[#152728]" />
            <p className="min-w-0 flex-1 truncate text-xs font-semibold text-[#152728]">
              {document.fileName}
            </p>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-[#8b9997]">
            <span className="flex items-center gap-1">
              <HardDrive size={12} />
              {document.fileSize}
            </span>
            {document.uploadedOn && (
              <span className="flex items-center gap-1">
                <CalendarDays size={12} />
                {document.uploadedOn}
              </span>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-4 rounded-xl border border-dashed border-rose-200 bg-rose-50/50 p-3">
          <p className="text-xs font-medium text-rose-700">
            This document hasn't been uploaded yet.
          </p>
        </div>
      )}

      <div className="mt-5 flex items-center gap-2 border-t border-[#edf0ed] pt-4">
        <input
          id={inputId}
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          className="hidden"
          onChange={handleFileChange}
        />

        <label
          htmlFor={inputId}
          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#152728] px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-[#203a39]"
        >
          <UploadCloud size={15} />
          {document.fileName ? "Replace File" : "Upload File"}
        </label>

        {document.file && (
          <button
            type="button"
            onClick={handleDownload}
            title="Download uploaded file"
            className="rounded-xl border border-[#e6eae7] p-2.5 text-[#152728] transition hover:border-[#ffca43] hover:bg-[#fffaf0]"
          >
            <Download size={16} />
          </button>
        )}
      </div>
    </article>
  );
}

export default function DocumentGrid({ documents, onUpload, onRemove }) {
  if (documents.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#d9e0dc] bg-white px-5 py-14 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f1f4f1] text-[#152728]">
          <FileText size={25} />
        </div>

        <h3 className="mt-4 font-heading text-lg font-bold text-[#152728]">
          No documents found
        </h3>

        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#697a79]">
          Try changing your search or filter to find your documents.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {documents.map((document) => (
        <DocumentCard
          key={document.id}
          document={document}
          onUpload={onUpload}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
}