import { Handle, Position } from '@xyflow/react';
import { Zap } from 'lucide-react';
import { AutomatedNodeData } from '../types';

interface AutomatedNodeProps {
  data: AutomatedNodeData;
  selected: boolean;
}

export function AutomatedNode({ data, selected }: AutomatedNodeProps) {
  return (
    <div className={`react-flow__node ${selected ? 'selected' : ''}`} style={{ borderColor: 'var(--color-node-automated)' }}>
      <Handle type="target" position={Position.Top} className="react-flow__handle" style={{ borderColor: 'var(--color-node-automated)' }} />
      <div className="flex-col">
        <div className="flex items-center gap-2 p-4" style={{ backgroundColor: 'var(--color-node-automated-bg)', borderBottom: '1px solid var(--color-border)' }}>
          <Zap size={20} color="var(--color-node-automated)" />
          <div>
            <div className="font-bold">{data.title || 'Automated Action'}</div>
            <div className="text-xs text-secondary">System Task</div>
          </div>
        </div>
        <div className="p-4 flex flex-col gap-2 text-xs">
          <div>
            <span className="font-medium text-secondary">Action:</span> {data.actionId || 'None configured'}
          </div>
          {data.actionParams && Object.keys(data.actionParams).length > 0 && (
            <div className="mt-1">
              {Object.entries(data.actionParams).map(([k, v]) => (
                <div key={k} className="text-[10px] bg-slate-100 p-1 rounded mt-1 overflow-hidden text-ellipsis whitespace-nowrap">
                  <span className="font-medium">{k}:</span> {v}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} className="react-flow__handle" style={{ borderColor: 'var(--color-node-automated)' }} />
    </div>
  );
}
