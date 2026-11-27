import DashboardLayout from "@/components/dashboard/DashboardLayout";
import StudentProfile from "@/components/dashboard/profile/StudentProfile";

export default function StudentProfilePage() {
  const user = {
    name: "Anjali",
    email: "student@example.com",
  };

  return (
    <DashboardLayout user={user}>
      <StudentProfile user={user} />
    </DashboardLayout>
  );
}
