import {
  WorkflowNode,
  WorkflowEdge,
  ValidationError,
  ValidationResult,
} from '../types/workflow';

/** Detect cycles using DFS */
function detectCycle(nodes: WorkflowNode[], edges: WorkflowEdge[]): boolean {
  const adjacency = new Map<string, string[]>();
  nodes.forEach((n) => adjacency.set(n.id, []));
  edges.forEach((e) => {
    adjacency.get(e.source)?.push(e.target);
  });

  const visited = new Set<string>();
  const recursionStack = new Set<string>();

  function dfs(nodeId: string): boolean {
    visited.add(nodeId);
    recursionStack.add(nodeId);

    for (const neighbor of adjacency.get(nodeId) ?? []) {
      if (!visited.has(neighbor)) {
        if (dfs(neighbor)) return true;
      } else if (recursionStack.has(neighbor)) {
        return true;
      }
    }

    recursionStack.delete(nodeId);
    return false;
  }

  for (const node of nodes) {
    if (!visited.has(node.id)) {
      if (dfs(node.id)) return true;
    }
  }

  return false;
}

/** Validate the entire workflow graph */
export function validateWorkflow(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[]
): ValidationResult {
  const errors: ValidationError[] = [];

  if (nodes.length === 0) {
    errors.push({ type: 'error', message: 'Workflow is empty. Add some nodes.' });
    return { isValid: false, errors };
  }

  // Must have exactly one Start node
  const startNodes = nodes.filter((n) => n.data.type === 'start');
  if (startNodes.length === 0) {
    errors.push({ type: 'error', message: 'Workflow must have a Start node.' });
  } else if (startNodes.length > 1) {
    errors.push({
      type: 'warning',
      message: 'Workflow has multiple Start nodes. Only one is recommended.',
    });
  }

  // Must have at least one End node
  const endNodes = nodes.filter((n) => n.data.type === 'end');
  if (endNodes.length === 0) {
    errors.push({ type: 'error', message: 'Workflow must have an End node.' });
  }

  // Check for disconnected nodes
  const connectedIds = new Set<string>();
  edges.forEach((e) => {
    connectedIds.add(e.source);
    connectedIds.add(e.target);
  });

  if (nodes.length > 1) {
    nodes.forEach((node) => {
      if (!connectedIds.has(node.id)) {
        const data = node.data;
        let label: string;
        switch (data.type) {
          case 'start':
            label = data.title || 'Start';
            break;
          case 'task':
            label = data.title || 'Task';
            break;
          case 'approval':
            label = data.title || 'Approval';
            break;
          case 'automated':
            label = data.title || 'Automation';
            break;
          case 'end':
            label = data.endMessage || 'End';
            break;
        }
        errors.push({
          type: 'warning',
          message: `Node "${label}" is not connected to any other node.`,
          nodeId: node.id,
        });
      }
    });
  }

  // Cycle detection
  if (detectCycle(nodes, edges)) {
    errors.push({
      type: 'error',
      message: 'Workflow contains a cycle. Remove circular connections.',
    });
  }

  const hasErrors = errors.some((e) => e.type === 'error');
  return { isValid: !hasErrors, errors };
}
