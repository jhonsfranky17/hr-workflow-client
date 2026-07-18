import { Handle, Position } from '@xyflow/react';
import { UserCheck } from 'lucide-react';
import { ApprovalNodeData } from '../types';

interface ApprovalNodeProps {
  data: ApprovalNodeData;
  selected: boolean;
}

export function ApprovalNode({ data, selected }: ApprovalNodeProps) {
  return (
    <div className={`node-card ${selected ? 'selected' : ''}`} style={{ borderColor: 'var(--color-node-approval)' }}>
      <Handle type="target" position={Position.Top} style={{ borderColor: 'var(--color-node-approval)' }} />
      <div className="flex-col">
        <div className="flex items-center gap-2 p-4" style={{ backgroundColor: 'var(--color-node-approval-bg)', borderBottom: '1px solid var(--color-border)' }}>
          <UserCheck size={20} color="var(--color-node-approval)" />
          <div>
            <div className="font-bold">{data.title || 'Approval'}</div>
            <div className="text-xs text-secondary">Decision Step</div>
          </div>
        </div>
        <div className="p-4 flex flex-col gap-2 text-xs">
          <div>
            <span className="font-medium text-secondary">Approver:</span> {data.approverRole || 'Unassigned'}
          </div>
          {(data.autoApproveThreshold ?? 0) > 0 && (
            <div className="text-emerald-600 font-medium">
              Auto-approve &lt; {data.autoApproveThreshold}
            </div>
          )}
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} style={{ borderColor: 'var(--color-node-approval)' }} />
    </div>
  );
}
