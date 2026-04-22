import React, { useEffect, useState } from 'react';
import { WorkflowNode, MockAction } from '../types';
import { mockApi } from '../../../api/mockApi';

interface FormPanelProps {
  selectedNode: WorkflowNode | null;
  updateNodeData: (id: string, data: any) => void;
}

export function FormPanel({ selectedNode, updateNodeData }: FormPanelProps) {
  const [actions, setActions] = useState<MockAction[]>([]);
  const [loadingActions, setLoadingActions] = useState(false);

  useEffect(() => {
    if (selectedNode?.type === 'automatedNode' && actions.length === 0) {
      setLoadingActions(true);
      mockApi.getAutomations().then((data) => {
        setActions(data);
        setLoadingActions(false);
      });
    }
  }, [selectedNode?.type, actions.length]);

  if (!selectedNode) {
    return (
      <aside style={{ width: '300px', borderLeft: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)', padding: '1rem' }}>
        <div className="text-secondary text-sm text-center mt-10">Select a node to edit its properties</div>
      </aside>
    );
  }

  const { id, type, data } = selectedNode;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    updateNodeData(id, { [e.target.name]: e.target.value });
  };

  const handleToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateNodeData(id, { [e.target.name]: e.target.checked });
  };

  const renderFields = () => {
    switch (type) {
      case 'startNode':
        return (
          <>
            <div className="mt-4">
              <label className="label">Title</label>
              <input type="text" name="title" className="input" value={data.title} onChange={handleChange} />
            </div>
            {/* Future metadata fields can go here */}
          </>
        );
      case 'taskNode':
        return (
          <>
            <div className="mt-4">
              <label className="label">Title (Required)</label>
              <input type="text" name="title" className="input" value={data.title} onChange={handleChange} required />
            </div>
            <div className="mt-4">
              <label className="label">Description</label>
              <input type="text" name="description" className="input" value={data.description || ''} onChange={handleChange} />
            </div>
            <div className="mt-4">
              <label className="label">Assignee</label>
              <input type="text" name="assignee" className="input" value={(data as any).assignee || ''} onChange={handleChange} />
            </div>
            <div className="mt-4">
              <label className="label">Due Date</label>
              <input type="date" name="dueDate" className="input" value={(data as any).dueDate || ''} onChange={handleChange} />
            </div>
          </>
        );
      case 'approvalNode':
        return (
          <>
            <div className="mt-4">
              <label className="label">Title</label>
              <input type="text" name="title" className="input" value={data.title} onChange={handleChange} />
            </div>
            <div className="mt-4">
              <label className="label">Approver Role</label>
              <select name="approverRole" className="input" value={(data as any).approverRole || 'Manager'} onChange={handleChange}>
                <option value="Manager">Manager</option>
                <option value="Director">Director</option>
                <option value="HRBP">HRBP</option>
                <option value="Finance">Finance</option>
              </select>
            </div>
            <div className="mt-4">
              <label className="label">Auto-Approve Threshold ($ or days)</label>
              <input type="number" name="autoApproveThreshold" className="input" value={(data as any).autoApproveThreshold || 0} onChange={handleChange} />
            </div>
          </>
        );
      case 'automatedNode': {
        const automatedData = data as any;
        const selectedAction = actions.find(a => a.id === automatedData.actionId);
        
        return (
          <>
            <div className="mt-4">
              <label className="label">Title</label>
              <input type="text" name="title" className="input" value={data.title} onChange={handleChange} />
            </div>
            <div className="mt-4">
              <label className="label">Action</label>
              {loadingActions ? (
                <div className="text-xs text-secondary">Loading actions...</div>
              ) : (
                <select name="actionId" className="input" value={automatedData.actionId || ''} onChange={handleChange}>
                  <option value="" disabled>Select an action</option>
                  {actions.map(a => <option key={a.id} value={a.id}>{a.label}</option>)}
                </select>
              )}
            </div>
            {selectedAction && selectedAction.params.length > 0 && (
              <div className="mt-4 p-3 bg-slate-50 border rounded-md">
                <div className="label mb-2">Action Parameters</div>
                {selectedAction.params.map(param => (
                  <div key={param} className="mb-2 last:mb-0">
                    <label className="label" style={{ textTransform: 'none' }}>{param}</label>
                    <input 
                      type="text" 
                      className="input" 
                      value={(automatedData.actionParams && automatedData.actionParams[param]) || ''} 
                      onChange={(e) => {
                        updateNodeData(id, {
                          actionParams: {
                            ...automatedData.actionParams,
                            [param]: e.target.value
                          }
                        });
                      }} 
                    />
                  </div>
                ))}
              </div>
            )}
          </>
        );
      }
      case 'endNode':
        return (
          <>
            <div className="mt-4">
              <label className="label">Title</label>
              <input type="text" name="title" className="input" value={data.title} onChange={handleChange} />
            </div>
            <div className="mt-4">
              <label className="label">End Message</label>
              <input type="text" name="endMessage" className="input" value={(data as any).endMessage || ''} onChange={handleChange} />
            </div>
            <div className="mt-4 flex items-center gap-2">
              <input type="checkbox" name="isSummary" id="isSummary" checked={(data as any).isSummary || false} onChange={handleToggle} />
              <label htmlFor="isSummary" className="label m-0" style={{ textTransform: 'none', cursor: 'pointer' }}>Generate Summary Report</label>
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <aside style={{ width: '300px', borderLeft: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)', display: 'flex', flexDirection: 'column' }}>
      <div className="p-4" style={{ borderBottom: '1px solid var(--color-border)' }}>
        <h2 className="font-bold text-lg">Configuration</h2>
        <p className="text-xs text-secondary mt-1 uppercase">{type}</p>
      </div>
      <div className="p-4 flex-grow overflow-y-auto">
        {renderFields()}
      </div>
    </aside>
  );
}
