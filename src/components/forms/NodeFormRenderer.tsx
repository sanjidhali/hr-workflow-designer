import { WorkflowNodeData } from '../../types/workflow';
import { StartNodeForm } from './StartNodeForm';
import { TaskNodeForm } from './TaskNodeForm';
import { ApprovalNodeForm } from './ApprovalNodeForm';
import { AutomatedNodeForm } from './AutomatedNodeForm';
import { EndNodeForm } from './EndNodeForm';

interface NodeFormRendererProps {
  nodeId: string;
  data: WorkflowNodeData;
}

/** Dynamically renders the correct form based on node type */
export function NodeFormRenderer({ nodeId, data }: NodeFormRendererProps) {
  switch (data.type) {
    case 'start':
      return <StartNodeForm nodeId={nodeId} data={data} />;
    case 'task':
      return <TaskNodeForm nodeId={nodeId} data={data} />;
    case 'approval':
      return <ApprovalNodeForm nodeId={nodeId} data={data} />;
    case 'automated':
      return <AutomatedNodeForm nodeId={nodeId} data={data} />;
    case 'end':
      return <EndNodeForm nodeId={nodeId} data={data} />;
    default:
      return (
        <div className="text-sm text-slate-500">
          No configuration available for this node type.
        </div>
      );
  }
}
