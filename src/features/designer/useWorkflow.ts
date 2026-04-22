import { useCallback, useState } from 'react';
import { 
  useNodesState, 
  useEdgesState, 
  addEdge, 
  Connection, 
  Edge,
  NodeChange
} from '@xyflow/react';
import { v4 as uuidv4 } from 'uuid';
import { WorkflowNode, WorkflowEdge, NodeType, WorkflowNodeData } from './types';

const initialNodes: WorkflowNode[] = [];
const initialEdges: WorkflowEdge[] = [];

export function useWorkflow() {
  const [nodes, setNodes, onNodesChange] = useNodesState<WorkflowNode>(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  const onConnect = useCallback(
    (params: Connection | Edge) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const addNode = useCallback((type: NodeType, position: { x: number, y: number }) => {
    const id = uuidv4();
    
    // Default data based on type
    let data: WorkflowNodeData = { title: `New ${type.replace('Node', '')}` };
    if (type === 'startNode') {
      data = { title: 'Start', metadata: {} };
    } else if (type === 'endNode') {
      data = { title: 'End', isSummary: true, endMessage: 'Process Completed' };
    } else if (type === 'taskNode') {
      data = { title: 'New Task', assignee: '', dueDate: '' };
    } else if (type === 'approvalNode') {
      data = { title: 'Approval Step', approverRole: 'Manager', autoApproveThreshold: 0 };
    } else if (type === 'automatedNode') {
      data = { title: 'Automated Action', actionId: '', actionParams: {} };
    }

    const newNode: WorkflowNode = {
      id,
      type,
      position,
      data,
    };
    setNodes((nds) => nds.concat(newNode));
  }, [setNodes]);

  const updateNodeData = useCallback((id: string, newData: Partial<WorkflowNodeData>) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === id) {
          return { ...node, data: { ...node.data, ...newData } as WorkflowNodeData };
        }
        return node;
      })
    );
  }, [setNodes]);

  const handleNodesChange = useCallback((changes: NodeChange<WorkflowNode>[]) => {
    onNodesChange(changes);
    
    // Handle selection changes
    const selectionChange = changes.find((c) => c.type === 'select');
    if (selectionChange && selectionChange.type === 'select') {
      if (selectionChange.selected) {
        setSelectedNodeId(selectionChange.id);
      } else {
        // If the deselected node is currently selected, clear it
        setSelectedNodeId((prev) => prev === selectionChange.id ? null : prev);
      }
    }
    
    // Handle removal
    const removeChange = changes.find((c) => c.type === 'remove');
    if (removeChange && removeChange.type === 'remove') {
      if (selectedNodeId === removeChange.id) {
        setSelectedNodeId(null);
      }
    }

  }, [onNodesChange, selectedNodeId]);

  return {
    nodes,
    edges,
    onNodesChange: handleNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    updateNodeData,
    selectedNodeId,
    selectedNode: nodes.find(n => n.id === selectedNodeId) || null,
  };
}
