"use client";

import { useMemo, useRef, useState } from "react";
import { toast } from "react-hot-toast";
import { ShieldCheck } from "lucide-react";

import VaultHeader from "./VaultHeader";
import DocumentStats from "./DocumentStats";
import DocumentCategories from "./DocumentCategories";
import DocumentToolbar from "./DocumentToolbar";
import DocumentGrid from "./DocumentGrid";

import {
  initialDocuments,
  documentCategories,
} from "./documentData";

export default function DocumentVault() {
  const [documents, setDocuments] = useState(initialDocuments);
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeStatus, setActiveStatus] = useState("All");
  const [search, setSearch] = useState("");

  const uploadInputRef = useRef(null);

  const handleUpload = (documentId, file) => {
    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
    ];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Please upload only PDF, JPG or PNG files.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size must be less than 5 MB.");
      return;
    }

    const fileType = file.type.split("/")[1].toUpperCase();
    const fileSize =
      file.size < 1024 * 1024
        ? `${(file.size / 1024).toFixed(0)} KB`
        : `${(file.size / (1024 * 1024)).toFixed(1)} MB`;

    setDocuments((previous) =>
      previous.map((document) =>
        document.id === documentId
          ? {
              ...document,
              file,
              fileName: file.name,
              fileType,
              fileSize,
              uploadedOn: new Date().toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              }),
              status: "Under Review",
            }
          : document
      )
    );

    toast.success("Document added successfully.");
  };

  const handleRemove = (documentId) => {
    setDocuments((previous) =>
      previous.map((document) =>
        document.id === documentId
          ? {
              ...document,
              file: null,
              fileName: "",
              fileType: "",
              fileSize: "",
              uploadedOn: "",
              status: "Missing",
            }
          : document
      )
    );

    toast.success("Document removed.");
  };

  const filteredDocuments = useMemo(() => {
    return documents.filter((document) => {
      const matchesCategory =
        activeCategory === "All" ||
        document.category === activeCategory;

      const matchesStatus =
        activeStatus === "All" ||
        document.status === activeStatus;

      const matchesSearch =
        document.name.toLowerCase().includes(search.toLowerCase()) ||
        document.fileName.toLowerCase().includes(search.toLowerCase()) ||
        document.category.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesStatus && matchesSearch;
    });
  }, [documents, activeCategory, activeStatus, search]);

  return (
    <div className="space-y-8 pb-8">
      <VaultHeader
        onUploadClick={() => uploadInputRef.current?.click()}
      />

      <input
        ref={uploadInputRef}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];

          if (file) {
            const missingDocument = documents.find(
              (document) => document.status === "Missing"
            );

            if (missingDocument) {
              handleUpload(missingDocument.id, file);
            } else {
              toast("All listed document slots are already filled. Use Replace File on a document card.");
            }
          }

          event.target.value = "";
        }}
      />

      <section>
        <div className="mb-5">
          <h2 className="font-heading text-xl font-bold text-[#152728]">
            Vault Overview
          </h2>
          <p className="mt-1 text-sm text-[#697a79]">
            Stay organized and keep track of your document verification.
          </p>
        </div>

        <DocumentStats documents={documents} />
      </section>

      <section className="space-y-5">
        <div>
          <h2 className="font-heading text-xl font-bold text-[#152728]">
            Browse by Category
          </h2>
          <p className="mt-1 text-sm text-[#697a79]">
            Find your documents quickly with organized categories.
          </p>
        </div>

        <DocumentCategories
          categories={documentCategories}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          documents={documents}
        />
      </section>

      <section className="space-y-5">
        <DocumentToolbar
          search={search}
          setSearch={setSearch}
          activeStatus={activeStatus}
          setActiveStatus={setActiveStatus}
        />

        <DocumentGrid
          documents={filteredDocuments}
          onUpload={handleUpload}
          onRemove={handleRemove}
        />
      </section>

      <div className="flex flex-col gap-3 rounded-2xl border border-[#e6eae7] bg-white p-5 sm:flex-row sm:items-center">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fff7df] text-[#a47b0c]">
          <ShieldCheck size={21} />
        </div>

        <div>
          <h3 className="text-sm font-bold text-[#152728]">
            Keep your documents up to date
          </h3>
          <p className="mt-1 text-xs leading-5 text-[#697a79]">
            Make sure your documents are clear, valid and up to date before
            submitting scholarship applications.
          </p>
        </div>
      </div>

      <p className="text-center text-xs text-[#8b9997]">
        Sample document records are displayed for UI preview.
      </p>
    </div>
  );
}