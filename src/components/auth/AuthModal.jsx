
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  X,
  GraduationCap,
  Mail,
  LockKeyhole,
  UserRound,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { extractApiErrorMessage } from "@/lib/api";

export default function AuthModal({
  isOpen,
  onClose,
  initialMode = "register",
  onAuthSubmit,
}) {
  const router = useRouter();
  const { login, register } = useAuth();
  const [mode, setMode] = useState(initialMode);
  const [prevOpen, setPrevOpen] = useState(isOpen);
  const [prevInitialMode, setPrevInitialMode] = useState(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  // Sync modal mode and clear transient errors when opened
  if (isOpen !== prevOpen || initialMode !== prevInitialMode) {
    setPrevOpen(isOpen);
    setPrevInitialMode(initialMode);
    if (isOpen) {
      setMode(initialMode);
      setError("");
      setIsSubmitting(false);
    }
  }

  // Disable background scrolling + Escape key
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape" && !isSubmitting) {
        onClose?.();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, isSubmitting, onClose]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const switchMode = (nextMode) => {
    if (isSubmitting) return;
    setMode(nextMode);
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    setError("");

    const trimmedEmail = formData.email.trim();
    const trimmedName = formData.name.trim();

    if (mode === "register") {
      if (trimmedName.length < 3) {
        setError("Full name must be at least 3 characters long.");
        return;
      }

      if (formData.password.length < 8) {
        setError("Password must be at least 8 characters long.");
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
    }

    const payload =
      mode === "register"
        ? {
            mode: "register",
            full_name: trimmedName,
            email: trimmedEmail,
            password: formData.password,
          }
        : {
            mode: "login",
            email: trimmedEmail,
            password: formData.password,
          };

    setIsSubmitting(true);
    try {
      if (typeof onAuthSubmit === "function") {
        await onAuthSubmit(payload);
      } else {
        const authUser =
          mode === "register"
            ? await register(payload)
            : await login(payload);
        onClose?.();
        router.push(
          authUser?.role === "admin" ? "/dashboard/admin" : "/dashboard"
        );
      }
    } catch (err) {
      setError(
        extractApiErrorMessage(
          err,
          mode === "register"
            ? "Registration failed. Please check your details."
            : "Invalid email or password."
        )
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const isRegister = mode === "register";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#0b1718]/55 px-4 py-6 backdrop-blur-md animate-auth-fade"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isSubmitting) {
          onClose?.();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-title"
        className="relative my-auto w-full max-w-[460px] overflow-hidden rounded-[26px] border border-accent bg-[#ffffff] shadow-[0_25px_100px_rgba(0,0,0,0.25)] animate-auth-pop"
      >
        {/* Decorative Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#152728] via-[#102227] to-[#0f2028] px-7 pb-9 pt-8 text-white sm:px-9">

          <div className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full bg-[#ffca43]/10 blur-[65px]" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close authentication modal"
            className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 transition hover:bg-white/15 hover:text-[#ffca43]"
          >
            <X size={18} />
          </button>

          {/* Brand */}
          <div className="relative flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl  text-[#152728]">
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

            <span className="font-heading text-lg font-semibold tracking-tight">
              ScholarPath <span className="text-[#ffca43]">AI</span>
            </span>
          </div>

          {/* Heading */}
          {/* <div className="relative mt-8">
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#ffca43]/30 bg-white/5 px-3 py-1 text-[11px] font-medium text-[#ffca43]">
              <Sparkles size={12} />
              AI-Powered Scholarship Platform
            </div>

            <h2
              id="auth-title"
              className="font-heading text-[27px] font-semibold leading-tight tracking-tight sm:text-3xl"
            >
              {isRegister
                ? "Start Your Journey"
                : "Welcome Back!"}
            </h2>

            <p className="mt-2 max-w-[340px] text-sm leading-6 text-white/65">
              {isRegister
                ? "Create your account and discover scholarship opportunities made for you."
                : "Sign in to continue your scholarship journey with ScholarPath AI."}
            </p>
          </div> */}
        </div>

        {/* Form Area */}
        <div className="px-6 pb-7 pt-6 sm:px-9 sm:pb-9">

          {/* Mode Switch */}
          <div className="mb-6 grid grid-cols-2 rounded-xl bg-[#f2f5f3] p-1">
            <button
              type="button"
              onClick={() => switchMode("register")}
              className={`rounded-lg py-2.5 text-sm font-semibold transition-all duration-200 ${
                isRegister
                  ? "bg-white text-[#152728] shadow-sm"
                  : "text-[#697a79] hover:text-[#152728]"
              }`}
            >
              Create Account
            </button>

            <button
              type="button"
              onClick={() => switchMode("login")}
              className={`rounded-lg py-2.5 text-sm font-semibold transition-all duration-200 ${
                !isRegister
                  ? "bg-white text-[#152728] shadow-sm"
                  : "text-[#697a79] hover:text-[#152728]"
              }`}
            >
              Sign In
            </button>
          </div>

  <form
  onSubmit={handleSubmit}
  className="space-y-4"
>

            {/* Full Name */}
            {isRegister && (
              <div>
                <label
                  htmlFor="auth-name"
                  className="mb-2 block text-xs font-semibold text-[#152728]"
                >
                  Full Name
                </label>

                <div className="relative">
                  <UserRound
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899694]"
                  />

                  <input
                    id="auth-name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                    className="h-12 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] pl-11 pr-4 text-sm text-[#152728] outline-none transition placeholder:text-[#a0aaa7] focus:border-[#d9ad36] focus:ring-4 focus:ring-[#ffca43]/10"
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div>
              <label
                htmlFor="auth-email"
                className="mb-2 block text-xs font-semibold text-[#152728]"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899694]"
                />

                <input
                  id="auth-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                  className="h-12 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] pl-11 pr-4 text-sm text-[#152728] outline-none transition placeholder:text-[#a0aaa7] focus:border-[#d9ad36] focus:ring-4 focus:ring-[#ffca43]/10"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="auth-password"
                className="mb-2 block text-xs font-semibold text-[#152728]"
              >
                Password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899694]"
                />

                <input
                  id="auth-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete={
                    isRegister ? "new-password" : "current-password"
                  }
                  required
                  className="h-12 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] pl-11 pr-12 text-sm text-[#152728] outline-none transition placeholder:text-[#a0aaa7] focus:border-[#d9ad36] focus:ring-4 focus:ring-[#ffca43]/10"
                />

                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#899694] transition hover:text-[#152728]"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            {isRegister && (
              <div>
                <label
                  htmlFor="auth-confirm-password"
                  className="mb-2 block text-xs font-semibold text-[#152728]"
                >
                  Confirm Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899694]"
                  />

                  <input
                    id="auth-confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                    className="h-12 w-full rounded-xl border border-[#e6eae7] bg-[#fafcfb] pl-11 pr-12 text-sm text-[#152728] outline-none transition placeholder:text-[#a0aaa7] focus:border-[#d9ad36] focus:ring-4 focus:ring-[#ffca43]/10"
                  />

                  <button
                    type="button"
                    aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#899694] transition hover:text-[#152728]"
                  >
                    {showConfirmPassword
                      ? <EyeOff size={17} />
                      : <Eye size={17} />}
                  </button>
                </div>
              </div>
            )}

            {/* Forgot Password */}
            {!isRegister && (
              <div className="flex justify-end">
                <button
                  type="button"
                  className="text-xs font-semibold text-[#9b791e] transition hover:text-[#152728]"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            {/* Validation Error */}
            {error && (
              <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="group mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#ffca43] text-sm font-bold text-[#152728] shadow-[0_5px_15px_rgba(255,202,67,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f5b91e] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
            >
              {isSubmitting
                ? isRegister
                  ? "Creating Account..."
                  : "Signing In..."
                : isRegister
                  ? "Create My Account"
                  : "Sign In to Account"}

              <ArrowRight
                size={17}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </button>

          </form>

          {/* Bottom Trust Message */}
          {/* <div className="mt-6 flex items-center justify-center gap-2 border-t border-[#e6eae7] pt-5">
            <ShieldCheck size={15} className="text-emerald-600" />

            <p className="text-[11px] text-[#899694]">
              Your information is handled securely.
            </p>
          </div> */}

          {/* Switch Mode */}
          <p className="mt-4 text-center text-xs text-[#697a79]">
            {isRegister
              ? "Already have an account?"
              : "New to ScholarPath AI?"}

            <button
              type="button"
              onClick={() => switchMode(isRegister ? "login" : "register")}
              className="ml-1 font-bold text-[#9b791e] transition hover:text-[#152728]"
            >
              {isRegister ? "Sign In" : "Create Account"}
            </button>
          </p>

        </div>
      </div>
    </div>
  );
}
