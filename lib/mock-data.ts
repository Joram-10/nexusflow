import type { DailyActivity, ExecutionRecord } from "@/types/flow";

export const weeklyActivity: DailyActivity[] = [
  { day: "Mon", executions: 412, errors: 8 },
  { day: "Tue", executions: 528, errors: 14 },
  { day: "Wed", executions: 481, errors: 6 },
  { day: "Thu", executions: 612, errors: 21 },
  { day: "Fri", executions: 745, errors: 11 },
  { day: "Sat", executions: 339, errors: 4 },
  { day: "Sun", executions: 287, errors: 3 },
];

export const recentExecutions: ExecutionRecord[] = [
  {
    id: "exec_8f2a1c",
    workflowName: "New Lead → CRM Sync",
    status: "Success",
    trigger: "Webhook Trigger",
    duration: "1.2s",
    timestamp: "2 min ago",
  },
  {
    id: "exec_3d9b7e",
    workflowName: "Invoice Reminder Emailer",
    status: "Success",
    trigger: "Scheduled",
    duration: "3.8s",
    timestamp: "11 min ago",
  },
  {
    id: "exec_1a4f02",
    workflowName: "Slack Outage Alert",
    status: "Failed",
    trigger: "HTTP Request",
    duration: "0.4s",
    timestamp: "26 min ago",
  },
  {
    id: "exec_77c5e9",
    workflowName: "Order Fulfillment Pipeline",
    status: "Pending",
    trigger: "Webhook Trigger",
    duration: "—",
    timestamp: "34 min ago",
  },
  {
    id: "exec_e021ab",
    workflowName: "Churn Risk Condition Check",
    status: "Success",
    trigger: "Condition / If",
    duration: "0.9s",
    timestamp: "1 hr ago",
  },
  {
    id: "exec_b6f441",
    workflowName: "Weekly Report Generator",
    status: "Failed",
    trigger: "Scheduled",
    duration: "5.1s",
    timestamp: "2 hr ago",
  },
];

export const kpiSummary = {
  activeFlows: 24,
  successRate: 97.4,
  tasksExecuted: 18432,
};
