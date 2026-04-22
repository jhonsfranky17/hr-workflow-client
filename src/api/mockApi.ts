import { MockAction, SimulationResult, WorkflowNode, WorkflowEdge } from '../features/designer/types';

const MOCK_ACTIONS: MockAction[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'update_status', label: 'Update Status', params: ['status'] },
  { id: 'notify_slack', label: 'Notify Slack', params: ['channel', 'message'] },
];

export const mockApi = {
  getAutomations: async (): Promise<MockAction[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(MOCK_ACTIONS), 300); // 300ms delay to simulate network
    });
  },

  simulateWorkflow: async (nodes: WorkflowNode[], edges: WorkflowEdge[]): Promise<SimulationResult> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const logs: string[] = [];
        
        // 1. Basic Validations
        const startNodes = nodes.filter(n => n.type === 'startNode');
        const endNodes = nodes.filter(n => n.type === 'endNode');
        
        if (startNodes.length === 0) {
          return resolve({ logs, success: false, error: 'Workflow must have at least one Start Node.' });
        }
        if (endNodes.length === 0) {
          return resolve({ logs, success: false, error: 'Workflow must have at least one End Node.' });
        }
        
        // 2. Simple Graph Traversal Simulation
        const adjList = new Map<string, string[]>();
        edges.forEach(e => {
          if (!adjList.has(e.source)) adjList.set(e.source, []);
          adjList.get(e.source)!.push(e.target);
        });

        // Start traversal from the first start node found
        let currentId: string | undefined = startNodes[0].id;
        const visited = new Set<string>();

        while (currentId) {
          if (visited.has(currentId)) {
            logs.push(`⚠️ Detected a cycle at Node ID: ${currentId}. Stopping simulation.`);
            return resolve({ logs, success: false, error: 'Cycle detected in workflow.' });
          }
          visited.add(currentId);

          const currentNode = nodes.find(n => n.id === currentId);
          if (!currentNode) {
            logs.push(`⚠️ Node ID ${currentId} not found.`);
            break;
          }

          logs.push(`[${currentNode.type}] Executing: ${currentNode.data.title}`);

          if (currentNode.type === 'endNode') {
            logs.push(`✅ Workflow reached the end: ${currentNode.data.endMessage || 'Completed.'}`);
            break;
          }

          const nextNodes = adjList.get(currentId);
          if (!nextNodes || nextNodes.length === 0) {
            logs.push(`⚠️ Workflow stopped abruptly. Node ${currentNode.data.title} has no outgoing connections.`);
            break;
          }

          // In a real simulation, branching logic would exist. Here we take the first path for simplicity.
          currentId = nextNodes[0];
        }

        const unvisitedCount = nodes.length - visited.size;
        if (unvisitedCount > 0) {
          logs.push(`ℹ️ Note: ${unvisitedCount} node(s) were unreachable during this path simulation.`);
        }

        resolve({ logs, success: true });
      }, 800); // 800ms delay to simulate complex execution
    });
  }
};
