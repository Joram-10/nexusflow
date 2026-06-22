import { Activity, CheckCircle2, Workflow } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { kpiSummary } from "@/lib/mock-data";

const kpis = [
  {
    label: "Active Flows",
    value: kpiSummary.activeFlows.toString(),
    delta: "+3 this week",
    icon: Workflow,
    accent: "text-primary bg-primary/10",
  },
  {
    label: "Success Rate",
    value: `${kpiSummary.successRate}%`,
    delta: "+0.6% vs last week",
    icon: CheckCircle2,
    accent: "text-success bg-success/10",
  },
  {
    label: "Tasks Executed",
    value: kpiSummary.tasksExecuted.toLocaleString("en-US"),
    delta: "+1,204 this week",
    icon: Activity,
    accent: "text-secondary bg-secondary/10",
  },
];

export function KpiCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {kpis.map((kpi) => (
        <Card key={kpi.label}>
          <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle>{kpi.label}</CardTitle>
            <span className={`flex h-8 w-8 items-center justify-center rounded-md ${kpi.accent}`}>
              <kpi.icon className="h-4 w-4" />
            </span>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold text-foreground">{kpi.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{kpi.delta}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
