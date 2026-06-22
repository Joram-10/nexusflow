"use client";

import { memo } from "react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import { Zap } from "lucide-react";

import type { NexusNode } from "@/types/flow";
import { cn } from "@/lib/utils";

function TriggerNodeComponent({ data, selected }: NodeProps<NexusNode>) {
  return (
    <div
      className={cn(
        "min-w-[200px] rounded-lg border bg-nexus-panel shadow-md transition-shadow",
        selected ? "border-nexus-trigger shadow-[0_0_0_3px_rgba(59,130,246,0.25)]" : "border-nexus-border"
      )}
    >
      <div className="flex items-center gap-2 rounded-t-lg border-b border-nexus-border bg-nexus-trigger/10 px-3 py-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-nexus-trigger text-white">
          <Zap className="h-3.5 w-3.5" />
        </span>
        <div className="flex flex-col leading-tight">
          <span className="text-[10px] uppercase tracking-wide text-nexus-trigger">Trigger</span>
          <span className="text-sm font-medium text-nexus-text-primary">{data.label}</span>
        </div>
      </div>
      <div className="px-3 py-2 text-xs text-nexus-text-muted">
        {data.nodeType === "webhookTrigger" ? data.config.path || "/webhooks/…" : "Starts the workflow"}
      </div>
      <Handle
        type="source"
        position={Position.Right}
        className="!bg-nexus-trigger"
        style={{ background: "#3B82F6" }}
      />
    </div>
  );
}

export const TriggerNode = memo(TriggerNodeComponent);
