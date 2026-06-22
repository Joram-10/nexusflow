"use client";

import { ReactFlowProvider } from "@xyflow/react";

import { FlowCanvas } from "@/components/builder/flow-canvas";
import { PropertiesPanel } from "@/components/builder/properties-panel";

export default function BuilderPage() {
  return (
    <ReactFlowProvider>
      <div className="flex h-full w-full">
        <div className="relative flex-1">
          <FlowCanvas />
        </div>
        <PropertiesPanel />
      </div>
    </ReactFlowProvider>
  );
}
