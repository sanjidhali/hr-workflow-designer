import { useCallback } from 'react';
import { TaskNodeData } from '../../types/workflow';
import { useWorkflowStore } from '../../store/workflowStore';
import { FormField, inputClassName } from './FormField';
import { KeyValueEditor } from './KeyValueEditor';

interface TaskNodeFormProps {
  nodeId: string;
  data: TaskNodeData;
}

/** Configuration form for Task nodes */
export function TaskNodeForm({ nodeId, data }: TaskNodeFormProps) {
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);

  const handleChange = useCallback(
    (field: keyof TaskNodeData, value: unknown) => {
      updateNodeData(nodeId, { [field]: value });
    },
    [nodeId, updateNodeData]
  );

  return (
    <div className="space-y-3">
      <FormField label="Title" required>
        <input
          className={inputClassName}
          value={data.title}
          onChange={(e) => handleChange('title', e.target.value)}
          placeholder="Task title"
        />
      </FormField>

      <FormField label="Description">
        <textarea
          className={`${inputClassName} min-h-[60px] resize-y`}
          value={data.description}
          onChange={(e) => handleChange('description', e.target.value)}
          placeholder="Task description"
          rows={3}
        />
      </FormField>

      <FormField label="Assignee">
        <input
          className={inputClassName}
          value={data.assignee}
          onChange={(e) => handleChange('assignee', e.target.value)}
          placeholder="e.g. john.doe@company.com"
        />
      </FormField>

      <FormField label="Due Date">
        <input
          type="date"
          className={inputClassName}
          value={data.dueDate}
          onChange={(e) => handleChange('dueDate', e.target.value)}
        />
      </FormField>

      <FormField label="Custom Fields">
        <KeyValueEditor
          entries={data.customFields}
          onChange={(entries) => handleChange('customFields', entries)}
          keyPlaceholder="Field name"
          valuePlaceholder="Value"
        />
      </FormField>
    </div>
  );
}
