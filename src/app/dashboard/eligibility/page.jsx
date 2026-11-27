
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import Eligibility from "@/components/dashboard/eligibility/Eligibility";

export default function EligibilityPage() {
  const user = {
    name: "Anjali",
    email: "student@example.com",
  };

  return (
    <DashboardLayout user={user}>
      <Eligibility />
    </DashboardLayout>
  );
}
