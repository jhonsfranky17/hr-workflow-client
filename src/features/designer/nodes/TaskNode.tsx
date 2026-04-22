import { Handle, Position } from '@xyflow/react';
import { ClipboardList } from 'lucide-react';
import { TaskNodeData } from '../types';

interface TaskNodeProps {
  data: TaskNodeData;
  selected: boolean;
}

export function TaskNode({ data, selected }: TaskNodeProps) {
  return (
    <div className={`react-flow__node ${selected ? 'selected' : ''}`} style={{ borderColor: 'var(--color-node-task)' }}>
      <Handle type="target" position={Position.Top} className="react-flow__handle" style={{ borderColor: 'var(--color-node-task)' }} />
      <div className="flex-col">
        <div className="flex items-center gap-2 p-4" style={{ backgroundColor: 'var(--color-node-task-bg)', borderBottom: '1px solid var(--color-border)' }}>
          <ClipboardList size={20} color="var(--color-node-task)" />
          <div>
            <div className="font-bold">{data.title || 'Task'}</div>
            <div className="text-xs text-secondary">Human Action</div>
          </div>
        </div>
        <div className="p-4 flex flex-col gap-2">
          {data.assignee && (
            <div className="text-xs">
              <span className="font-medium">Assignee:</span> {data.assignee}
            </div>
          )}
          {data.dueDate && (
            <div className="text-xs">
              <span className="font-medium">Due:</span> {data.dueDate}
            </div>
          )}
          {!data.assignee && !data.dueDate && (
            <div className="text-xs text-secondary italic">Unassigned task</div>
          )}
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} className="react-flow__handle" style={{ borderColor: 'var(--color-node-task)' }} />
    </div>
  );
}
