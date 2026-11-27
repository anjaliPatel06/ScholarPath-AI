
import {
  ShieldCheck,
  FolderLock,
  Eye,
} from "lucide-react";

const securityFeatures = [
  {
    icon: ShieldCheck,
    title: "Secure Authentication",
    description:
      "JWT-based authentication and role-based access control help protect student accounts and restrict unauthorized access.",
  },
  {
    icon: FolderLock,
    title: "Private Document Vault",
    description:
      "Keep your academic records, certificates and scholarship documents organized with controlled access.",
  },
  {
    icon: Eye,
    title: "Transparent AI Decisions",
    description:
      "Understand your eligibility results and scholarship recommendations with clear, explainable AI insights.",
  },
];

export default function SecuritySection() {
  return (
    <section
      id="security"
      className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">

          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-600/50 px-3 py-1.5 text-xs font-medium text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
            Security
          </span>

          <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#152728] sm:text-4xl lg:text-[42px]">
            Your Data Is Safe With Us
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-[#697a79] sm:text-base sm:leading-7">
            Built with student privacy, secure access and
            transparent AI decisions at its core.
          </p>
        </div>

        {/* Security Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">

          {securityFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-[#e6eae7] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#ffca43]/60 hover:shadow-[0_12px_35px_rgba(21,39,40,0.06)] sm:p-7"
              >

                {/* Icon */}
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-[#ffca43]/40 bg-[#fffaf0] text-[#d5a928] transition-all duration-300 group-hover:bg-[#ffca43] group-hover:text-[#152728]">
                  <Icon size={23} strokeWidth={1.7} />
                </div>

                {/* Content */}
                <h3 className="font-heading text-lg font-semibold tracking-tight text-[#152728]">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-[1.7] text-[#697a79]">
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
