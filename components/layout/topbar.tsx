"use client";

import { usePathname } from "next/navigation";
import { ChevronRight, Rocket } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useFlowStore } from "@/store/useFlowStore";

const routeLabels: Record<string, string> = {
  "/": "Dashboard",
  "/builder": "Workflow Builder",
  "/settings": "Settings",
};

export function Topbar() {
  const pathname = usePathname();
  const nodeCount = useFlowStore((s) => s.nodes.length);
  const currentLabel = routeLabels[pathname] ?? "NexusFlow";

  function handleDeploy() {
    if (pathname === "/builder" && nodeCount === 0) {
      toast.error("Nothing to deploy", {
        description: "Add at least one node to your canvas first.",
      });
      return;
    }
    toast.success("Workflow saved", {
      description:
        pathname === "/builder"
          ? `${nodeCount} node${nodeCount === 1 ? "" : "s"} persisted to local storage.`
          : "Your changes have been saved.",
    });
  }

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-background px-5">
      <div className="flex items-center gap-1.5 text-sm">
        <span className="text-muted-foreground">NexusFlow</span>
        <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
        <span className="font-medium text-foreground">{currentLabel}</span>
      </div>
      <Button size="sm" onClick={handleDeploy} className="gap-1.5">
        <Rocket className="h-3.5 w-3.5" />
        Deploy / Save Workflow
      </Button>
    </header>
  );
}
