# HR Workflow Designer

A production-quality visual workflow builder for HR teams. Designed to let administrators create, configure, and simulate HR processes such as employee onboarding, approval chains, and automated task execution — all through an interactive drag-and-drop canvas.

## Live Demo
https://hr-workflow-designer-sanjidhalis-projects.vercel.app/

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Features](#features)
- [Setup Instructions](#setup-instructions)
- [Design Decisions](#design-decisions)
- [Future Improvements](#future-improvements)
- [Screenshots](#screenshots)
- [License](#license)

---

## Overview

HR Workflow Designer provides a no-code interface for building structured workflows. Users drag node blocks from a sidebar palette onto a canvas, connect them to define execution order, configure each step through dynamic forms, and run a simulated execution to validate the workflow before deployment.

### Key Capabilities

- **Visual Workflow Builder** — Drag-and-drop canvas powered by React Flow
- **Dynamic Node Configuration** — Each node type exposes a tailored configuration form
- **Workflow Simulation** — Serialize the graph and run a step-by-step mock execution
- **Validation Engine** — Ensures structural correctness before simulation (start/end nodes, connectivity, cycle detection)
- **JSON Export** — Download the complete workflow definition as a portable JSON file

---

## Tech Stack

| Layer              | Technology                  | Purpose                                      |
| ------------------ | --------------------------- | -------------------------------------------- |
| UI Framework       | React 18                    | Component-based UI rendering                 |
| Language           | TypeScript 5.6              | Static typing across the entire codebase     |
| Build Tool         | Vite 6                      | Fast HMR and optimized production builds     |
| Workflow Canvas    | React Flow 11               | Node graph rendering, connections, drag-drop |
| State Management   | Zustand 4                   | Lightweight global store for workflow state   |
| Styling            | Tailwind CSS 3              | Utility-first CSS with minimal footprint     |
| API Layer          | Mock async functions         | Simulates backend endpoints without a server |

---

## Architecture

### Folder Structure

```
src/
├── api/                          # Mock API layer
│   ├── automations.ts            #   GET /automations endpoint
│   └── simulate.ts               #   POST /simulate endpoint
│
├── components/
│   ├── canvas/                   # Workflow canvas and config panel
│   │   ├── WorkflowCanvas.tsx    #   React Flow instance and event handlers
│   │   └── NodeConfigPanel.tsx   #   Right-side form panel for selected node
│   │
│   ├── nodes/                    # Custom React Flow node components
│   │   ├── StartNode.tsx         #   Workflow entry point
│   │   ├── TaskNode.tsx          #   Manual task step
│   │   ├── ApprovalNode.tsx      #   Approval gate with role and threshold
│   │   ├── AutomatedNode.tsx     #   Automated action step
│   │   ├── EndNode.tsx           #   Workflow termination point
│   │   └── index.ts              #   Node type registry for React Flow
│   │
│   ├── forms/                    # Node configuration forms
│   │   ├── FormField.tsx         #   Reusable labeled form field wrapper
│   │   ├── KeyValueEditor.tsx    #   Dynamic key-value pair editor
│   │   ├── StartNodeForm.tsx     #   Form: title + metadata
│   │   ├── TaskNodeForm.tsx      #   Form: title, assignee, due date, custom fields
│   │   ├── ApprovalNodeForm.tsx  #   Form: approver role, threshold
│   │   ├── AutomatedNodeForm.tsx #   Form: action selection + dynamic params
│   │   ├── EndNodeForm.tsx       #   Form: end message, summary toggle
│   │   └── NodeFormRenderer.tsx  #   Dynamic form switcher by node type
│   │
│   ├── sidebar/
│   │   └── Sidebar.tsx           #   Draggable node palette
│   │
│   └── sandbox/
│       └── SimulationPanel.tsx   #   Workflow execution and validation UI
│
├── hooks/
│   ├── useDragAndDrop.ts         # Canvas drop handler and node factory
│   └── useWorkflowValidation.ts  # Validation hook wrapping utility logic
│
├── store/
│   └── workflowStore.ts          # Zustand store: nodes, edges, selection, CRUD
│
├── types/
│   └── workflow.ts               # All TypeScript interfaces and type definitions
│
├── utils/
│   ├── validation.ts             # Graph validation logic and cycle detection
│   └── serializer.ts             # JSON serialization and file export
│
├── App.tsx                       # Root layout composing all panels
├── main.tsx                      # Application entry point
└── index.css                     # Global styles, React Flow overrides
```

### Separation of Concerns

The architecture follows a clear layered structure:

- **Types** define the data contracts. All interfaces live in `types/workflow.ts`, providing a single source of truth for node data shapes, API payloads, and validation results.

- **Store** manages application state. The Zustand store handles nodes, edges, selection, and all mutation logic. Components subscribe to specific slices to avoid unnecessary re-renders.

- **Hooks** encapsulate reusable business logic. `useDragAndDrop` handles node creation from sidebar drag events. `useWorkflowValidation` wraps the validation utility with store-aware memoization.

- **Utils** contain pure functions with no React dependencies. Validation and serialization logic can be tested independently.

- **Components** are presentation-focused. Node components render visual state. Form components handle user input. Layout components compose the page structure.

- **API** provides an abstraction layer. Mock functions use `async/await` with simulated latency, making them directly replaceable with real `fetch` calls.

### State Management

Zustand was chosen for its minimal API and direct store access pattern. The store exposes:

- `nodes` / `edges` — Core graph data
- `onNodesChange` / `onEdgesChange` / `onConnect` — React Flow integration callbacks
- `addNode` / `updateNodeData` / `deleteNode` — CRUD operations
- `selectedNodeId` / `setSelectedNode` — Selection tracking
- `resetWorkflow` — Full state reset

Components use selector functions to subscribe to only the data they need, preventing cascading re-renders when unrelated state changes.

---

## Features

### Workflow Canvas

- Drag nodes from the sidebar palette onto the canvas
- Connect nodes by dragging between source and target handles
- Delete nodes and edges using the `Delete` or `Backspace` key
- Snap-to-grid alignment (16px grid)
- Zoom controls and fit-to-view
- MiniMap with color-coded node overview

### Custom Node Types

| Node Type   | Handle Configuration     | Description                                |
| ----------- | ------------------------ | ------------------------------------------ |
| Start       | Source only (bottom)     | Entry point of the workflow                |
| Task        | Source + Target          | Manual task with assignee and due date     |
| Approval    | Source + Target          | Approval gate with role-based routing      |
| Automated   | Source + Target          | Executes an automated action               |
| End         | Target only (top)        | Terminal node with optional summary        |

Each node is implemented as an independent, memoized React component registered with React Flow's custom node type system.

### Dynamic Node Configuration

Clicking any node opens a context-specific form in the right panel:

- **Start** — Title, metadata key-value pairs
- **Task** — Title (required), description, assignee, due date, custom fields
- **Approval** — Title, approver role selection, auto-approve threshold
- **Automated** — Title, action dropdown (fetched from mock API), dynamic parameter inputs based on selected action
- **End** — End message, summary toggle

All forms are fully controlled components that write directly to the Zustand store.

### Mock API Integration

Two endpoints are simulated:

**GET /automations** — Returns available automation actions with their parameter definitions.

```json
[
  { "id": "send_email", "label": "Send Email", "params": ["to", "subject"] },
  { "id": "generate_doc", "label": "Generate Document", "params": ["template", "recipient"] },
  { "id": "slack_notify", "label": "Send Slack Notification", "params": ["channel", "message"] },
  { "id": "create_ticket", "label": "Create JIRA Ticket", "params": ["project", "summary", "assignee"] },
  { "id": "update_hris", "label": "Update HRIS Record", "params": ["employeeId", "field", "value"] }
]
```

**POST /simulate** — Accepts serialized workflow JSON. Returns a topologically sorted step-by-step execution log with timestamps and status indicators.

### Simulation Sandbox

- Validates the workflow before execution
- Displays validation errors and warnings inline
- Runs simulation against the mock API
- Shows a step-by-step execution log with status, message, and timestamp per node
- Reports total simulated duration

### Workflow Validation

The validation engine checks:

1. **Start node presence** — At least one Start node is required
2. **End node presence** — At least one End node is required
3. **Connectivity** — Disconnected nodes produce warnings
4. **Cycle detection** — Circular dependencies are rejected (DFS-based algorithm)
5. **Multiple start nodes** — Flagged as a warning

---

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm 9+

### Installation

```bash
# Clone or navigate to the project directory
cd "HR WorkFlow Simulator"

# Install dependencies
npm install

# Start the development server
npm run dev
```

The application will be available at `http://localhost:5173` (or the next available port).

### Production Build

```bash
npm run build
npm run preview
```

---

## Design Decisions

### Why Zustand over React Context or Redux

Zustand provides a flat, hook-based API without the boilerplate of Redux or the provider-nesting issues of React Context. For a workflow builder where many independent components need to read and write to shared graph state, Zustand's selector pattern offers optimal re-render control with minimal code.

### Why a Modular Node System

Each node type is a self-contained unit with:
- Its own React Flow component (visual rendering)
- Its own form component (configuration UI)
- Its own data interface (TypeScript type)

This design means adding a new node type requires only three additions — a component, a form, and an interface — with no changes to existing code. The registry pattern in `nodes/index.ts` and the switch-based `NodeFormRenderer` make extension straightforward.

### Why Mock APIs Instead of Local-Only Logic

Even without a backend, routing simulation through an async API layer establishes the correct data flow patterns. When a real backend is introduced, the only change needed is replacing the mock function bodies with `fetch` calls. The component layer remains untouched.

### Trade-Offs

| Decision                         | Benefit                            | Cost                                |
| -------------------------------- | ---------------------------------- | ----------------------------------- |
| No real backend                  | Zero infrastructure to run         | Cannot persist workflows            |
| Tailwind for styling             | Fast development, consistent look  | Utility classes in JSX              |
| Single Zustand store             | Simple mental model                | May need splitting at scale         |
| Emoji-free, text-only UI         | Professional appearance            | Less visual differentiation         |
| No drag-to-reorder in sidebar    | Simpler implementation             | Fixed palette order                 |

---

## Future Improvements

### High Priority

- **Undo/Redo** — Integrate `zustand/middleware` temporal store for reversible operations
- **Workflow Persistence** — Save/load workflows from localStorage or a backend API
- **JSON Import** — Load previously exported workflow files back into the canvas
- **Node Grouping** — Allow grouping nodes into reusable sub-workflows

### Medium Priority

- **Conditional Branching** — Add a Decision node with true/false output handles
- **Parallel Execution** — Support fork/join patterns for concurrent task execution
- **Form Validation** — Real-time field validation with error messages on node forms
- **Search and Filter** — Filter node types in the sidebar palette

### Low Priority

- **Collaborative Editing** — Real-time multi-user workflow design via WebSocket
- **Workflow Templates** — Pre-built workflow templates for common HR processes
- **Accessibility Audit** — Full WCAG 2.1 AA compliance review
- **Theming** — Light/dark mode toggle with CSS custom properties

---

## Screenshots

> Screenshots can be added here to illustrate the main application views.

**Main Canvas View** — Shows the three-panel layout: sidebar palette, workflow canvas, and node configuration panel.

**Simulation Results** — Shows the expanded sandbox panel with validation messages and step-by-step execution log.

**Node Configuration** — Shows the dynamic form panel for a Task node with all fields populated.

---

## License

This project is provided as-is for demonstration and educational purposes.
