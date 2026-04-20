import { useCallback, useEffect, useState } from 'react';
import { AutomatedNodeData, AutomationAction } from '../../types/workflow';
import { useWorkflowStore } from '../../store/workflowStore';
import { fetchAutomations } from '../../api/automations';
import { FormField, inputClassName, selectClassName } from './FormField';

interface AutomatedNodeFormProps {
  nodeId: string;
  data: AutomatedNodeData;
}

/** Configuration form for Automated nodes — loads actions from mock API */
export function AutomatedNodeForm({ nodeId, data }: AutomatedNodeFormProps) {
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);
  const [actions, setActions] = useState<AutomationAction[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch available automations on mount
  useEffect(() => {
    let cancelled = false;
    fetchAutomations().then((result) => {
      if (!cancelled) {
        setActions(result);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const selectedAction = actions.find((a) => a.id === data.actionId);

  const handleChange = useCallback(
    (field: keyof AutomatedNodeData, value: unknown) => {
      updateNodeData(nodeId, { [field]: value });
    },
    [nodeId, updateNodeData]
  );

  const handleActionChange = useCallback(
    (actionId: string) => {
      const action = actions.find((a) => a.id === actionId);
      // Reset parameters when action changes
      const params: Record<string, string> = {};
      if (action) {
        action.params.forEach((p) => {
          params[p] = data.parameters[p] ?? '';
        });
      }
      updateNodeData(nodeId, { actionId, parameters: params });
    },
    [nodeId, actions, data.parameters, updateNodeData]
  );

  const handleParamChange = useCallback(
    (paramName: string, value: string) => {
      handleChange('parameters', { ...data.parameters, [paramName]: value });
    },
    [data.parameters, handleChange]
  );

  return (
    <div className="space-y-3">
      <FormField label="Title">
        <input
          className={inputClassName}
          value={data.title}
          onChange={(e) => handleChange('title', e.target.value)}
          placeholder="Automation title"
        />
      </FormField>

      <FormField label="Action">
        {loading ? (
          <div className="text-xs text-slate-500 py-2">Loading actions...</div>
        ) : (
          <select
            className={selectClassName}
            value={data.actionId}
            onChange={(e) => handleActionChange(e.target.value)}
          >
            <option value="">Select action...</option>
            {actions.map((action) => (
              <option key={action.id} value={action.id}>
                {action.label}
              </option>
            ))}
          </select>
        )}
      </FormField>

      {/* Dynamic parameters based on selected action */}
      {selectedAction && selectedAction.params.length > 0 && (
        <div className="border-t border-slate-700 pt-3">
          <div className="text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider">
            Parameters
          </div>
          {selectedAction.params.map((param) => (
            <FormField key={param} label={param}>
              <input
                className={inputClassName}
                value={data.parameters[param] ?? ''}
                onChange={(e) => handleParamChange(param, e.target.value)}
                placeholder={`Enter ${param}`}
              />
            </FormField>
          ))}
        </div>
      )}
    </div>
  );
}
