"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldAlert } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";

const ROLE_VERIFY_ENDPOINTS = {
  student: "/api/v1/student/dashboard",
  admin: "/api/v1/admin/dashboard",
};

let lastVerifiedSignature = null;

export default function ProtectedRoute({ children, allowedRoles = [] }) {
  const router = useRouter();
  const { user, isAuthenticated, isLoading, role } = useAuth();

  const isRoleAllowed =
    allowedRoles.length === 0 || (role && allowedRoles.includes(role));

  const verifyEndpoint =
    allowedRoles.length === 1 ? ROLE_VERIFY_ENDPOINTS[allowedRoles[0]] : null;
  const currentSignature =
    user?.id && verifyEndpoint ? `${user.id}:${verifyEndpoint}` : null;

  const [verifiedSignature, setVerifiedSignature] = useState(
    () => lastVerifiedSignature
  );
  const [deniedSignature, setDeniedSignature] = useState(null);

  const backendAuthorized =
    !verifyEndpoint ||
    (Boolean(currentSignature) &&
      (verifiedSignature === currentSignature ||
        lastVerifiedSignature === currentSignature));
  const backendDenied =
    Boolean(currentSignature) && deniedSignature === currentSignature;

  useEffect(() => {
    if (!isAuthenticated) {
      lastVerifiedSignature = null;
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      router.replace("/?auth=login");
      return;
    }

    if (!isRoleAllowed) {
      const targetPath = role === "admin" ? "/dashboard/admin" : "/dashboard";
      router.replace(targetPath);
      return;
    }

    if (!verifyEndpoint || !currentSignature) {
      return;
    }

    let active = true;

    api
      .get(verifyEndpoint)
      .then(() => {
        if (!active) return;
        lastVerifiedSignature = currentSignature;
        setVerifiedSignature(currentSignature);
        setDeniedSignature(null);
      })
      .catch((error) => {
        if (!active) return;
        const statusCode = error?.response?.status;
        if (statusCode === 403) {
          lastVerifiedSignature = null;
          setVerifiedSignature(null);
          setDeniedSignature(currentSignature);
          const fallbackPath =
            role === "admin" ? "/dashboard/admin" : "/dashboard";
          if (
            typeof window !== "undefined" &&
            window.location.pathname !== fallbackPath
          ) {
            router.replace(fallbackPath);
          }
        }
      });

    return () => {
      active = false;
    };
  }, [
    isLoading,
    isAuthenticated,
    isRoleAllowed,
    role,
    verifyEndpoint,
    currentSignature,
    router,
  ]);

  if (
    isLoading ||
    (isAuthenticated &&
      isRoleAllowed &&
      verifyEndpoint &&
      !backendAuthorized &&
      !backendDenied)
  ) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7f8f6] px-4">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="h-9 w-9 animate-spin rounded-full border-[3px] border-[#e6eae7] border-t-[#152728]" />
          <p className="text-xs font-semibold text-[#697a79]">
            Verifying your session...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  if (!isRoleAllowed || backendDenied) {
    const fallbackHref = role === "admin" ? "/dashboard/admin" : "/dashboard";
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7f8f6] px-4">
        <div className="w-full max-w-md rounded-2xl border border-[#e6eae7] bg-white p-6 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
            <ShieldAlert size={22} />
          </div>
          <h1 className="mt-4 font-heading text-lg font-bold text-[#152728]">
            Access Denied
          </h1>
          <p className="mt-2 text-xs leading-5 text-[#697a79]">
            Your account does not have permission to view this section.
            Redirecting to your dashboard...
          </p>
          <button
            type="button"
            onClick={() => router.replace(fallbackHref)}
            className="mt-5 inline-flex items-center justify-center rounded-full bg-[#152728] px-5 py-2.5 text-xs font-bold text-[#ffca43] transition hover:bg-[#203c3d]"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return children;
}
