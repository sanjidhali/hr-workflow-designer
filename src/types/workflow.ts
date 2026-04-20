import { Node, Edge } from 'reactflow';

// ── Node Type Identifiers ──

export type WorkflowNodeType = 'start' | 'task' | 'approval' | 'automated' | 'end';

// ── Node Data Interfaces ──

export interface StartNodeData {
  type: 'start';
  title: string;
  metadata: Record<string, string>;
}

export interface TaskNodeData {
  type: 'task';
  title: string;
  description: string;
  assignee: string;
  dueDate: string;
  customFields: Record<string, string>;
}

export interface ApprovalNodeData {
  type: 'approval';
  title: string;
  approverRole: string;
  autoApproveThreshold: number;
}

export interface AutomatedNodeData {
  type: 'automated';
  title: string;
  actionId: string;
  parameters: Record<string, string>;
}

export interface EndNodeData {
  type: 'end';
  endMessage: string;
  showSummary: boolean;
}

export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedNodeData
  | EndNodeData;

// ── React Flow Node/Edge Aliases ──

export type WorkflowNode = Node<WorkflowNodeData>;
export type WorkflowEdge = Edge;

// ── Mock API Types ──

export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

export interface SimulationStep {
  stepNumber: number;
  nodeId: string;
  nodeType: WorkflowNodeType;
  label: string;
  status: 'completed' | 'pending' | 'failed' | 'skipped';
  message: string;
  timestamp: string;
}

export interface SimulationResult {
  success: boolean;
  steps: SimulationStep[];
  totalDuration: string;
}

// ── Validation Types ──

export interface ValidationError {
  type: 'error' | 'warning';
  message: string;
  nodeId?: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

// ── Sidebar Node Descriptor ──

export interface NodeDescriptor {
  type: WorkflowNodeType;
  label: string;
  icon: string;
  description: string;
}

// ── Utility: Extract node label for display ──

export function getNodeLabel(data: WorkflowNodeData): string {
  switch (data.type) {
    case 'start':
      return data.title || 'Start';
    case 'task':
      return data.title || 'Task';
    case 'approval':
      return data.title || 'Approval';
    case 'automated':
      return data.title || 'Automation';
    case 'end':
      return data.endMessage || 'End';
  }
}
