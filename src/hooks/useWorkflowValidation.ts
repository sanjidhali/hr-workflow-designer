import { useCallback, useMemo } from 'react';
import { useWorkflowStore } from '../store/workflowStore';
import { validateWorkflow } from '../utils/validation';
import { ValidationResult } from '../types/workflow';

/** Hook that provides workflow validation against the current store state */
export function useWorkflowValidation() {
  const nodes = useWorkflowStore((s) => s.nodes);
  const edges = useWorkflowStore((s) => s.edges);

  const validate = useCallback((): ValidationResult => {
    return validateWorkflow(nodes, edges);
  }, [nodes, edges]);

  const validationResult = useMemo(() => validate(), [validate]);

  return { validate, validationResult };
}
