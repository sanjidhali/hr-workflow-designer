import { useCallback } from 'react';
import { EndNodeData } from '../../types/workflow';
import { useWorkflowStore } from '../../store/workflowStore';
import { FormField, inputClassName } from './FormField';

interface EndNodeFormProps {
  nodeId: string;
  data: EndNodeData;
}

/** Configuration form for End nodes */
export function EndNodeForm({ nodeId, data }: EndNodeFormProps) {
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);

  const handleChange = useCallback(
    (field: keyof EndNodeData, value: unknown) => {
      updateNodeData(nodeId, { [field]: value });
    },
    [nodeId, updateNodeData]
  );

  return (
    <div className="space-y-3">
      <FormField label="End Message">
        <input
          className={inputClassName}
          value={data.endMessage}
          onChange={(e) => handleChange('endMessage', e.target.value)}
          placeholder="Workflow completion message"
        />
      </FormField>

      <FormField label="Show Summary">
        <label className="flex items-center gap-3 cursor-pointer">
          <div className="relative">
            <input
              type="checkbox"
              checked={data.showSummary}
              onChange={(e) => handleChange('showSummary', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-slate-600 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-500" />
          </div>
          <span className="text-sm text-slate-300">
            {data.showSummary ? 'Enabled' : 'Disabled'}
          </span>
        </label>
        <p className="text-xs text-slate-500 mt-1">
          Display a summary of all executed steps at the end
        </p>
      </FormField>
    </div>
  );
}
