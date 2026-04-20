import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { AutomatedNodeData } from '../../types/workflow';

/** Automated Node — runs an automated action (e.g. send email, generate doc). */
function AutomatedNodeComponent({ data, selected }: NodeProps<AutomatedNodeData>) {
  return (
    <div className={`workflow-node node-automated ${selected ? 'selected' : ''}`}>
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-violet-400 !w-3 !h-3 !border-2 !border-violet-700"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-violet-400 !w-3 !h-3 !border-2 !border-violet-700"
      />
      <div className="flex items-center gap-2">
        <div>
          <div className="text-xs font-medium text-violet-300 uppercase tracking-wider">
            Automated
          </div>
          <div className="text-sm font-semibold text-white mt-0.5">
            {data.title || 'Automation'}
          </div>
        </div>
      </div>
      {data.actionId && (
        <div className="mt-2 text-xs text-violet-200 opacity-80">
          Action: {data.actionId}
        </div>
      )}
      {Object.keys(data.parameters).length > 0 && (
        <div className="mt-1 text-xs text-violet-200 opacity-70">
          {Object.keys(data.parameters).length} parameter(s)
        </div>
      )}
    </div>
  );
}

export const AutomatedNode = memo(AutomatedNodeComponent);
