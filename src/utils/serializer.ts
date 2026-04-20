import { WorkflowNode, WorkflowEdge } from '../types/workflow';

/** Serialized workflow representation for export / API calls */
export interface SerializedWorkflow {
  version: string;
  exportedAt: string;
  nodes: Array<{
    id: string;
    type: string;
    position: { x: number; y: number };
    data: Record<string, unknown>;
  }>;
  edges: Array<{
    id: string;
    source: string;
    target: string;
  }>;
}

/** Serialize the current workflow state into a portable JSON structure */
export function serializeWorkflow(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[]
): SerializedWorkflow {
  return {
    version: '1.0.0',
    exportedAt: new Date().toISOString(),
    nodes: nodes.map((n) => ({
      id: n.id,
      type: n.type ?? n.data.type,
      position: n.position,
      data: n.data as unknown as Record<string, unknown>,
    })),
    edges: edges.map((e) => ({
      id: e.id,
      source: e.source,
      target: e.target,
    })),
  };
}

/** Export the workflow as a downloadable JSON file */
export function exportWorkflowJSON(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[]
): void {
  const serialized = serializeWorkflow(nodes, edges);
  const blob = new Blob([JSON.stringify(serialized, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `workflow-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
