import { FileCheck2, Sparkles, ArrowUpRight } from "lucide-react";

export default function ApplicationsHeader() {
  return (
    <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#152728] via-[#102227] to-[#0f2028] p-6 text-white shadow-xl shadow-[#152728]/10 sm:p-8 lg:p-10">
      <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-5 -top-14 h-52 w-52 rounded-full border border-[#ffca43]/15" />
      <div className="pointer-events-none absolute -bottom-28 right-1/3 h-64 w-64 rounded-full bg-[#ffca43]/5 blur-3xl" />

      <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#ffca43]/25 bg-[#ffca43]/10 px-3.5 py-2 text-xs font-semibold tracking-wide text-[#ffca43]">
            <Sparkles size={14} />
            YOUR SCHOLARSHIP JOURNEY
          </div>

          <h1 className="font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
            Every application,
            <br />
            <span className="text-[#ffca43]">one step closer.</span>
          </h1>

          <p className="mt-4 max-w-lg text-sm leading-7 text-white/65 sm:text-base">
            Keep track of your scholarship applications, monitor their progress
            and stay updated on every important milestone.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm text-white">
              <FileCheck2 size={17} className="text-[#ffca43]" />
              Application tracker
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-white/15 px-4 py-3 text-sm text-white/75">
              Stay on top of deadlines
              <ArrowUpRight size={15} />
            </div>
          </div>
        </div>

        <div className="hidden shrink-0 lg:block">
          <div className="flex h-44 w-44 items-center justify-center rounded-full border border-[#ffca43]/20 bg-white/[0.04]">
            <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full border border-white/10 bg-white/[0.06]">
              <FileCheck2 size={34} className="text-[#ffca43]" />
              <span className="mt-3 text-xs font-medium text-white/60">
                YOUR JOURNEY
              </span>
              <span className="mt-1 text-lg font-bold text-white">
                In Progress
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}