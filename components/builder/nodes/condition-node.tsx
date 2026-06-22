"use client";

import { memo } from "react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import { GitBranch } from "lucide-react";

import type { NexusNode } from "@/types/flow";
import { cn } from "@/lib/utils";

function ConditionNodeComponent({ data, selected }: NodeProps<NexusNode>) {
  return (
    <div
      className={cn(
        "min-w-[210px] rounded-lg border bg-nexus-panel shadow-md transition-shadow",
        selected ? "border-nexus-condition shadow-[0_0_0_3px_rgba(16,185,129,0.25)]" : "border-nexus-border"
      )}
    >
      <Handle type="target" position={Position.Left} style={{ background: "#10B981" }} />
      <div className="flex items-center gap-2 rounded-t-lg border-b border-nexus-border bg-nexus-condition/10 px-3 py-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-nexus-condition text-white">
          <GitBranch className="h-3.5 w-3.5" />
        </span>
        <div className="flex flex-col leading-tight">
          <span className="text-[10px] uppercase tracking-wide text-nexus-condition">Condition</span>
          <span className="text-sm font-medium text-nexus-text-primary">{data.label}</span>
        </div>
      </div>
      <div className="truncate px-3 py-2 text-xs text-nexus-text-muted">
        {data.config.expression || "Set a condition…"}
      </div>
      <div className="flex justify-between px-3 pb-1.5 text-[10px] text-nexus-text-muted">
        <span>true</span>
        <span>false</span>
      </div>
      <Handle
        id="true"
        type="source"
        position={Position.Right}
        style={{ background: "#10B981", top: "60%" }}
      />
      <Handle
        id="false"
        type="source"
        position={Position.Bottom}
        style={{ background: "#52525B", left: "85%" }}
      />
    </div>
  );
}

export const ConditionNode = memo(ConditionNodeComponent);
