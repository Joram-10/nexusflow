import { KpiCards } from "@/components/dashboard/kpi-cards";
import { ActivityChart } from "@/components/dashboard/activity-chart";
import { ExecutionsTable } from "@/components/dashboard/executions-table";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <div>
        <h1 className="text-xl font-semibold text-foreground">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          An overview of every automation running in your workspace.
        </p>
      </div>

      <KpiCards />
      <ActivityChart />
      <ExecutionsTable />
    </div>
  );
}
