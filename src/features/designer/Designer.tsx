import React, { useState, useRef, useCallback } from 'react';
import { ReactFlow, Background, Controls, MiniMap, ReactFlowProvider } from '@xyflow/react';
import { nodeTypes } from './nodes';
import { useWorkflow } from './useWorkflow';
import { Sidebar } from './components/Sidebar';
import { FormPanel } from './components/FormPanel';
import { SandboxPanel } from './components/SandboxPanel';
import { NodeType } from './types';
import { Play } from 'lucide-react';

function DesignerContent() {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    updateNodeData,
    selectedNode,
  } = useWorkflow();

  const [sandboxOpen, setSandboxOpen] = useState(false);
  const [reactFlowInstance, setReactFlowInstance] = useState<any>(null);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow') as NodeType;
      if (!type) return;

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      addNode(type, position);
    },
    [reactFlowInstance, addNode]
  );

  return (
    <div className="flex" style={{ height: '100vh', width: '100vw', overflow: 'hidden' }}>
      <Sidebar />
      
      <main className="flex-grow flex flex-col relative" style={{ backgroundColor: 'var(--color-bg-canvas)' }}>
        <header className="flex justify-between items-center p-4 bg-white border-b" style={{ borderColor: 'var(--color-border)', height: '60px' }}>
          <div>
            <h1 className="text-xl font-bold">HR Workflow Designer</h1>
            <p className="text-xs text-secondary">Drag and drop nodes to build your process</p>
          </div>
          <button className="btn btn-primary" onClick={() => setSandboxOpen(true)}>
            <Play size={16} /> Test Workflow
          </button>
        </header>

        <div className="flex-grow relative" ref={reactFlowWrapper}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onInit={setReactFlowInstance}
            onDrop={onDrop}
            onDragOver={onDragOver}
            nodeTypes={nodeTypes}
            fitView
            attributionPosition="bottom-left"
          >
            <Background color="#ccc" gap={16} />
            <Controls />
            <MiniMap nodeStrokeWidth={3} zoomable pannable />
          </ReactFlow>

          {sandboxOpen && (
            <SandboxPanel 
              nodes={nodes} 
              edges={edges} 
              onClose={() => setSandboxOpen(false)} 
            />
          )}
        </div>
      </main>

      <FormPanel selectedNode={selectedNode} updateNodeData={updateNodeData} />
    </div>
  );
}

export function Designer() {
  return (
    <ReactFlowProvider>
      <DesignerContent />
    </ReactFlowProvider>
  );
}
