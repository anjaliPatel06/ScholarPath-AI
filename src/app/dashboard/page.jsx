
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import Overview from "@/components/dashboard/overview/Overview";

export default function StudentDashboard() {
  const user = {
    name: "Anjali",
    email: "student@example.com",
  };

  return (
    <DashboardLayout user={user}>
      <Overview user={user} />
    </DashboardLayout>
  );
}
