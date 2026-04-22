import React from 'react';
import { Play, ClipboardList, UserCheck, Zap, Flag } from 'lucide-react';
import { NodeType } from '../types';

export function Sidebar() {
  const onDragStart = (event: React.DragEvent, nodeType: NodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  const nodeTypes = [
    { type: 'startNode', label: 'Start Event', icon: <Play size={18} />, color: 'var(--color-node-start)' },
    { type: 'taskNode', label: 'Human Task', icon: <ClipboardList size={18} />, color: 'var(--color-node-task)' },
    { type: 'approvalNode', label: 'Approval', icon: <UserCheck size={18} />, color: 'var(--color-node-approval)' },
    { type: 'automatedNode', label: 'Automated Step', icon: <Zap size={18} />, color: 'var(--color-node-automated)' },
    { type: 'endNode', label: 'End Event', icon: <Flag size={18} />, color: 'var(--color-node-end)' },
  ];

  return (
    <aside style={{ width: '250px', borderRight: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)', display: 'flex', flexDirection: 'column' }}>
      <div className="p-4" style={{ borderBottom: '1px solid var(--color-border)' }}>
        <h2 className="font-bold text-lg">Toolbox</h2>
        <p className="text-xs text-secondary mt-1">Drag nodes to the canvas</p>
      </div>
      <div className="p-4 flex flex-col gap-2 flex-grow overflow-y-auto">
        {nodeTypes.map((nt) => (
          <div
            key={nt.type}
            className="flex items-center gap-3 p-3 cursor-grab bg-white rounded-md border"
            style={{ borderColor: 'var(--color-border)', transition: 'all 0.2s' }}
            onDragStart={(event) => onDragStart(event, nt.type as NodeType)}
            draggable
            onMouseOver={(e) => (e.currentTarget.style.borderColor = nt.color)}
            onMouseOut={(e) => (e.currentTarget.style.borderColor = 'var(--color-border)')}
          >
            <div style={{ color: nt.color }}>{nt.icon}</div>
            <span className="text-sm font-medium">{nt.label}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}
