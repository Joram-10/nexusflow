"use client";

import { Trash2 } from "lucide-react";

import { useFlowStore } from "@/store/useFlowStore";
import { NodePanel } from "@/components/builder/node-panel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const accentFor: Record<string, string> = {
  trigger: "text-nexus-trigger",
  action: "text-nexus-action",
  condition: "text-nexus-condition",
};

export function PropertiesPanel() {
  const nodes = useFlowStore((s) => s.nodes);
  const selectedNodeId = useFlowStore((s) => s.selectedNodeId);
  const updateNodeConfig = useFlowStore((s) => s.updateNodeConfig);
  const updateNodeLabel = useFlowStore((s) => s.updateNodeLabel);
  const deleteNode = useFlowStore((s) => s.deleteNode);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  // Nothing selected → show the draggable catalog instead.
  if (!selectedNode) {
    return <NodePanel />;
  }

  const { data } = selectedNode;

  return (
    <aside className="flex h-full w-80 shrink-0 flex-col border-l border-nexus-border bg-nexus-panel">
      <div className="flex items-start justify-between px-4 py-4">
        <div>
          <span className={`text-[10px] uppercase tracking-wide ${accentFor[selectedNode.type ?? "action"]}`}>
            {selectedNode.type}
          </span>
          <h2 className="text-sm font-semibold text-nexus-text-primary">Node properties</h2>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="text-nexus-text-muted hover:text-destructive"
          onClick={() => deleteNode(selectedNode.id)}
          aria-label="Delete node"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
      <Separator className="bg-nexus-border" />

      <div className="flex flex-col gap-4 overflow-y-auto p-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="node-label">Label</Label>
          <Input
            id="node-label"
            value={data.label}
            onChange={(e) => updateNodeLabel(selectedNode.id, e.target.value)}
          />
        </div>

        {data.nodeType === "webhookTrigger" && (
          <>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="path">Path</Label>
              <Input
                id="path"
                value={data.config.path ?? ""}
                onChange={(e) => updateNodeConfig(selectedNode.id, { path: e.target.value })}
                placeholder="/webhooks/new-event"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="webhook-method">Method</Label>
              <Select
                value={data.config.method ?? "POST"}
                onValueChange={(value) => updateNodeConfig(selectedNode.id, { method: value })}
              >
                <SelectTrigger id="webhook-method">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["GET", "POST", "PUT", "DELETE"].map((m) => (
                    <SelectItem key={m} value={m}>
                      {m}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </>
        )}

        {data.nodeType === "httpRequest" && (
          <>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="url">URL</Label>
              <Input
                id="url"
                value={data.config.url ?? ""}
                onChange={(e) => updateNodeConfig(selectedNode.id, { url: e.target.value })}
                placeholder="https://api.example.com/resource"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="http-method">Method</Label>
              <Select
                value={data.config.method ?? "GET"}
                onValueChange={(value) => updateNodeConfig(selectedNode.id, { method: value })}
              >
                <SelectTrigger id="http-method">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["GET", "POST", "PUT", "PATCH", "DELETE"].map((m) => (
                    <SelectItem key={m} value={m}>
                      {m}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </>
        )}

        {data.nodeType === "sendEmail" && (
          <>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="to">To</Label>
              <Input
                id="to"
                value={data.config.to ?? ""}
                onChange={(e) => updateNodeConfig(selectedNode.id, { to: e.target.value })}
                placeholder="recipient@example.com"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                value={data.config.subject ?? ""}
                onChange={(e) => updateNodeConfig(selectedNode.id, { subject: e.target.value })}
                placeholder="Your invoice is ready"
              />
            </div>
          </>
        )}

        {data.nodeType === "conditionIf" && (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="expression">Expression</Label>
            <Input
              id="expression"
              value={data.config.expression ?? ""}
              onChange={(e) => updateNodeConfig(selectedNode.id, { expression: e.target.value })}
              placeholder="{{input.value}} > 0"
            />
            <p className="text-xs text-nexus-text-muted">
              Evaluated against the previous node&apos;s output. Routes to the
              <span className="text-nexus-condition"> true</span> or
              <span className="text-nexus-text-muted"> false</span> handle.
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}
