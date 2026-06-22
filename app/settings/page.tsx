"use client";

import { toast } from "sonner";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useFlowStore } from "@/store/useFlowStore";

export default function SettingsPage() {
  const clearCanvas = useFlowStore((s) => s.clearCanvas);

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 p-6">
      <div>
        <h1 className="text-xl font-semibold text-foreground">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your workspace and builder preferences.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold text-foreground">Workspace</CardTitle>
          <CardDescription>Basic information about this workspace.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="workspace-name">Workspace name</Label>
            <Input id="workspace-name" defaultValue="NexusFlow Workspace" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="workspace-url">Webhook base URL</Label>
            <Input id="workspace-url" defaultValue="https://hooks.nexusflow.app" />
          </div>
          <div>
            <Button
              size="sm"
              onClick={() => toast.success("Workspace settings saved")}
            >
              Save changes
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold text-foreground">Builder data</CardTitle>
          <CardDescription>
            Your canvas is stored locally in this browser via localStorage.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Separator className="mb-4" />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Clear canvas</p>
              <p className="text-xs text-muted-foreground">
                Removes every node and connection from the Workflow Builder.
              </p>
            </div>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => {
                clearCanvas();
                toast("Canvas cleared", {
                  description: "All nodes and connections were removed.",
                });
              }}
            >
              Clear canvas
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
