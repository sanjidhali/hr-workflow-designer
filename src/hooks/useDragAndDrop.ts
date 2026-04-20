import { useCallback } from 'react';
import { ReactFlowInstance } from 'reactflow';
import { useWorkflowStore } from '../store/workflowStore';
import {
  WorkflowNodeType,
  WorkflowNode,
  WorkflowNodeData,
  StartNodeData,
  TaskNodeData,
  ApprovalNodeData,
  AutomatedNodeData,
  EndNodeData,
} from '../types/workflow';

/** Returns default data for a new node of the given type */
function getDefaultNodeData(type: WorkflowNodeType): WorkflowNodeData {
  switch (type) {
    case 'start':
      return { type: 'start', title: 'Start', metadata: {} } satisfies StartNodeData;
    case 'task':
      return {
        type: 'task',
        title: 'New Task',
        description: '',
        assignee: '',
        dueDate: '',
        customFields: {},
      } satisfies TaskNodeData;
    case 'approval':
      return {
        type: 'approval',
        title: 'Approval',
        approverRole: '',
        autoApproveThreshold: 1,
      } satisfies ApprovalNodeData;
    case 'automated':
      return {
        type: 'automated',
        title: 'Automation',
        actionId: '',
        parameters: {},
      } satisfies AutomatedNodeData;
    case 'end':
      return {
        type: 'end',
        endMessage: 'Workflow Complete',
        showSummary: false,
      } satisfies EndNodeData;
  }
}

/** Creates a new WorkflowNode with a unique ID */
function createNode(
  type: WorkflowNodeType,
  position: { x: number; y: number }
): WorkflowNode {
  const id = `${type}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  return {
    id,
    type,
    position,
    data: getDefaultNodeData(type),
  };
}

/** Hook providing drag-over and drop handlers for the workflow canvas */
export function useDragAndDrop(
  reactFlowInstance: ReactFlowInstance | null
) {
  const addNode = useWorkflowStore((s) => s.addNode);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData(
        'application/reactflow'
      ) as WorkflowNodeType;

      if (!type || !reactFlowInstance) return;

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode = createNode(type, position);
      addNode(newNode);
    },
    [reactFlowInstance, addNode]
  );

  return { onDragOver, onDrop };
}
