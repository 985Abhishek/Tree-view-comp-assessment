import type { TreeNode } from '../types';


export const generateId = (): string => {
  return `node_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};


export const createNode = (
  name: string,
  parentId?: string,
  level: number = 0
): TreeNode => {
  return {
    id: generateId(),
    name,
    children: [],
    isExpanded: false,
    isLoading: false,
    parentId,
    level,
  };
};


export const findNode = (nodes: Map<string, TreeNode>, nodeId: string): TreeNode | null => {
  return nodes.get(nodeId) || null;
};


export const getAllChildrenIds = (nodes: Map<string, TreeNode>, nodeId: string): string[] => {
  const node = nodes.get(nodeId);
  if (!node || !node.children) return [];

  const childrenIds: string[] = [];
  const stack = [...(node.children.map(child => child.id) || [])];

  while (stack.length > 0) {
    const currentId = stack.pop()!;
    childrenIds.push(currentId);
    const currentNode = nodes.get(currentId);
    if (currentNode?.children) {
      stack.push(...currentNode.children.map(child => child.id));
    }
  }

  return childrenIds;
};


export const addNodeToParent = (
  nodes: Map<string, TreeNode>,
  parentId: string,
  nodeName: string
): Map<string, TreeNode> => {
  const newNodes = new Map(nodes);
  const parent = newNodes.get(parentId);

  if (!parent) return newNodes;

  const newNode = createNode(nodeName, parentId, parent.level + 1);

 
  if (!parent.children) {
    parent.children = [];
  }
  parent.children.push(newNode);

  newNodes.set(newNode.id, newNode);

  return newNodes;
};


export const removeNodeAndChildren = (
  nodes: Map<string, TreeNode>,
  nodeId: string,
  rootNodes: string[]
): { nodes: Map<string, TreeNode>; rootNodes: string[] } => {
  const newNodes = new Map(nodes);
  const childrenIds = getAllChildrenIds(newNodes, nodeId);


  [nodeId, ...childrenIds].forEach(id => {
    newNodes.delete(id);
  });

  const node = nodes.get(nodeId);
  if (node?.parentId) {
    const parent = newNodes.get(node.parentId);
    if (parent?.children) {
      parent.children = parent.children.filter(child => child.id !== nodeId);
    }
  } else {
    const newRootNodes = rootNodes.filter(id => id !== nodeId);
    return { nodes: newNodes, rootNodes: newRootNodes };
  }

  return { nodes: newNodes, rootNodes };
};


export const updateNodeName = (
  nodes: Map<string, TreeNode>,
  nodeId: string,
  newName: string
): Map<string, TreeNode> => {
  const newNodes = new Map(nodes);
  const node = newNodes.get(nodeId);

  if (node) {
    newNodes.set(nodeId, { ...node, name: newName });
  }

  return newNodes;
};

/**
 * Toggle node expansion
 */
export const toggleNodeExpansion = (
  nodes: Map<string, TreeNode>,
  nodeId: string
): Map<string, TreeNode> => {
  const newNodes = new Map(nodes);
  const node = newNodes.get(nodeId);

  if (node) {
    newNodes.set(nodeId, { ...node, isExpanded: !node.isExpanded });
  }

  return newNodes;
};


export const moveNode = (
  nodes: Map<string, TreeNode>,
  nodeId: string,
  newParentId: string,
  index?: number
): Map<string, TreeNode> => {
  const newNodes = new Map(nodes);
  const node = newNodes.get(nodeId);

  if (!node) return newNodes;

  // Remove from old parent
  if (node.parentId) {
    const oldParent = newNodes.get(node.parentId);
    if (oldParent?.children) {
      oldParent.children = oldParent.children.filter(child => child.id !== nodeId);
      newNodes.set(node.parentId, oldParent);
    }
  }

  const newParent = newNodes.get(newParentId);
  if (newParent) {
    if (!newParent.children) {
      newParent.children = [];
    }

    const updatedNode = { ...node, parentId: newParentId, level: newParent.level + 1 };

    if (index !== undefined && index >= 0 && index <= newParent.children.length) {
      newParent.children.splice(index, 0, updatedNode);
    } else {
      newParent.children.push(updatedNode);
    }

    newNodes.set(newParentId, newParent);
    newNodes.set(nodeId, updatedNode);
  }

  return newNodes;
};


export const setNodeLoading = (
  nodes: Map<string, TreeNode>,
  nodeId: string,
  isLoading: boolean
): Map<string, TreeNode> => {
  const newNodes = new Map(nodes);
  const node = newNodes.get(nodeId);

  if (node) {
    newNodes.set(nodeId, { ...node, isLoading });
  }

  return newNodes;
};


export const buildTreeFromNodes = (
  nodes: Map<string, TreeNode>,
  rootNodeIds: string[]
): TreeNode[] => {
  const buildNode = (nodeId: string): TreeNode | null => {
    const node = nodes.get(nodeId);
    if (!node) return null;

    const children = node.children?.map(child => buildNode(child.id)).filter(Boolean) as TreeNode[];
    return { ...node, children };
  };

  return rootNodeIds.map(buildNode).filter(Boolean) as TreeNode[];
};
