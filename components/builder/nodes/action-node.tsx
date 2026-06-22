"use client";

import { memo } from "react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import { Globe, Mail } from "lucide-react";

import type { NexusNode } from "@/types/flow";
import { cn } from "@/lib/utils";

function ActionNodeComponent({ data, selected }: NodeProps<NexusNode>) {
  const Icon = data.nodeType === "sendEmail" ? Mail : Globe;
  const subtitle =
    data.nodeType === "sendEmail"
      ? data.config.to || "No recipient set"
      : `${data.config.method ?? "GET"} ${data.config.url ?? ""}`;

  return (
    <div
      className={cn(
        "min-w-[210px] rounded-lg border bg-nexus-panel shadow-md transition-shadow",
        selected ? "border-nexus-action shadow-[0_0_0_3px_rgba(139,92,246,0.25)]" : "border-nexus-border"
      )}
    >
      <Handle
        type="target"
        position={Position.Left}
        style={{ background: "#8B5CF6" }}
      />
      <div className="flex items-center gap-2 rounded-t-lg border-b border-nexus-border bg-nexus-action/10 px-3 py-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-nexus-action text-white">
          <Icon className="h-3.5 w-3.5" />
        </span>
        <div className="flex flex-col leading-tight">
          <span className="text-[10px] uppercase tracking-wide text-nexus-action">Action</span>
          <span className="text-sm font-medium text-nexus-text-primary">{data.label}</span>
        </div>
      </div>
      <div className="truncate px-3 py-2 text-xs text-nexus-text-muted">{subtitle}</div>
      <Handle
        type="source"
        position={Position.Right}
        style={{ background: "#8B5CF6" }}
      />
    </div>
  );
}

export const ActionNode = memo(ActionNodeComponent);
