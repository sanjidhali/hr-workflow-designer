import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { EndNodeData } from '../../types/workflow';

/** End Node — terminal point of the workflow. Target handle only. */
function EndNodeComponent({ data, selected }: NodeProps<EndNodeData>) {
  return (
    <div className={`workflow-node node-end ${selected ? 'selected' : ''}`}>
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-red-400 !w-3 !h-3 !border-2 !border-red-700"
      />
      <div className="flex items-center gap-2">
        <div>
          <div className="text-xs font-medium text-red-300 uppercase tracking-wider">
            End
          </div>
          <div className="text-sm font-semibold text-white mt-0.5">
            {data.endMessage || 'End'}
          </div>
        </div>
      </div>
      {data.showSummary && (
        <div className="mt-2 text-xs text-red-200 opacity-80">
          Summary enabled
        </div>
      )}
    </div>
  );
}

export const EndNode = memo(EndNodeComponent);
