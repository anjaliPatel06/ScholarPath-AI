
import { ArrowRight, Sparkles, CheckCircle2, ShieldCheck } from "lucide-react";

export default function CTASection() {
  return (
    <section id="how-it-works" className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[22px] bg-gradient-to-br from-[#152728] via-[#102227] to-[#0f2028] px-5 py-16 text-center shadow-[0_15px_50px_rgba(15,32,40,0.12)] sm:rounded-[26px] sm:px-10 sm:py-20 lg:px-20 lg:py-24">

        {/* Decorative Gradient Effects */}
        <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#ffca43]/[0.07] blur-[90px]" />

        <div className="pointer-events-none absolute -bottom-40 -right-20 h-80 w-80 rounded-full bg-[#22a58b]/[0.12] blur-[100px]" />

        {/* Content */}
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">

          {/* Badge */}
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#ffca43]/40 bg-white/[0.05] px-4 py-2 text-xs font-medium text-[#ffca43]">
            <Sparkles size={13} />
            Your Future Starts Here
          </span>

          {/* Heading */}
          <h2 className="font-heading text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-[48px]">
            Your Dream Scholarship
            <br className="hidden sm:block" />
            Is Closer Than You Think.
          </h2>

          {/* Description */}
          <p className="mt-5 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
            Discover opportunities, check your eligibility and get a
            personalized roadmap to turn your academic dreams into reality.
          </p>

          {/* CTA Button */}
          <a
            href="/register"
            className="group mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#ffca43] px-7 py-3 text-sm font-semibold text-[#152728] shadow-lg shadow-[#ffca43]/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#f5b91e] hover:shadow-xl hover:shadow-[#ffca43]/20"
          >
            Start Your Scholarship Journey
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>

          {/* Trust Points */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">

            <div className="flex items-center gap-2 text-xs text-white/65">
              <CheckCircle2 size={15} className="text-[#9bd5b7]" />
              Personalized Matches
            </div>

            <div className="flex items-center gap-2 text-xs text-white/65">
              <ShieldCheck size={15} className="text-[#9bd5b7]" />
              Smart Eligibility
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
