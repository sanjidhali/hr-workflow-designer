import { ReactFlowProvider } from 'reactflow';
import { Sidebar } from './components/sidebar/Sidebar';
import { WorkflowCanvas } from './components/canvas/WorkflowCanvas';
import { NodeConfigPanel } from './components/canvas/NodeConfigPanel';
import { SimulationPanel } from './components/sandbox/SimulationPanel';

/** Root application layout */
export default function App() {
  return (
    <ReactFlowProvider>
      <div className="h-screen w-screen flex flex-col overflow-hidden">
        {/* Top header */}
        <header className="h-12 bg-slate-800/80 border-b border-slate-700 flex items-center px-4 shrink-0">
          <div className="flex items-center gap-3">
            <h1 className="text-sm font-bold text-slate-100 tracking-wide">
              HR Workflow Designer
            </h1>
          </div>
          <div className="ml-auto text-xs text-slate-600">
            v1.0.0
          </div>
        </header>

        {/* Main content area */}
        <div className="flex flex-1 overflow-hidden">
          {/* Left sidebar — node palette */}
          <Sidebar />

          {/* Center — canvas + simulation panel */}
          <div className="flex-1 flex flex-col overflow-hidden">
            <WorkflowCanvas />
            <SimulationPanel />
          </div>

          {/* Right panel — node config (conditional) */}
          <NodeConfigPanel />
        </div>
      </div>
    </ReactFlowProvider>
  );
}
