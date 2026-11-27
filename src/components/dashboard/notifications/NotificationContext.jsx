"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { toast } from "react-hot-toast";
import { initialNotifications } from "./notificationsData";

const initialAdminNotifications = [
  {
    id: "ADM-NOTIF-1",
    category: "Documents",
    title: "12th Marksheet uploaded by Priya Verma",
    message: "AI readability 98% — ready for final verification in Document Review.",
    time: "12 mins ago",
    unread: true,
    priority: "highlight",
    actionLabel: "Review Document",
    actionHref: "/dashboard/admin/documents",
  },
  {
    id: "ADM-NOTIF-2",
    category: "Deadlines",
    title: "Digital Skills Polytechnic Stipend closes in 7 days",
    message: "64 students still have incomplete application drafts.",
    time: "45 mins ago",
    unread: true,
    priority: "urgent",
    actionLabel: "Open Deadlines",
    actionHref: "/dashboard/admin/deadlines",
  },
  {
    id: "ADM-NOTIF-3",
    category: "AI Matches",
    title: "Saraswati Memorial Trust KYC flagged",
    message: "80G renewal receipt is from FY 2024–25; awaiting updated upload.",
    time: "2 hours ago",
    unread: true,
    priority: "urgent",
    actionLabel: "Inspect Verification",
    actionHref: "/dashboard/admin/verification",
  },
  {
    id: "ADM-NOTIF-4",
    category: "Applications",
    title: "Navodaya Venture Philanthropy onboarding queued",
    message: "Bank mandate verification pending partner approval.",
    time: "Yesterday",
    unread: false,
    priority: "normal",
    actionLabel: "View Providers",
    actionHref: "/dashboard/admin/providers",
  },
];

const NotificationContext = createContext(null);

export function NotificationProvider({ role = "student", children }) {
  const [notifications, setNotifications] = useState(() =>
    role === "admin" ? initialAdminNotifications : initialNotifications
  );

  const unreadCount = useMemo(
    () => notifications.filter((item) => item.unread).length,
    [notifications]
  );

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, unread: false } : item))
    );
  };

  const toggleRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, unread: !item.unread } : item
      )
    );
  };

  const markAllRead = () => {
    if (unreadCount === 0) {
      toast("All notifications are already read.");
      return;
    }
    setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));
    toast.success("Marked all notifications as read.");
  };

  const clearRead = () => {
    const readCount = notifications.filter((item) => !item.unread).length;
    if (readCount === 0) {
      toast("No read notifications to clear.");
      return;
    }
    setNotifications((prev) => prev.filter((item) => item.unread));
    toast.success(`Cleared ${readCount} read notification(s).`);
  };

  const dismissNotification = (id) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
    toast.success("Notification dismissed.");
  };

  const value = {
    notifications,
    unreadCount,
    markAsRead,
    toggleRead,
    markAllRead,
    clearRead,
    dismissNotification,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  return useContext(NotificationContext);
}
