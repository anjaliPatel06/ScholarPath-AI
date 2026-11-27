"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AuthModal from "@/components/auth/AuthModal";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { useAuth } from "@/context/AuthContext";

const navLinks = [
  { name: "Home", href: "#top" },
  { name: "Features", href: "#features" },
  { name: "Security", href: "#security" },
  { name: "How It Works", href: "#how-it-works" },
];


export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"register" | "login">("register");
  const router = useRouter();
  const { isAuthenticated, isLoading, role, login, register, logout } = useAuth();

  useEffect(() => {
    if (isLoading || isAuthenticated || typeof window === "undefined") return;
    const authParam = new URLSearchParams(window.location.search).get("auth");
    if (authParam !== "login" && authParam !== "register") return;

    const frameId = window.requestAnimationFrame(() => {
      setAuthMode(authParam);
      setAuthOpen(true);
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [isLoading, isAuthenticated]);

  const openAuth = (mode: "register" | "login") => {
    setAuthMode(mode);
    setAuthOpen(true);
  };

  const handleAuthSubmit = async (data: {
    full_name?: string;
    email: string;
    password: string;
    mode: "register" | "login";
  }) => {
    const authenticatedUser =
      data.mode === "register"
        ? await register({
            full_name: data.full_name || "",
            email: data.email,
            password: data.password,
          })
        : await login({
            email: data.email,
            password: data.password,
          });

    setAuthOpen(false);
    toast.success(
      data.mode === "register"
        ? "Account created successfully!"
        : "Signed in successfully!"
    );

    if (authenticatedUser?.role === "admin") {
      router.push("/dashboard/admin");
    } else {
      router.push("/dashboard");
    }
  };

  const handleLogout = async () => {
    setMenuOpen(false);
    await logout({ redirectTo: "/" });
    toast.success("Signed out successfully.");
  };

  const dashboardHref = role === "admin" ? "/dashboard/admin" : "/dashboard";

  return (
    <>
    <header className="fixed top-0 left-0 z-50 w-full border border-white/10 bg-[#102227]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[64px] max-w-[1440px] items-center justify-between px-[5.2%]">

        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5 text-white">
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

          <span className="font-heading text-[25px] text-white font-semibold tracking-[-1px]">
            Scholar AI
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-[31px] md:flex">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav-link">
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-[13px] md:flex">
          {isAuthenticated ? (
            <>
              <Link
                href={dashboardHref}
                className="btn-outline flex h-9 min-w-[72px] items-center justify-center rounded-full border border-white/25 px-[17px] text-xs font-normal text-white transition-all duration-300 hover:border-accent hover:text-accent"
              >
                Dashboard
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="register-button"
              >
                <span>Logout</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => openAuth("register")}
              className="register-button"
            >
              <span>Register</span>
            </button>
          )}
        </div>


        {/* Mobile Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-lg border border-white/20 md:hidden"
        >
          <span className={`h-[2px] w-5 bg-white transition-all ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`h-[2px] w-5 bg-white transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`h-[2px] w-5 bg-white transition-all ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`absolute left-0 top-[64px] flex w-full flex-col gap-5 border-t border-white/10 bg-[#102227] px-[5%] py-6 transition-all duration-300 md:hidden ${
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        }`}
      >
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="nav-link w-fit"
          >
            {link.name}
          </a>
        ))}

        {isAuthenticated ? (
          <>
            <Link
              href={dashboardHref}
              onClick={() => setMenuOpen(false)}
              className="btn-outline flex h-10 w-full items-center justify-center rounded-full border border-white/25 text-xs font-medium text-white transition-all duration-300 hover:border-accent hover:text-accent"
            >
              Dashboard
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="register-button w-full"
            >
              <span>Logout</span>
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              openAuth("register");
            }}
            className="register-button w-full"
          >
            <span>Register</span>
          </button>
        )}
      </div>
    </header>
     <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        initialMode={authMode}
        onAuthSubmit={handleAuthSubmit}
      />
    </>
    
  );
}