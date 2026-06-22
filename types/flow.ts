import type { Node, Edge } from "@xyflow/react";

/** The three node "families" rendered on the canvas, each with its own accent color. */
export type NexusNodeKind = "trigger" | "action" | "condition";

/** Catalog identifiers for every node type a user can drag onto the canvas. */
export type NexusNodeType =
  | "webhookTrigger"
  | "httpRequest"
  | "sendEmail"
  | "conditionIf";

export interface NexusNodeData extends Record<string, unknown> {
  /** Display label shown on the node header. */
  label: string;
  /** Which catalog entry this node instance was created from. */
  nodeType: NexusNodeType;
  /** Free-form configuration, shape depends on nodeType. Edited via the Properties panel. */
  config: Record<string, string>;
}

export type NexusNode = Node<NexusNodeData>;
export type NexusEdge = Edge;

/** A single entry in the draggable node catalog (right-hand panel of the builder). */
export interface NodeCatalogItem {
  type: NexusNodeType;
  kind: NexusNodeKind;
  label: string;
  description: string;
}

/* ------------------------------------------------------------------ */
/* Dashboard analytics types                                          */
/* ------------------------------------------------------------------ */

export type ExecutionStatus = "Success" | "Failed" | "Pending";

export interface ExecutionRecord {
  id: string;
  workflowName: string;
  status: ExecutionStatus;
  trigger: string;
  duration: string;
  timestamp: string;
}

export interface DailyActivity {
  day: string;
  executions: number;
  errors: number;
}
