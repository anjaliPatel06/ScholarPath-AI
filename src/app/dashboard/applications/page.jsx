import DashboardLayout from "@/components/dashboard/DashboardLayout";
import Applications from "@/components/dashboard/applications/Applications";

export default function ApplicationsPage() {
  const user = {
    name: "Anjali",
    email: "student@example.com",
  };

  return (
    <DashboardLayout user={user}>
      <Applications />
    </DashboardLayout>
  );
}