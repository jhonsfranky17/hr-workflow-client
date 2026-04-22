import { Handle, Position } from '@xyflow/react';
import { Play } from 'lucide-react';
import { StartNodeData } from '../types';

interface StartNodeProps {
  data: StartNodeData;
  selected: boolean;
}

export function StartNode({ data, selected }: StartNodeProps) {
  return (
    <div className={`react-flow__node ${selected ? 'selected' : ''}`} style={{ borderColor: 'var(--color-node-start)', backgroundColor: 'var(--color-node-start-bg)' }}>
      <div className="flex items-center gap-2 p-4" style={{ color: 'var(--color-node-start)' }}>
        <Play size={20} fill="currentColor" />
        <div>
          <div className="font-bold">{data.title || 'Start'}</div>
          <div className="text-xs text-secondary">Entry Point</div>
        </div>
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="react-flow__handle"
        style={{ borderColor: 'var(--color-node-start)' }}
      />
    </div>
  );
}
