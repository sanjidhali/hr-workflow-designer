import {
  WorkflowNode,
  WorkflowEdge,
  SimulationResult,
  SimulationStep,
  WorkflowNodeData,
} from '../types/workflow';

/** Generates a human-readable message for each simulation step */
function getStepMessage(data: WorkflowNodeData): string {
  switch (data.type) {
    case 'start':
      return `Workflow started: "${data.title}"`;
    case 'task':
      return `Task "${data.title}" assigned to ${data.assignee || 'unassigned'}`;
    case 'approval':
      return `Approval requested from ${data.approverRole || 'approver'}. Threshold: ${data.autoApproveThreshold}`;
    case 'automated':
      return `Executing automation: ${data.actionId || 'none selected'}`;
    case 'end':
      return `Workflow ended: "${data.endMessage}"`;
  }
}

/** Topological sort of nodes based on edge connections */
function topologicalSort(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[]
): WorkflowNode[] {
  const adjacency = new Map<string, string[]>();
  const inDegree = new Map<string, number>();

  // Initialize
  nodes.forEach((node) => {
    adjacency.set(node.id, []);
    inDegree.set(node.id, 0);
  });

  // Build graph
  edges.forEach((edge) => {
    const targets = adjacency.get(edge.source);
    if (targets) targets.push(edge.target);
    inDegree.set(edge.target, (inDegree.get(edge.target) ?? 0) + 1);
  });

  // Kahn's algorithm
  const queue: string[] = [];
  inDegree.forEach((degree, nodeId) => {
    if (degree === 0) queue.push(nodeId);
  });

  const sorted: string[] = [];
  while (queue.length > 0) {
    const current = queue.shift()!;
    sorted.push(current);

    const neighbors = adjacency.get(current) ?? [];
    for (const neighbor of neighbors) {
      const newDegree = (inDegree.get(neighbor) ?? 1) - 1;
      inDegree.set(neighbor, newDegree);
      if (newDegree === 0) queue.push(neighbor);
    }
  }

  // Map back to nodes, preserving order; append any unvisited nodes
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const result: WorkflowNode[] = [];
  for (const id of sorted) {
    const node = nodeMap.get(id);
    if (node) result.push(node);
  }

  // Include disconnected nodes at the end
  nodes.forEach((n) => {
    if (!sorted.includes(n.id)) result.push(n);
  });

  return result;
}

/** POST /simulate — accepts workflow JSON, returns execution log */
export async function simulateWorkflow(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[]
): Promise<SimulationResult> {
  // Simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 800));

  if (nodes.length === 0) {
    return {
      success: false,
      steps: [],
      totalDuration: '0s',
    };
  }

  const orderedNodes = topologicalSort(nodes, edges);
  const baseTime = Date.now();

  const steps: SimulationStep[] = orderedNodes.map((node, index) => {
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
    return {
      stepNumber: index + 1,
      nodeId: node.id,
      nodeType: data.type,
      label,
      status: 'completed' as const,
      message: getStepMessage(data),
      timestamp: new Date(baseTime + index * 2000).toISOString(),
    };
  });

  return {
    success: true,
    steps,
    totalDuration: `${orderedNodes.length * 2}s`,
  };
}
