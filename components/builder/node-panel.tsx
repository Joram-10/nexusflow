"use client";

import type { DragEvent } from "react";
import { Globe, GitBranch, Mail, Zap } from "lucide-react";

import { nodeCatalog } from "@/components/builder/nodes";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import type { NexusNodeType } from "@/types/flow";

const iconFor: Record<NexusNodeType, typeof Zap> = {
  webhookTrigger: Zap,
  httpRequest: Globe,
  sendEmail: Mail,
  conditionIf: GitBranch,
};

const accentFor: Record<NexusNodeType, string> = {
  webhookTrigger: "text-nexus-trigger bg-nexus-trigger/10 group-hover:bg-nexus-trigger/20",
  httpRequest: "text-nexus-action bg-nexus-action/10 group-hover:bg-nexus-action/20",
  sendEmail: "text-nexus-action bg-nexus-action/10 group-hover:bg-nexus-action/20",
  conditionIf: "text-nexus-condition bg-nexus-condition/10 group-hover:bg-nexus-condition/20",
};

/** The React Flow drag payload mime-type used between this panel and the canvas. */
export const NEXUS_DND_MIME = "application/nexusflow-node";

export function NodePanel() {
  function handleDragStart(event: DragEvent<HTMLDivElement>, type: NexusNodeType) {
    event.dataTransfer.setData(NEXUS_DND_MIME, type);
    event.dataTransfer.effectAllowed = "move";
  }

  return (
    <aside className="flex h-full w-72 shrink-0 flex-col border-l border-nexus-border bg-nexus-panel">
      <div className="px-4 py-4">
        <h2 className="text-sm font-semibold text-nexus-text-primary">Nodes</h2>
        <p className="mt-1 text-xs text-nexus-text-muted">
          Drag a node onto the canvas to add it to your flow.
        </p>
      </div>
      <Separator className="bg-nexus-border" />
      <ScrollArea className="flex-1">
        <div className="flex flex-col gap-2 p-3">
          {nodeCatalog.map((item) => {
            const Icon = iconFor[item.type];
            return (
              <div
                key={item.type}
                draggable
                onDragStart={(event) => handleDragStart(event, item.type)}
                className="group flex cursor-grab items-start gap-3 rounded-md border border-nexus-border bg-nexus-bg/60 p-3 transition-colors hover:border-nexus-text-muted active:cursor-grabbing"
              >
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${accentFor[item.type]}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-medium text-nexus-text-primary">{item.label}</p>
                  <p className="mt-0.5 text-xs leading-snug text-nexus-text-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </aside>
  );
}
