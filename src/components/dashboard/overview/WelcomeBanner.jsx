
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export default function WelcomeBanner({ name = "Student" }) {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#152728] via-[#102227] to-[#16282b] p-6 text-white sm:p-8">
      <div className="absolute -right-10 -top-16 h-56 w-56 rounded-full border-[35px] border-white/[0.04]" />
      <div className="absolute -bottom-24 right-36 h-48 w-48 rounded-full bg-[#ffca43]/10 blur-3xl" />

      <div className="relative z-10 max-w-2xl">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#ffca43]/30 bg-[#ffca43]/10 px-3 py-1.5 text-xs font-medium text-[#ffca43]">
          <Sparkles size={14} />
          Your scholarship journey starts here
        </div>

        <h1 className="font-heading text-2xl font-bold sm:text-3xl">
          Welcome back, {name}!
        </h1>

        <p className="mt-3 max-w-xl text-sm leading-6 text-white/65">
          Your future deserves every opportunity. Explore scholarships,
          check your eligibility and take the next step towards your goals.
        </p>

        <Link
          href="/dashboard/scholarships"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#ffca43] px-5 py-3 text-sm font-bold text-[#152728] transition hover:-translate-y-0.5 hover:bg-[#f5b91e]"
        >
          Explore Scholarships
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
