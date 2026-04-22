import { Handle, Position } from '@xyflow/react';
import { Flag } from 'lucide-react';
import { EndNodeData } from '../types';

interface EndNodeProps {
  data: EndNodeData;
  selected: boolean;
}

export function EndNode({ data, selected }: EndNodeProps) {
  return (
    <div className={`react-flow__node ${selected ? 'selected' : ''}`} style={{ borderColor: 'var(--color-node-end)', backgroundColor: 'var(--color-node-end-bg)' }}>
      <Handle type="target" position={Position.Top} className="react-flow__handle" style={{ borderColor: 'var(--color-node-end)' }} />
      <div className="flex items-center gap-2 p-4" style={{ color: 'var(--color-node-end)' }}>
        <Flag size={20} fill="currentColor" />
        <div>
          <div className="font-bold">{data.title || 'End'}</div>
          <div className="text-xs text-secondary">{data.endMessage || 'Workflow Completed'}</div>
        </div>
      </div>
    </div>
  );
}
