import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { recentExecutions } from "@/lib/mock-data";
import type { ExecutionStatus } from "@/types/flow";

const statusVariant: Record<ExecutionStatus, "success" | "destructive" | "pending"> = {
  Success: "success",
  Failed: "destructive",
  Pending: "pending",
};

export function ExecutionsTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-semibold text-foreground">
          Recent executions
        </CardTitle>
        <CardDescription>The latest runs across all of your workflows</CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-y border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-5 py-2.5 font-medium">Workflow</th>
                <th className="px-5 py-2.5 font-medium">Trigger</th>
                <th className="px-5 py-2.5 font-medium">Status</th>
                <th className="px-5 py-2.5 font-medium">Duration</th>
                <th className="px-5 py-2.5 font-medium">When</th>
              </tr>
            </thead>
            <tbody>
              {recentExecutions.map((execution) => (
                <tr
                  key={execution.id}
                  className="border-b border-border/60 last:border-0 hover:bg-accent/40"
                >
                  <td className="px-5 py-3 font-medium text-foreground">
                    {execution.workflowName}
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">{execution.trigger}</td>
                  <td className="px-5 py-3">
                    <Badge variant={statusVariant[execution.status]}>{execution.status}</Badge>
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">{execution.duration}</td>
                  <td className="px-5 py-3 text-muted-foreground">{execution.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
