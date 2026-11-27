
import {
  BrainCircuit,
  ChartNoAxesCombined,
  Sparkles,
  FileCheck,
  Route,
  CalendarCheck,
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "AI Eligibility Checker",
    description:
      "Instantly evaluate your eligibility with transparent AI-powered decisions and clear explanations.",
    color: "bg-purple-100 text-purple-600",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Scholarship Win Score",
    description:
      "Understand your merit, application strength and improvement opportunities with AI assessment.",
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    icon: Sparkles,
    title: "Smart Recommendations",
    description:
      "Discover personalized government, private, NGO and CSR scholarships that match your profile.",
    color: "bg-orange-100 text-orange-500",
  },
  {
    icon: FileCheck,
    title: "AI Document Checker",
    description:
      "Verify documents using OCR to identify missing information, errors and mismatches before submission.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Route,
    title: "Personalized Roadmap",
    description:
      "Follow an AI-generated action plan with application guidance and important milestones.",
    color: "bg-cyan-100 text-cyan-600",
  },
  {
    icon: CalendarCheck,
    title: "Application Tracking",
    description:
      "Track application progress, upcoming deadlines, document status and important notifications.",
    color: "bg-pink-100 text-pink-600",
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative overflow-hidden bg-[#f7f8f6] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">

          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-600/40 bg-white px-3 py-1.5 text-xs font-medium text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
            Platform Features
          </span>

          <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#152728] sm:text-4xl lg:text-[42px]">
            Your Scholarship Journey.
            <br className="hidden sm:block" /> Your Success.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-[#697a79] sm:text-base sm:leading-7">
            From discovering the right opportunities to submitting
            successful applications, ScholarPath AI guides you
            at every step.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group flex flex-col items-center rounded-2xl border border-[#e6eae7] bg-white px-5 py-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#ffca43]/60 hover:shadow-[0_12px_35px_rgba(21,39,40,0.07)] sm:px-6 sm:py-9"
              >
                <div
                  className={`mb-6 flex h-12 w-12 items-center justify-center rounded-full ${feature.color} transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon size={23} strokeWidth={1.8} />
                </div>

                <h3 className="font-heading text-lg font-semibold text-[#152728]">
                  {feature.title}
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-[1.65] text-[#697a79]">
                  {feature.description}
                </p>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
