# NexusFlow — Node-Based Workflow Builder

NexusFlow is a SaaS-style frontend for building, visualizing and monitoring automation workflows. Users drag nodes onto an interactive canvas, wire them together, and configure each step through a contextual properties panel — backed by a live analytics dashboard of past executions.

![Stack](https://img.shields.io/badge/Next.js-14-black) ![TypeScript](https://img.shields.io/badge/TypeScript-strict-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-CSS-38bdf8) ![React Flow](https://img.shields.io/badge/%40xyflow%2Freact-12-8B5CF6)

---

## 1. Tech stack & why

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 14 (App Router)** | File-system routing, clean Server/Client Component split, zero-config Vercel deploys |
| Language | **TypeScript (strict)** | The node graph is a data model (`nodes`, `edges`, per-type `config`) — strict typing catches mismatched node configs at compile time |
| Styling | **Tailwind CSS** | Utility-first, pairs naturally with the token-based design system below |
| Components | **shadcn/ui (hand-rolled, Radix-based)** + **Lucide React** | Accessible primitives you own and can restyle, not a black-box dependency |
| Canvas | **@xyflow/react (React Flow v12)** | Purpose-built for node-based editors: handles, edges, panning/zoom, minimap, drag-and-drop all included |
| Charts | **Recharts** | Composable SVG charts that take Tailwind-driven colors directly as props |
| Global state | **Zustand** | The canvas needs a single source of truth shared between the node panel, the canvas, and the properties panel — Zustand gives us that without Context boilerplate or prop drilling |
| Persistence | **Zustand `persist` middleware → localStorage** | Keeps the user's canvas across reloads without a backend |

---

## 2. Project structure

```
nexusflow/
├── app/
│   ├── layout.tsx              # Root layout: fonts, <Toaster/>, <AppShell/>
│   ├── globals.css             # CSS variables (design tokens) + React Flow theme overrides
│   ├── page.tsx                # "/"        → Dashboard (Server Component)
│   ├── builder/page.tsx        # "/builder" → Workflow Builder (Client Component)
│   └── settings/page.tsx       # "/settings"→ Settings (Client Component)
│
├── components/
│   ├── layout/                 # Sidebar, Topbar, AppShell (collapse state lives here)
│   ├── dashboard/               # KpiCards, ActivityChart, ExecutionsTable
│   ├── builder/
│   │   ├── node-panel.tsx       # Draggable node catalog (shown when nothing is selected)
│   │   ├── flow-canvas.tsx      # <ReactFlow/> wrapper: drop handling, selection, minimap
│   │   ├── properties-panel.tsx # Dynamic config form, swaps in for node-panel on selection
│   │   └── nodes/                # TriggerNode, ActionNode, ConditionNode + the type→component map
│   └── ui/                      # shadcn primitives: button, card, dialog, select, badge…
│
├── store/
│   └── useFlowStore.ts          # The single Zustand store for the entire canvas
│
├── types/flow.ts                # NexusNode/NexusEdge/NodeCatalogItem/ExecutionRecord types
├── lib/
│   ├── utils.ts                  # cn() class merger
│   └── mock-data.ts              # Dashboard mock data (KPIs, 7-day activity, executions)
│
├── tailwind.config.ts
├── components.json               # shadcn CLI config (so `npx shadcn add <component>` keeps working)
├── vercel.json
└── package.json
```

---

## 3. How the canvas actually works

### 3.1 The data model

Every node on the canvas is a `NexusNode` (see `types/flow.ts`):

```ts
interface NexusNodeData {
  label: string;                     // shown in the node header
  nodeType: NexusNodeType;           // "webhookTrigger" | "httpRequest" | "sendEmail" | "conditionIf"
  config: Record<string, string>;    // shape depends on nodeType, edited via the properties panel
}
```

`nodeType` (what the node *does*) is deliberately decoupled from React Flow's own `type` field (which is set to `"trigger" | "action" | "condition"` — the node's *visual family*). This is why `store/useFlowStore.ts` keeps a `nodeKindFor` lookup table: it lets two different node types (`httpRequest` and `sendEmail`) share the same visual `ActionNode` component while still rendering different config fields in the properties panel.

### 3.2 State flow (Zustand)

`useFlowStore` is the single source of truth. It mirrors the shape React Flow expects (`onNodesChange`, `onEdgesChange`, `onConnect`) so `<ReactFlow/>` in `flow-canvas.tsx` can wire them in directly:

```tsx
<ReactFlow
  nodes={nodes}
  edges={edges}
  onNodesChange={onNodesChange}   // applyNodeChanges() under the hood
  onEdgesChange={onEdgesChange}   // applyEdgeChanges() under the hood
  onConnect={onConnect}           // addEdge() under the hood
/>
```

Everything else — adding a node from drag-and-drop, editing its config, deleting it, clearing the canvas — is a plain store action. No component talks to another component directly; they all read/write the store.

### 3.3 Drag-and-drop, step by step

1. `NodePanel` makes each catalog entry `draggable` and stores the `NexusNodeType` in `event.dataTransfer` using a custom MIME type (`application/nexusflow-node`).
2. `FlowCanvas` listens for `onDragOver` (must call `preventDefault()` or the drop never fires) and `onDrop`.
3. On drop, it reads the type back out of `dataTransfer`, converts the raw screen coordinates to canvas coordinates with React Flow's `screenToFlowPosition()` (this is why `<ReactFlowProvider>` wraps the builder page — that hook only works inside the provider), and calls `addNode(type, position)`.
4. `addNode` creates the node with sane default `config` values per type and immediately marks it as selected, so the properties panel opens right away.

### 3.4 Selection swaps the right panel

There's no separate "open properties" state. `PropertiesPanel` simply renders `<NodePanel/>` when `selectedNodeId` is `null`, and the config form otherwise. Clicking the canvas background (`onPaneClick`) clears the selection and brings the catalog back.

### 3.5 Custom nodes

Each of `TriggerNode`, `ActionNode` and `ConditionNode` is a small presentational component receiving `{ data, selected }` from React Flow. They're memoized (`memo()`) since a graph can have many nodes and only the changed one should re-render. `ConditionNode` is the most interesting: it exposes **two** source handles (`true` / `false`) so a single condition can branch the flow.

### 3.6 Persistence

`useFlowStore` is wrapped in Zustand's `persist` middleware with `partialize` so only `nodes` and `edges` are written to `localStorage` (key: `nexusflow-canvas`) — UI-only state like `selectedNodeId` is excluded on purpose, so a reload never reopens a stale properties panel.

---

## 4. Design system

The brief specifies an exact "Deep Dark / Cyberpunk corporate" palette. Rather than hardcoding hex values throughout the app, every color is defined once as an HSL CSS variable in `app/globals.css` and consumed through Tailwind's semantic token names (`bg-background`, `text-muted-foreground`, `bg-primary`, etc.) — so a future re-theme is a one-file change.

| Token | Hex | Used for |
|---|---|---|
| `--background` | `#09090B` (Zinc 950) | App background |
| `--card` / panels | `#18181B` (Zinc 900) | Sidebar, cards, node bodies |
| `--border` | `#27272A` (Zinc 800) | All borders |
| `--foreground` | `#FAFAFA` (Zinc 50) | Primary text |
| `--muted-foreground` | `#A1A1AA` (Zinc 400) | Secondary text |
| `--primary` | `#3B82F6` (Blue 500), hover `#2563EB` | Primary buttons, Trigger nodes |
| `--secondary` | `#8B5CF6` (Violet 500) | Action nodes |
| `--success` | `#10B981` (Emerald 500) | Condition nodes, "Success" badges |

The canvas itself additionally exposes raw `nexus-*` Tailwind colors (`nexus-trigger`, `nexus-action`, `nexus-condition`, etc.) for places — like inline SVG handle colors — where a CSS variable can't be used directly.

Typography is **Geist** (`geist/font/sans` + `geist/font/mono`), loaded once in `app/layout.tsx` via `next/font` and exposed as CSS variables consumed by `tailwind.config.ts`.

---

## 5. Getting started

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open the app
# http://localhost:3000        → Dashboard
# http://localhost:3000/builder → Workflow Builder
# http://localhost:3000/settings → Settings
```

### Production build

```bash
npm run build
npm run start
```

### Deploying to Vercel

This repo is zero-config for Vercel — push to a connected Git repository and Vercel will detect Next.js automatically. `vercel.json` is included to set security headers (`X-Frame-Options`, `X-Content-Type-Options`, etc.) and long-term caching for static assets; no environment variables are required since all data is currently mocked client-side.

```bash
git init
git add .
git commit -m "feat: initial NexusFlow scaffold"
git remote add origin <your-repo-url>
git push -u origin main
# then import the repo at vercel.com/new
```

---

## 6. Extending NexusFlow

- **New node type**: add it to `NexusNodeType` in `types/flow.ts`, give it a default label/config in `store/useFlowStore.ts`, add a catalog entry in `components/builder/nodes/index.ts`, and add its config fields to `properties-panel.tsx`. If it needs a genuinely different visual (not just different fields), add a 4th component in `components/builder/nodes/` and register it in `nodeTypes`.
- **Real execution data**: swap `lib/mock-data.ts` for fetch calls (Server Components for `app/page.tsx`, or a client data-fetching hook) — the dashboard components don't care where the data comes from.
- **Backend persistence**: replace the `persist` middleware's `localStorage` (the default) with a custom Zustand storage adapter that calls your API, or serialize `nodes`/`edges` from the store on "Deploy / Save Workflow" and `POST` them yourself in `components/layout/topbar.tsx`.

---

## 7. Notes on the build

- All interactivity (Zustand, React Flow, Radix primitives, `next/navigation` hooks) lives in components marked `"use client"`. `app/page.tsx` (the dashboard) is a Server Component — it renders client charts/tables as children, which is the recommended App Router pattern for keeping the server/client boundary as low in the tree as possible.
- `noUncheckedIndexedAccess` and `strict` are both on in `tsconfig.json` for maximum type safety around the node/edge data model.
- No `<form>` tags are used anywhere in the builder; all interactions are controlled inputs with `onChange` handlers, since the canvas state needs to stay in sync with the store on every keystroke.
