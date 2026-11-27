
import { Sparkles, SlidersHorizontal } from "lucide-react";

export default function ScholarshipHeader({ total }) {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#152728] via-[#102227] to-[#16282b] p-6 text-white sm:p-8">
      <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border-[40px] border-white/[0.04]" />
      <div className="absolute -bottom-20 right-40 h-48 w-48 rounded-full bg-[#ffca43]/10 blur-3xl" />

      <div className="relative z-10">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#ffca43]/30 bg-[#ffca43]/10 px-3 py-1.5 text-xs font-medium text-[#ffca43]">
          <Sparkles size={14} />
          AI-powered scholarship discovery
        </div>

        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-heading text-2xl font-bold sm:text-3xl">
              Find Your Opportunity
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/65">
              Discover scholarships that match your academic profile,
              financial background and career aspirations.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] px-4 py-3">
            <div className="rounded-xl bg-[#ffca43] p-2 text-[#152728]">
              <SlidersHorizontal size={19} />
            </div>
            <div>
              <p className="text-xl font-bold">{total}</p>
              <p className="text-[11px] text-white/60">
                Opportunities listed
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
