import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  type NodeChange,
  type EdgeChange,
  type Connection,
} from "@xyflow/react";

import type { NexusEdge, NexusNode, NexusNodeType } from "@/types/flow";

let idCounter = 0;
/** Deterministic-ish unique id generator, avoids pulling in a uuid dependency. */
function nextId(prefix: string) {
  idCounter += 1;
  return `${prefix}_${Date.now().toString(36)}_${idCounter}`;
}

const defaultLabelFor: Record<NexusNodeType, string> = {
  webhookTrigger: "Webhook Trigger",
  httpRequest: "HTTP Request",
  sendEmail: "Send Email",
  conditionIf: "Condition / If",
};

const defaultConfigFor: Record<NexusNodeType, Record<string, string>> = {
  webhookTrigger: { path: "/webhooks/new-event", method: "POST" },
  httpRequest: { url: "https://api.example.com/resource", method: "GET" },
  sendEmail: { to: "", subject: "" },
  conditionIf: { expression: "{{input.value}} > 0" },
};

const nodeKindFor: Record<NexusNodeType, "trigger" | "action" | "condition"> = {
  webhookTrigger: "trigger",
  httpRequest: "action",
  sendEmail: "action",
  conditionIf: "condition",
};

interface FlowState {
  nodes: NexusNode[];
  edges: NexusEdge[];
  selectedNodeId: string | null;

  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;

  addNode: (type: NexusNodeType, position: { x: number; y: number }) => void;
  updateNodeConfig: (nodeId: string, config: Record<string, string>) => void;
  updateNodeLabel: (nodeId: string, label: string) => void;
  setSelectedNode: (nodeId: string | null) => void;
  deleteNode: (nodeId: string) => void;
  clearCanvas: () => void;
}

export const useFlowStore = create<FlowState>()(
  persist(
    (set, get) => ({
      nodes: [],
      edges: [],
      selectedNodeId: null,

      onNodesChange: (changes) => {
        set({ nodes: applyNodeChanges(changes, get().nodes) as NexusNode[] });
      },

      onEdgesChange: (changes) => {
        set({ edges: applyEdgeChanges(changes, get().edges) as NexusEdge[] });
      },

      onConnect: (connection) => {
        set({
          edges: addEdge(
            { ...connection, animated: true, style: { strokeWidth: 1.75 } },
            get().edges
          ) as NexusEdge[],
        });
      },

      addNode: (type, position) => {
        const id = nextId(nodeKindFor[type]);
        const newNode: NexusNode = {
          id,
          type: nodeKindFor[type],
          position,
          data: {
            label: defaultLabelFor[type],
            nodeType: type,
            config: { ...defaultConfigFor[type] },
          },
        };
        set({ nodes: [...get().nodes, newNode], selectedNodeId: id });
      },

      updateNodeConfig: (nodeId, config) => {
        set({
          nodes: get().nodes.map((node) =>
            node.id === nodeId
              ? { ...node, data: { ...node.data, config: { ...node.data.config, ...config } } }
              : node
          ),
        });
      },

      updateNodeLabel: (nodeId, label) => {
        set({
          nodes: get().nodes.map((node) =>
            node.id === nodeId ? { ...node, data: { ...node.data, label } } : node
          ),
        });
      },

      setSelectedNode: (nodeId) => set({ selectedNodeId: nodeId }),

      deleteNode: (nodeId) => {
        set({
          nodes: get().nodes.filter((node) => node.id !== nodeId),
          edges: get().edges.filter((edge) => edge.source !== nodeId && edge.target !== nodeId),
          selectedNodeId: get().selectedNodeId === nodeId ? null : get().selectedNodeId,
        });
      },

      clearCanvas: () => set({ nodes: [], edges: [], selectedNodeId: null }),
    }),
    {
      name: "nexusflow-canvas",
      // Only persist the canvas data itself — selection state shouldn't survive a reload.
      partialize: (state) => ({ nodes: state.nodes, edges: state.edges }),
    }
  )
);
