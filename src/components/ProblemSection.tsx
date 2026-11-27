
import {
  Search,
  ClipboardCheck,
  CalendarClock,
} from "lucide-react";

const problems = [
  {
    icon: Search,
    title: "The Scholarship Search",
    description:
      "Finding the right scholarship takes time. Opportunities are scattered across websites, and it's difficult to know which ones truly match your academic goals.",
  },
  {
    icon: ClipboardCheck,
    title: "The Eligibility Confusion",
    description:
      "Every scholarship has different requirements. Understanding eligibility criteria and knowing where you stand can make the application process overwhelming.",
  },
  {
    icon: CalendarClock,
    title: "The Deadline Pressure",
    description:
      "Managing multiple applications, documents, and deadlines is challenging. Missing one important date could mean losing an opportunity.",
  },
];

export default function ProblemSection() {
  return (
    <section
      id="problem"
      className="bg-[#f7f8f6] px-5 py-20 sm:px-8 sm:py-24 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-[1100px]">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-[650px] text-center sm:mb-16">

          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-600/60 px-3 py-1.5 text-[11px] font-medium text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
            The Problem
          </span>

          <h2 className="mt-4 font-heading text-[30px] font-semibold leading-tight tracking-[-1.2px] text-[#152728] sm:text-[38px] lg:text-[40px]">
            Finding the Right Scholarship
            <br className="hidden sm:block" />
            Shouldn't Feel Complicated
          </h2>

          <p className="mt-3 text-sm leading-6 text-[#697a79] sm:text-base">
            Your scholarship journey should be simple, clear, and stress-free.
          </p>
        </div>

        {/* Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3">

          {problems.map((problem, index) => {
            const Icon = problem.icon;

            return (
              <article
                key={problem.title}
                className={`px-4 py-5 sm:px-6 md:py-3 ${
                  index === 0
                    ? "border-l border-[#e8dcae]"
                    : "border-l border-[#cbd2cf]"
                }`}
              >
                {/* Icon */}
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-md bg-[#ffca43]/10 text-[#e6ae19]">
                  <Icon size={19} strokeWidth={1.6} />
                </div>

                {/* Title */}
                <h3 className="font-heading text-[21px] font-semibold tracking-[-0.5px] text-[#172322] sm:text-[23px]">
                  {problem.title}
                </h3>

                {/* Description */}
                <p className="mt-3 max-w-[320px] text-[14px] leading-[1.65] text-[#697a79] sm:text-[15px]">
                  {problem.description}
                </p>
              </article>
            );
          })}

        </div>
      </div>
    </section>
  );
}
