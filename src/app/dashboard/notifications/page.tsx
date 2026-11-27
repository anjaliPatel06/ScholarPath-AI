import DashboardLayout from "@/components/dashboard/DashboardLayout";
import StudentNotifications from "@/components/dashboard/notifications/StudentNotifications";

export default function StudentNotificationsPage() {
  const user = {
    name: "Anjali",
    email: "student@example.com",
  };

  return (
    <DashboardLayout user={user}>
      <StudentNotifications />
    </DashboardLayout>
  );
}
