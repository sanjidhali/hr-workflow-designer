import React, { useCallback } from 'react';
import { NodeDescriptor, WorkflowNodeType } from '../../types/workflow';

/** Available node types for the sidebar palette */
const NODE_DESCRIPTORS: NodeDescriptor[] = [
  {
    type: 'start',
    label: 'Start',
    icon: '',
    description: 'Entry point of the workflow',
  },
  {
    type: 'task',
    label: 'Task',
    icon: '',
    description: 'Manual task or assignment',
  },
  {
    type: 'approval',
    label: 'Approval',
    icon: '',
    description: 'Approval gate with role',
  },
  {
    type: 'automated',
    label: 'Automated',
    icon: '',
    description: 'Automated action step',
  },
  {
    type: 'end',
    label: 'End',
    icon: '',
    description: 'End point of the workflow',
  },
];

const TYPE_COLORS: Record<WorkflowNodeType, string> = {
  start: 'border-emerald-500/40 hover:border-emerald-500 hover:bg-emerald-500/10',
  task: 'border-blue-500/40 hover:border-blue-500 hover:bg-blue-500/10',
  approval: 'border-amber-500/40 hover:border-amber-500 hover:bg-amber-500/10',
  automated: 'border-violet-500/40 hover:border-violet-500 hover:bg-violet-500/10',
  end: 'border-red-500/40 hover:border-red-500 hover:bg-red-500/10',
};

/** Sidebar component — node palette for drag-and-drop */
export function Sidebar() {
  const onDragStart = useCallback(
    (event: React.DragEvent, nodeType: WorkflowNodeType) => {
      event.dataTransfer.setData('application/reactflow', nodeType);
      event.dataTransfer.effectAllowed = 'move';
    },
    []
  );

  return (
    <aside className="w-60 bg-slate-800/50 border-r border-slate-700 flex flex-col shrink-0">
      {/* Header */}
      <div className="p-4 border-b border-slate-700">
        <h2 className="text-sm font-semibold text-slate-200 uppercase tracking-wider">
          Node Palette
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Drag nodes onto the canvas
        </p>
      </div>

      {/* Node list */}
      <div className="p-3 flex-1 overflow-y-auto space-y-2">
        {NODE_DESCRIPTORS.map((descriptor) => (
          <div
            key={descriptor.type}
            className={`
              border rounded-lg p-3 cursor-grab active:cursor-grabbing
              transition-all duration-200 select-none
              ${TYPE_COLORS[descriptor.type]}
            `}
            draggable
            onDragStart={(e) => onDragStart(e, descriptor.type)}
          >
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-slate-200">
                {descriptor.label}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1 ml-6">
              {descriptor.description}
            </p>
          </div>
        ))}
      </div>

      {/* Footer hint */}
      <div className="p-3 border-t border-slate-700">
        <p className="text-xs text-slate-600 text-center">
          Press <kbd className="px-1 py-0.5 bg-slate-700 rounded text-xs">Delete</kbd> to remove selected
        </p>
      </div>
    </aside>
  );
}
