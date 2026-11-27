
import {
  Trophy,
  TrendingUp,
  Target,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

export default function ScoreOverview({ score = 86 }) {
  const safeScore = Math.min(100, Math.max(0, score));

  return (
    <section className="grid grid-cols-1 gap-5 lg:grid-cols-[1.15fr_1fr]">
      <div className="relative overflow-hidden rounded-2xl border border-[#e6eae7] bg-white p-6 shadow-sm sm:p-7">
        <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#fff5d9] blur-3xl" />

        <div className="relative flex flex-col items-center gap-6 sm:flex-row">
          <div
            className="relative flex h-48 w-48 shrink-0 items-center justify-center rounded-full"
            style={{
              background: `conic-gradient(#d6ad39 ${safeScore * 3.6}deg, #edf0eb ${safeScore * 3.6}deg)`,
            }}
          >
            <div className="flex h-40 w-40 flex-col items-center justify-center rounded-full bg-white shadow-inner">
              <Trophy size={22} className="mb-2 text-[#bd9226]" />
              <div className="flex items-baseline">
                <span className="font-heading text-5xl font-bold tracking-tight text-[#152728]">
                  {safeScore}
                </span>
                <span className="ml-1 text-sm font-semibold text-[#697a79]">
                  /100
                </span>
              </div>
              <span className="mt-1 text-xs font-medium text-[#697a79]">
                Overall Score
              </span>
            </div>
          </div>

          <div className="flex-1 text-center sm:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf5ed] px-3 py-1.5 text-xs font-bold text-[#278653]">
              <Sparkles size={13} />
              Strong Potential
            </span>

            <h2 className="mt-4 font-heading text-xl font-bold text-[#152728]">
              You're on the right track!
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#697a79]">
              Your current profile shows promising scholarship potential.
              Focus on the suggested improvements to strengthen your profile.
            </p>

            <p className="mt-4 text-xs text-[#8a9995]">
              Based on your available profile information
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#e6eae7] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-[#fff5d9] p-3 text-[#a47a13]">
              <Target size={21} />
            </div>
            <ArrowUpRight size={17} className="text-[#a0aaa6]" />
          </div>
          <p className="mt-5 text-2xl font-bold text-[#152728]">12</p>
          <p className="mt-1 text-xs text-[#697a79]">
            Potential Matches
          </p>
        </div>

        <div className="rounded-2xl border border-[#e6eae7] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-[#eaf5ed] p-3 text-[#278653]">
              <TrendingUp size={21} />
            </div>
            <ArrowUpRight size={17} className="text-[#a0aaa6]" />
          </div>
          <p className="mt-5 text-2xl font-bold text-[#152728]">4</p>
          <p className="mt-1 text-xs text-[#697a79]">
            Strong Score Areas
          </p>
        </div>

        <div className="rounded-2xl border border-[#e6eae7] bg-white p-5 shadow-sm sm:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-[#152728]">
                Profile Strength
              </p>
              <p className="mt-1 text-xs text-[#697a79]">
                Overall profile completeness
              </p>
            </div>
            <span className="text-lg font-bold text-[#152728]">80%</span>
          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#edf0eb]">
            <div className="h-full w-[80%] rounded-full bg-[#d6ad39]" />
          </div>
        </div>
      </div>
    </section>
  );
}
