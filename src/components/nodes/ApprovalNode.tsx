import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { ApprovalNodeData } from '../../types/workflow';

/** Approval Node — represents an approval gate with role and threshold. */
function ApprovalNodeComponent({ data, selected }: NodeProps<ApprovalNodeData>) {
  return (
    <div className={`workflow-node node-approval ${selected ? 'selected' : ''}`}>
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-amber-400 !w-3 !h-3 !border-2 !border-amber-700"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-amber-400 !w-3 !h-3 !border-2 !border-amber-700"
      />
      <div className="flex items-center gap-2">
        <div>
          <div className="text-xs font-medium text-amber-300 uppercase tracking-wider">
            Approval
          </div>
          <div className="text-sm font-semibold text-white mt-0.5">
            {data.title || 'Approval'}
          </div>
        </div>
      </div>
      {data.approverRole && (
        <div className="mt-2 text-xs text-amber-200 opacity-80">
          Role: {data.approverRole}
        </div>
      )}
      {data.autoApproveThreshold > 0 && (
        <div className="mt-1 text-xs text-amber-200 opacity-80">
          Auto-approve threshold: {data.autoApproveThreshold}
        </div>
      )}
    </div>
  );
}

export const ApprovalNode = memo(ApprovalNodeComponent);
