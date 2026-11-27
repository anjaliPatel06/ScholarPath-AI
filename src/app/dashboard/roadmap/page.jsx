
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import Roadmap from "@/components/dashboard/roadmap/Roadmap";

export default function RoadmapPage() {
  const user = {
    name: "Anjali",
    email: "student@example.com",
  };

  return (
    <DashboardLayout user={user}>
      <Roadmap />
    </DashboardLayout>
  );
}
