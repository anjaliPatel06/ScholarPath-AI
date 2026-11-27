import DashboardLayout from "@/components/dashboard/DashboardLayout";
import Scholarships from "@/components/dashboard/scholarships/Scholarships";

export default function ScholarshipsPage() {
  const user = {
    name: "Anjali",
    email: "student@example.com",
  };

  return (
    <DashboardLayout user={user}>
      <Scholarships />
    </DashboardLayout>
  );
}