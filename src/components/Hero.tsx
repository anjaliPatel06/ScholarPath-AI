
import Image from "next/image";

export default function Hero() {
  return (
    <section id="#top" className="hero-gradient hero-grid-overlay relative min-h-screen overflow-hidden px-5 pb-0 pt-28 sm:px-8 sm:pt-32 lg:px-16 lg:pt-28">

      {/* Background glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[450px] w-[650px] -translate-x-1/2 rounded-full bg-[#ffca43]/[0.06] blur-[120px]" />

      <div className="relative z-10 mx-auto flex max-w-[1100px] flex-col items-center text-center">

        {/* Badge */}
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/70 bg-white/[0.04] px-3 py-1.5 text-[11px] text-white/90 sm:text-xs">
          <span className="rounded-full bg-accent px-2.5 py-1 font-semibold text-brand">
            AI
          </span>
          Your journey to the right scholarship starts here
        </div>

        {/* Heading */}
        <h1 className="max-w-[950px] font-heading text-[34px] font-semibold leading-[1.15] tracking-[-1.5px] text-white sm:text-[46px] sm:leading-[1.16] sm:tracking-[-2px] lg:text-[52px]">
          Discover Scholarships.
          <br className="hidden sm:block" />
          <span className="text-accent"> Unlock Your Future.</span>
        </h1>

        {/* Description */}
        <p className="mt-5 max-w-[690px] text-sm leading-6 text-white/65 sm:text-base sm:leading-7">
          Find scholarships that match your goals, check your eligibility
          with AI-powered insights, and manage your applications — all
          in one place with ScholarPath AI.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
          <a
            href="#scholarships"
            className="btn-primary group min-w-[185px] !py-3.5 text-sm"
          >
            Explore Scholarships
            <svg
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>

          <a
            href="#how-it-works"
            className="btn-outline group min-w-[160px] !py-3.5 text-sm"
          >
            How It Works
            <svg
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>

      {/* Dashboard Preview */}
      <div className="relative z-10 mx-auto mt-10 w-full max-w-[950px] sm:mt-12 lg:mt-9">
  <div className="overflow-hidden rounded-t-[18px] border-x-[3px] border-t-[3px] border-accent bg-white shadow-[0_0_45px_rgba(255,202,67,0.12)] sm:rounded-t-[22px] sm:border-x-4 sm:border-t-4">
    <Image
      src="/images/dashboard.png"
      alt="ScholarPath AI student dashboard preview"
      width={1400}
      height={850}
      priority
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 950px"
      className="h-auto w-full object-contain"
    />
  </div>
</div>

    </section>
  );
}
