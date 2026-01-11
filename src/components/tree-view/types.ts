export interface TreeNode {
  id: string;
  name: string;
  children?: TreeNode[];
  isExpanded?: boolean;
  isLoading?: boolean;
  parentId?: string;
  level: number;
}

export interface TreeState {
  nodes: Map<string, TreeNode>;
  rootNodes: string[];
}

export interface TreeNodeActions {
  toggleExpand: (nodeId: string) => void;
  addNode: (parentId: string, name: string) => void;
  removeNode: (nodeId: string) => void;
  updateNodeName: (nodeId: string, name: string) => void;
  moveNode: (nodeId: string, newParentId: string, index?: number) => void;
  loadChildren: (nodeId: string) => Promise<void>;
}

export interface DragDropData {
  nodeId: string;
  parentId?: string;
  index: number;
}
