import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { StartNodeData } from '../../types/workflow';

/** Start Node — entry point of the workflow. Source handle only. */
function StartNodeComponent({ data, selected }: NodeProps<StartNodeData>) {
  return (
    <div className={`workflow-node node-start ${selected ? 'selected' : ''}`}>
      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-emerald-400 !w-3 !h-3 !border-2 !border-emerald-700"
      />
      <div className="flex items-center gap-2">
        <div>
          <div className="text-xs font-medium text-emerald-300 uppercase tracking-wider">
            Start
          </div>
          <div className="text-sm font-semibold text-white mt-0.5">
            {data.title || 'Start'}
          </div>
        </div>
      </div>
      {Object.keys(data.metadata).length > 0 && (
        <div className="mt-2 text-xs text-emerald-200 opacity-70">
          {Object.keys(data.metadata).length} metadata field(s)
        </div>
      )}
    </div>
  );
}

export const StartNode = memo(StartNodeComponent);
