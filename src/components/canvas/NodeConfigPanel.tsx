import { useWorkflowStore } from '../../store/workflowStore';
import { NodeFormRenderer } from '../forms/NodeFormRenderer';

/** Right-side panel showing the configuration form for the selected node */
export function NodeConfigPanel() {
  const selectedNodeId = useWorkflowStore((s) => s.selectedNodeId);
  const nodes = useWorkflowStore((s) => s.nodes);
  const setSelectedNode = useWorkflowStore((s) => s.setSelectedNode);
  const deleteNode = useWorkflowStore((s) => s.deleteNode);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  if (!selectedNode) return null;

  const typeLabels: Record<string, string> = {
    start: 'Start Node',
    task: 'Task Node',
    approval: 'Approval Node',
    automated: 'Automated Node',
    end: 'End Node',
  };

  return (
    <div className="w-80 bg-slate-800/50 border-l border-slate-700 flex flex-col shrink-0">
      {/* Header */}
      <div className="p-4 border-b border-slate-700 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-slate-200">
            {typeLabels[selectedNode.data.type] ?? 'Node Config'}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5 font-mono">
            {selectedNode.id}
          </p>
        </div>
        <button
          onClick={() => setSelectedNode(null)}
          className="text-slate-500 hover:text-slate-300 transition-colors text-lg"
          title="Close panel"
        >
          x
        </button>
      </div>

      {/* Form body */}
      <div className="flex-1 overflow-y-auto p-4">
        <NodeFormRenderer nodeId={selectedNode.id} data={selectedNode.data} />
      </div>

      {/* Footer actions */}
      <div className="p-4 border-t border-slate-700">
        <button
          onClick={() => {
            deleteNode(selectedNode.id);
          }}
          className="w-full px-3 py-2 bg-red-500/10 border border-red-500/30 text-red-400 rounded-md
                     text-sm hover:bg-red-500/20 hover:border-red-500/50 transition-colors"
        >
          Delete Node
        </button>
      </div>
    </div>
  );
}
