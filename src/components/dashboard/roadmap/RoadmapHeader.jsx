
import {
  Sparkles,
  Map,
  Flag,
  CalendarCheck,
} from "lucide-react";

export default function RoadmapHeader() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#152728] via-[#102227] to-[#16282b] p-6 text-white sm:p-8">
      <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full border-[40px] border-white/[0.04]" />
      <div className="absolute -bottom-20 right-40 h-48 w-48 rounded-full bg-[#ffca43]/10 blur-3xl" />

      <div className="relative z-10">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#ffca43]/30 bg-[#ffca43]/10 px-3 py-1.5 text-xs font-medium text-[#ffca43]">
          <Sparkles size={14} />
          Your Personalized Journey
        </div>

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h1 className="font-heading text-2xl font-bold sm:text-3xl">
              Your Scholarship Roadmap
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-white/65">
              Every big achievement starts with a clear plan. Follow your
              personalized steps and move closer to your scholarship goals.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.07] px-4 py-3">
              <Map size={18} className="text-[#ffca43]" />
              <span className="text-xs text-white/75">5 Milestones</span>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.07] px-4 py-3">
              <Flag size={18} className="text-[#ffca43]" />
              <span className="text-xs text-white/75">Your Journey</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
