import { useState } from 'react';
import { Play, X, CheckCircle, AlertTriangle, Loader2 } from 'lucide-react';
import { WorkflowNode, WorkflowEdge, SimulationResult } from '../types';
import { mockApi } from '../../../api/mockApi';

interface SandboxPanelProps {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  onClose: () => void;
}

export function SandboxPanel({ nodes, edges, onClose }: SandboxPanelProps) {
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<SimulationResult | null>(null);

  const runSimulation = async () => {
    setRunning(true);
    setResult(null);
    try {
      const res = await mockApi.simulateWorkflow(nodes, edges);
      setResult(res);
    } catch (e) {
      setResult({ success: false, logs: [], error: 'Unexpected error during simulation.' });
    } finally {
      setRunning(false);
    }
  };

  return (
    <div style={{
      position: 'absolute',
      bottom: '1rem',
      right: '1rem',
      width: '400px',
      maxHeight: '60vh',
      backgroundColor: 'var(--color-surface)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-lg)',
      border: '1px solid var(--color-border)',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 1000,
      overflow: 'hidden'
    }}>
      <div className="flex items-center justify-between p-4" style={{ borderBottom: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg-app)' }}>
        <h3 className="font-bold flex items-center gap-2">
          <Play size={18} className="text-primary" /> Sandbox Simulation
        </h3>
        <button onClick={onClose} className="p-1 hover:bg-slate-200 rounded-md transition-colors border-none bg-transparent cursor-pointer">
          <X size={18} />
        </button>
      </div>
      
      <div className="p-4 flex-grow overflow-y-auto bg-slate-50">
        {!result && !running && (
          <div className="text-center py-8 text-secondary">
            <p className="text-sm">Click "Run Simulation" to test your workflow configuration.</p>
          </div>
        )}

        {running && (
          <div className="flex flex-col items-center justify-center py-8 text-primary">
            <Loader2 className="animate-spin mb-2" size={32} />
            <span className="text-sm font-medium">Running Simulation...</span>
          </div>
        )}

        {result && (
          <div className="flex flex-col gap-3">
            {result.error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-md flex items-start gap-2 text-sm">
                <AlertTriangle size={18} className="shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">Simulation Failed</div>
                  <div>{result.error}</div>
                </div>
              </div>
            )}
            
            {result.success && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-md flex items-start gap-2 text-sm">
                <CheckCircle size={18} className="shrink-0 mt-0.5" />
                <div className="font-bold mt-0.5">Simulation Successful</div>
              </div>
            )}

            {result.logs.length > 0 && (
              <div className="mt-2">
                <h4 className="text-xs font-bold text-secondary mb-2 uppercase tracking-wide">Execution Log</h4>
                <div className="bg-slate-900 text-slate-300 font-mono text-xs p-3 rounded-md overflow-x-auto">
                  {result.logs.map((log, i) => (
                    <div key={i} className="mb-1 leading-relaxed">
                      <span className="text-slate-500 mr-2">{String(i + 1).padStart(2, '0')}</span>
                      {log.startsWith('⚠️') ? <span className="text-yellow-400">{log}</span> : 
                       log.startsWith('✅') ? <span className="text-emerald-400">{log}</span> : 
                       log}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="p-4" style={{ borderTop: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)' }}>
        <button 
          className="btn btn-primary w-full flex justify-center" 
          onClick={runSimulation}
          disabled={running}
        >
          {running ? 'Running...' : 'Run Simulation'}
        </button>
      </div>
    </div>
  );
}
