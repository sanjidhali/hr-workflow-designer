import { useCallback } from 'react';
import { ApprovalNodeData } from '../../types/workflow';
import { useWorkflowStore } from '../../store/workflowStore';
import { FormField, inputClassName, selectClassName } from './FormField';

interface ApprovalNodeFormProps {
  nodeId: string;
  data: ApprovalNodeData;
}

const APPROVER_ROLES = [
  'HR Manager',
  'Department Head',
  'Team Lead',
  'VP of Engineering',
  'CEO',
  'Finance Director',
  'Legal',
];

/** Configuration form for Approval nodes */
export function ApprovalNodeForm({ nodeId, data }: ApprovalNodeFormProps) {
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);

  const handleChange = useCallback(
    (field: keyof ApprovalNodeData, value: unknown) => {
      updateNodeData(nodeId, { [field]: value });
    },
    [nodeId, updateNodeData]
  );

  return (
    <div className="space-y-3">
      <FormField label="Title">
        <input
          className={inputClassName}
          value={data.title}
          onChange={(e) => handleChange('title', e.target.value)}
          placeholder="Approval step title"
        />
      </FormField>

      <FormField label="Approver Role">
        <select
          className={selectClassName}
          value={data.approverRole}
          onChange={(e) => handleChange('approverRole', e.target.value)}
        >
          <option value="">Select role...</option>
          {APPROVER_ROLES.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Auto-Approve Threshold">
        <input
          type="number"
          className={inputClassName}
          value={data.autoApproveThreshold}
          onChange={(e) =>
            handleChange('autoApproveThreshold', parseInt(e.target.value) || 0)
          }
          min={0}
          placeholder="0"
        />
        <p className="text-xs text-slate-500 mt-1">
          Number of prior approvals needed for auto-approval
        </p>
      </FormField>
    </div>
  );
}
