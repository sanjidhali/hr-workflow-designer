import { useCallback } from 'react';
import { StartNodeData } from '../../types/workflow';
import { useWorkflowStore } from '../../store/workflowStore';
import { FormField, inputClassName } from './FormField';
import { KeyValueEditor } from './KeyValueEditor';

interface StartNodeFormProps {
  nodeId: string;
  data: StartNodeData;
}

/** Configuration form for Start nodes */
export function StartNodeForm({ nodeId, data }: StartNodeFormProps) {
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);

  const handleChange = useCallback(
    (field: keyof StartNodeData, value: unknown) => {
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
          placeholder="Workflow start title"
        />
      </FormField>

      <FormField label="Metadata">
        <KeyValueEditor
          entries={data.metadata}
          onChange={(entries) => handleChange('metadata', entries)}
          keyPlaceholder="Key"
          valuePlaceholder="Value"
        />
      </FormField>
    </div>
  );
}
