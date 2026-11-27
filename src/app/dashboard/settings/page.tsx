import DashboardLayout from "@/components/dashboard/DashboardLayout";
import StudentSettings from "@/components/dashboard/settings/StudentSettings";

export default function StudentSettingsPage() {
  const user = {
    name: "Anjali",
    email: "student@example.com",
  };

  return (
    <DashboardLayout user={user}>
      <StudentSettings user={user} />
    </DashboardLayout>
  );
}
