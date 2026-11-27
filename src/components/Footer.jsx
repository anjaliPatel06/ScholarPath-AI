import Link from "next/link";
import { cacheLife } from "next/cache";
import {
  GraduationCap,
  ArrowUpRight,
  Mail,
  Sparkles,
} from "lucide-react";

async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const footerLinks = [
  {
    title: "Platform",
    links: [
      { name: "Discover Scholarships", href: "/scholarships" },
      { name: "Eligibility Checker", href: "/eligibility" },
      { name: "Scholarship Win Score", href: "/win-score" },
      { name: "Student Dashboard", href: "/dashboard" },
      { name: "Application Tracking", href: "/applications" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "How It Works", href: "/how-it-works" },
      { name: "Application Guide", href: "/application-guide" },
      { name: "Document Vault", href: "/documents" },
      { name: "Personalized Roadmap", href: "/roadmap" },
      { name: "AI Assistant", href: "/chatbot" },
    ],
  },
];

export default async function Footer() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-[#152728] via-[#102227] to-[#0f2028] px-5 pt-16 text-white sm:px-8 sm:pt-20 lg:px-12">

      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-80 w-80 rounded-full bg-[#ffca43]/[0.04] blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-5 lg:gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">

            <Link href="/" className="group inline-flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-full text-[#152728] transition-transform duration-300 group-hover:rotate-12">
                 <svg
            viewBox="0 0 40 40"
            className="h-[39px] w-[39px] text-accent"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="20" cy="20" r="7" fill="currentColor" />
            <g
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
            >
              <path d="M20 2V10 M20 30V38 M2 20H10 M30 20H38" />
              <path d="M7.3 7.3L13 13 M27 27L32.7 32.7" />
              <path d="M32.7 7.3L27 13 M13 27L7.3 32.7" />
            </g>
          </svg>
              </div>

              <span className="font-heading text-2xl font-semibold tracking-tight sm:text-[27px]">
                ScholarPath <span className="text-[#ffca43]">AI</span>
              </span>

            </Link>

            <p className="mt-5 max-w-sm text-sm leading-6 text-white/60">
              ScholarPath AI helps students discover the right scholarships,
              understand their eligibility and manage applications with
              intelligent AI-powered guidance.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 text-xs text-[#ffca43]">
              <Sparkles size={15} />
              Your Path. Your Potential. Your Success.
            </div>

          </div>

          {/* Navigation Columns */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="mb-6 font-heading text-base font-semibold text-white">
                {group.title}
              </h3>

              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-sm text-white/60 transition-colors duration-200 hover:text-[#ffca43]"
                    >
                      {link.name}
                      <ArrowUpRight
                        size={13}
                        className="opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div className="sm:col-span-2 lg:col-span-1">

            <h3 className="mb-6 font-heading text-base font-semibold text-white">
              Contact
            </h3>

            <div className="space-y-4">

              <a
                href="mailto:support@scholarpath.ai"
                className="flex items-start gap-3 text-sm text-white/60 transition-colors hover:text-[#ffca43]"
              >
                <Mail size={17} className="mt-0.5 shrink-0 text-[#ffca43]" />
                <span className="break-all">Contact Support</span>
              </a>

              <p className="text-sm leading-6 text-white/60">
                Need help with scholarships or your application?
                Our platform is here to guide you.
              </p>

            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-white/15 py-7 sm:flex-row">

          <p className="text-center text-xs text-white/50 sm:text-left sm:text-sm">
            © {currentYear}{" "}
            <span className="font-medium text-white/80">
              ScholarPath AI.
            </span>{" "}
            All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">

            <Link
              href="/privacy-policy"
              className="text-xs text-white/50 transition-colors hover:text-[#ffca43] sm:text-sm"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="text-xs text-white/50 transition-colors hover:text-[#ffca43] sm:text-sm"
            >
              Terms of Service
            </Link>

          </div>

        </div>

      </div>
    </footer>
  );
}
