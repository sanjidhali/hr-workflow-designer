import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { TaskNodeData } from '../../types/workflow';

/** Task Node — represents a manual task step with assignee and due date. */
function TaskNodeComponent({ data, selected }: NodeProps<TaskNodeData>) {
  return (
    <div className={`workflow-node node-task ${selected ? 'selected' : ''}`}>
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-blue-400 !w-3 !h-3 !border-2 !border-blue-700"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-blue-400 !w-3 !h-3 !border-2 !border-blue-700"
      />
      <div className="flex items-center gap-2">
        <div>
          <div className="text-xs font-medium text-blue-300 uppercase tracking-wider">
            Task
          </div>
          <div className="text-sm font-semibold text-white mt-0.5">
            {data.title || 'Untitled Task'}
          </div>
        </div>
      </div>
      {data.assignee && (
        <div className="mt-2 text-xs text-blue-200 opacity-80">
          Assignee: {data.assignee}
        </div>
      )}
      {data.dueDate && (
        <div className="mt-1 text-xs text-blue-200 opacity-80">
          Due: {data.dueDate}
        </div>
      )}
    </div>
  );
}

export const TaskNode = memo(TaskNodeComponent);
