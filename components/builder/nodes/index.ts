import type { NodeTypes } from "@xyflow/react";

import { TriggerNode } from "./trigger-node";
import { ActionNode } from "./action-node";
import { ConditionNode } from "./condition-node";
import type { NodeCatalogItem } from "@/types/flow";

export const nodeTypes: NodeTypes = {
  trigger: TriggerNode,
  action: ActionNode,
  condition: ConditionNode,
};

/** The catalog rendered in the builder's drag-and-drop side panel. */
export const nodeCatalog: NodeCatalogItem[] = [
  {
    type: "webhookTrigger",
    kind: "trigger",
    label: "Webhook Trigger",
    description: "Starts the flow when an HTTP request hits an endpoint.",
  },
  {
    type: "httpRequest",
    kind: "action",
    label: "HTTP Request",
    description: "Calls an external API and forwards the response.",
  },
  {
    type: "conditionIf",
    kind: "condition",
    label: "Condition / If",
    description: "Branches the flow based on a boolean expression.",
  },
  {
    type: "sendEmail",
    kind: "action",
    label: "Send Email",
    description: "Sends a templated email through your provider.",
  },
];
