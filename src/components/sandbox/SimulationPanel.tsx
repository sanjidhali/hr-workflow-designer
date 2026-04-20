import { useState, useCallback } from 'react';
import { useWorkflowStore } from '../../store/workflowStore';
import { useWorkflowValidation } from '../../hooks/useWorkflowValidation';
import { simulateWorkflow } from '../../api/simulate';
import { exportWorkflowJSON } from '../../utils/serializer';
import { SimulationResult, ValidationResult } from '../../types/workflow';

/** Simulation panel — validates, runs, and displays workflow execution results */
export function SimulationPanel() {
  const nodes = useWorkflowStore((s) => s.nodes);
  const edges = useWorkflowStore((s) => s.edges);
  const resetWorkflow = useWorkflowStore((s) => s.resetWorkflow);
  const { validate } = useWorkflowValidation();

  const [isOpen, setIsOpen] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);

  const handleRun = useCallback(async () => {
    const vResult = validate();
    setValidationResult(vResult);
    setResult(null);

    if (!vResult.isValid) return;

    setIsRunning(true);
    try {
      const simResult = await simulateWorkflow(nodes, edges);
      setResult(simResult);
    } finally {
      setIsRunning(false);
    }
  }, [validate, nodes, edges]);

  const handleExport = useCallback(() => {
    exportWorkflowJSON(nodes, edges);
  }, [nodes, edges]);

  const handleReset = useCallback(() => {
    resetWorkflow();
    setResult(null);
    setValidationResult(null);
  }, [resetWorkflow]);

  return (
    <div className="border-t border-slate-700 bg-slate-800/50">
      {/* Toggle bar */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 flex items-center justify-between hover:bg-slate-700/30 transition-colors"
      >
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-slate-200">
            Workflow Sandbox
          </span>
          {result && (
            <span
              className={`text-xs px-2 py-0.5 rounded-full ${
                result.success
                  ? 'bg-emerald-500/20 text-emerald-400'
                  : 'bg-red-500/20 text-red-400'
              }`}
            >
              {result.success ? 'Passed' : 'Failed'}
            </span>
          )}
        </div>
        <span className="text-slate-500 text-xs">
          {isOpen ? '[v] Collapse' : '[>] Expand'}
        </span>
      </button>

      {/* Expanded content */}
      {isOpen && (
        <div className="px-4 pb-4">
          {/* Action buttons */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={handleRun}
              disabled={isRunning || nodes.length === 0}
              className="px-4 py-2 bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 
                         rounded-md text-sm font-medium hover:bg-emerald-500/30 transition-colors
                         disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isRunning ? 'Running...' : 'Run Workflow'}
            </button>
            <button
              onClick={handleExport}
              disabled={nodes.length === 0}
              className="px-4 py-2 bg-blue-500/20 border border-blue-500/40 text-blue-400 
                         rounded-md text-sm font-medium hover:bg-blue-500/30 transition-colors
                         disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Export JSON
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-2 bg-slate-600/30 border border-slate-600 text-slate-400 
                         rounded-md text-sm font-medium hover:bg-slate-600/50 transition-colors"
            >
              Reset
            </button>
          </div>

          {/* Validation errors */}
          {validationResult && validationResult.errors.length > 0 && (
            <div className="mb-4 space-y-1">
              <div className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">
                Validation
              </div>
              {validationResult.errors.map((error, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-2 text-xs px-3 py-2 rounded-md ${
                    error.type === 'error'
                      ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                      : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  }`}
                >
                  <span>{error.type === 'error' ? '[!!]' : '[!]'}</span>
                  <span>{error.message}</span>
                </div>
              ))}
            </div>
          )}

          {/* Simulation results */}
          {result && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Execution Log
                </div>
                <div className="text-xs text-slate-500">
                  Duration: {result.totalDuration}
                </div>
              </div>

              <div className="space-y-1 max-h-60 overflow-y-auto">
                {result.steps.map((step) => (
                  <div
                    key={step.stepNumber}
                    className="flex items-start gap-3 px-3 py-2 bg-slate-700/30 rounded-md"
                  >
                    {/* Step number */}
                    <span className="text-xs font-mono text-slate-500 mt-0.5 shrink-0">
                      #{step.stepNumber}
                    </span>

                    {/* Status icon */}
                    <span className="shrink-0 mt-0.5">
                      {step.status === 'completed' && (
                        <span className="text-emerald-400 text-xs">[OK]</span>
                      )}
                      {step.status === 'pending' && (
                        <span className="text-amber-400 text-xs">[WAIT]</span>
                      )}
                      {step.status === 'failed' && (
                        <span className="text-red-400 text-xs">[FAIL]</span>
                      )}
                    </span>

                    {/* Step details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-slate-200">
                          {step.label}
                        </span>
                        <span className="text-xs text-slate-600 uppercase">
                          {step.nodeType}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {step.message}
                      </p>
                    </div>

                    {/* Timestamp */}
                    <span className="text-xs text-slate-600 font-mono shrink-0">
                      {new Date(step.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Empty state */}
          {!result && !validationResult && (
            <div className="text-center py-6 text-slate-600 text-sm">
              Click "Run Workflow" to validate and simulate your workflow
            </div>
          )}
        </div>
      )}
    </div>
  );
}
