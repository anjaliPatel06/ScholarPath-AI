import Link from "next/link";
import {
  Sparkles,
  ArrowUpRight,
  Plus,
  FileCheck2,
} from "lucide-react";

export default function AdminHeader() {
  return (
    <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#152728] via-[#102227] to-[#0f2028] p-6 text-white shadow-xl shadow-[#152728]/10 sm:p-8 lg:p-9">
      <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-5 -top-14 h-52 w-52 rounded-full border border-[#ffca43]/20" />
      <div className="pointer-events-none absolute -bottom-28 right-1/3 h-64 w-64 rounded-full bg-[#ffca43]/5 blur-3xl" />

      <div className="relative z-10 flex flex-col justify-between gap-7 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#ffca43]/25 bg-[#ffca43]/10 px-3.5 py-2 text-xs font-semibold tracking-wide text-[#ffca43]">
            <Sparkles size={14} />
            ADMIN CONTROL CENTER
          </div>

          <h1 className="font-heading text-3xl font-bold leading-tight sm:text-4xl">
            Welcome back, <span className="text-[#ffca43]">Administrator.</span>
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
            Here's what's happening across ScholarPath AI. Monitor scholarship
            activity, review applications and keep everything running smoothly.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/dashboard/admin/scholarships"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ffca43] px-5 py-3 text-sm font-bold text-[#152728] transition hover:-translate-y-0.5 hover:bg-[#ffd66c]"
          >
            <Plus size={17} />
            Add Scholarship
          </Link>

          <Link
            href="/dashboard/admin/document-review"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            <FileCheck2 size={16} />
            Review Documents
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}