# HR Workflow Designer Prototype

A modular, scalable front-end prototype for an HR Workflow Designer, built using React and React Flow. This module allows HR administrators to visually create, configure, and simulate internal workflows like onboarding, leave approvals, or document verification.

## Architecture

The application is architected with a clear separation of concerns, ensuring scalability and maintainability:

- **Framework & Build Tool:** Built with React 18 and Vite for rapid development and optimized production builds. TypeScript is used throughout to enforce type safety, particularly for Node data payloads and API responses.
- **Canvas Engine (`@xyflow/react`):** Handles the core drag-and-drop graph rendering. The canvas logic is decoupled from the UI using a custom `useWorkflow` hook.
- **State Management:** React state and custom hooks (`useNodesState`, `useEdgesState`) manage the canvas graph. This avoids the overhead of heavier libraries like Redux for a localized module, while still maintaining clean, predictable state updates.
- **Domain Separation:**
  - `src/features/designer/`: Contains the core logic.
  - `src/features/designer/nodes/`: Modular custom React components for each specific node type.
  - `src/features/designer/components/`: Layout components like the Sidebar, Sandbox Panel, and Form Configuration Panel.
  - `src/api/`: An abstracted mock API layer that can be easily swapped for real REST/GraphQL endpoints.

## Design Decisions

- **Aesthetics over Frameworks:** Instead of relying on a utility-first framework like TailwindCSS, the UI is styled using vanilla CSS Modules and global CSS variables (`index.css`). This creates a tailored, premium "glassmorphism" aesthetic with soft shadows and precise color palettes without external styling bloat.
- **Dynamic Form Configuration:** The right-hand property panel (`FormPanel.tsx`) dynamically renders input fields based on the currently selected node's type. This makes extending the application to support new node types straightforward—you only need to add a new case to the render logic.
- **Sandbox Simulation Engine:** Rather than complex state machines, the mock simulation traverses the graph using an Adjacency List. It checks for fundamental errors (like missing Start/End nodes or infinite loops) and generates a human-readable execution log.

## Assumptions & Limitations

- **Mock API:** No real backend server is required. `mockApi.ts` simulates network requests using Promises and `setTimeout`. Data is not persisted across page reloads.
- **Graph Complexity:** The simulation handles linear and basic branched traversal but simplifies execution by following the first available path when multiple edges exist. Advanced conditional routing (e.g., "If auto-approve > $500 go left, else go right") is stubbed but not fully executed in the mock.
- **Authentication:** As per requirements, no user authentication or roles are enforced in this prototype.

## How to Run

1. Clone or download the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the displayed URL (usually `http://localhost:5173`) in your browser.
