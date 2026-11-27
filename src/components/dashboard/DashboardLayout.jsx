"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "react-hot-toast";
import { LogOut, X } from "lucide-react";

import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { NotificationProvider } from "./notifications/NotificationContext";

function SignOutDialog({ isOpen, role, userEmail, onClose, onConfirm }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose?.();
    };
    dialog.addEventListener("close", handleClose);

    const cleanups = [() => dialog.removeEventListener("close", handleClose)];

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e) => {
        if (pressedOutside && isOutside(e) && dialog.open) dialog.close();
        pressedOutside = false;
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      cleanups.push(
        () => dialog.removeEventListener("pointerdown", onDown),
        () => dialog.removeEventListener("pointerup", onUp)
      );
    }

    return () => cleanups.forEach((fn) => fn());
  }, [onClose]);

  const isAdmin = role === "admin";

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: "any" }}
      aria-labelledby="signout-dialog-title"
      className="m-auto w-[calc(100%-2rem)] max-w-md overflow-hidden rounded-[24px] border border-[#e6eae7] bg-white p-6 text-[#152728] shadow-2xl [&:modal]:overscroll-contain [&::backdrop]:overflow-hidden [&::backdrop]:overscroll-contain [&::backdrop]:bg-[#0b1718]/55 [&::backdrop]:backdrop-blur-[4px]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#fff5d9] text-[#a47a13]">
          <LogOut size={21} />
        </div>

        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close sign out dialog"
          className="rounded-full p-2 text-[#8b9997] transition hover:bg-[#f7f8f6] hover:text-[#152728]"
        >
          <X size={17} />
        </button>
      </div>

      <h1
        id="signout-dialog-title"
        className="mt-4 font-heading text-lg font-bold text-[#152728]"
      >
        Sign out of {isAdmin ? "Admin Portal" : "ScholarPath AI"}?
      </h1>

      <p className="mt-2 text-xs leading-5 text-[#697a79]">
        You are currently signed in
        {userEmail ? (
          <>
            {" "}
            as <strong className="text-[#152728]">{userEmail}</strong>
          </>
        ) : null}
        . You can sign back in anytime from the home page.
      </p>

      <div className="mt-6 flex items-center justify-end gap-2.5">
        <button
          type="button"
          autoFocus
          onClick={() => dialogRef.current?.close()}
          className="rounded-full border border-[#e6eae7] px-5 py-2.5 text-xs font-semibold text-[#152728] transition hover:bg-[#f7f8f6]"
        >
          Stay Signed In
        </button>

        <button
          type="button"
          onClick={onConfirm}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#152728] px-5 py-2.5 text-xs font-bold text-[#ffca43] transition hover:bg-[#203c3d]"
        >
          <LogOut size={14} />
          Sign Out
        </button>
      </div>
    </dialog>
  );
}

/**
 * @param {{
 *   children: import("react").ReactNode,
 *   role?: "student" | "admin",
 *   user?: { name?: string, email?: string },
 *   onLogout?: () => void,
 * }} props
 */
export default function DashboardLayout({
  children,
  role = "student",
  user = {},
  onLogout = undefined,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [signOutOpen, setSignOutOpen] = useState(false);
  const { user: authUser, logout } = useAuth();

  const resolvedUser = authUser
    ? {
        ...user,
        id: authUser.id,
        name: authUser.full_name || user?.name,
        full_name: authUser.full_name,
        email: authUser.email || user?.email,
        role: authUser.role,
      }
    : user;

  const handleRequestLogout = () => {
    setSidebarOpen(false);
    setSignOutOpen(true);
  };

  const handleConfirmLogout = async () => {
    setSignOutOpen(false);

    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem("scholarpath_user");
        window.localStorage.removeItem("scholarpath_role");
        window.sessionStorage.clear();
      } catch {
        // ignore storage errors
      }
    }

    if (typeof onLogout === "function") {
      onLogout();
    }

    await logout({ redirectTo: "/" });
    toast.success("Signed out successfully.");
  };

  return (
    <ProtectedRoute allowedRoles={[role]}>
      <NotificationProvider role={role}>
        <div className="min-h-screen bg-[#f7f8f6]">
          {/* Sidebar */}
          <Sidebar
            role={role}
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            onLogout={handleRequestLogout}
          />

          {/* Main Area */}
          <div className="min-h-screen lg:ml-[260px]">
            {/* Navbar */}
            <Navbar
              user={resolvedUser}
              role={role}
              onMenuClick={() => setSidebarOpen(true)}
              onLogout={handleRequestLogout}
            />

            {/* Page Content */}
            <main className="min-h-[calc(100vh-76px)] p-4 sm:p-6 lg:p-8">
              {children}
            </main>
          </div>

          <SignOutDialog
            isOpen={signOutOpen}
            role={role}
            userEmail={resolvedUser?.email}
            onClose={() => setSignOutOpen(false)}
            onConfirm={handleConfirmLogout}
          />
        </div>
      </NotificationProvider>
    </ProtectedRoute>
  );
}
