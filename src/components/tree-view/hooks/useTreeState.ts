import { useState, useCallback } from 'react';
import type { TreeNode, TreeState, TreeNodeActions } from '../types';
import {
  addNodeToParent,
  removeNodeAndChildren,
  updateNodeName,
  toggleNodeExpansion,
  moveNode,
  setNodeLoading,
} from '../utils/treeOperations';

export const useTreeState = (initialNodes: TreeNode[] = []): TreeState & TreeNodeActions => {
  const convertToMap = (nodes: TreeNode[]): { nodes: Map<string, TreeNode>; rootNodes: string[] } => {
    const nodesMap = new Map<string, TreeNode>();
    const rootIds: string[] = [];

    const processNode = (node: TreeNode) => {
      nodesMap.set(node.id, node);
      if (!node.parentId) {
        rootIds.push(node.id);
      }
      node.children?.forEach(processNode);
    };

    nodes.forEach(processNode);
    return { nodes: nodesMap, rootNodes: rootIds };
  };

  const [{ nodes, rootNodes }, setState] = useState(() =>
    convertToMap(initialNodes)
  );

  const toggleExpand = useCallback((nodeId: string) => {
    setState(prevState => ({
      ...prevState,
      nodes: toggleNodeExpansion(prevState.nodes, nodeId),
    }));
  }, []);

  const addNode = useCallback((parentId: string, name: string) => {
    setState(prevState => ({
      ...prevState,
      nodes: addNodeToParent(prevState.nodes, parentId, name),
    }));
  }, []);

  const removeNode = useCallback((nodeId: string) => {
    setState(prevState => {
      const result = removeNodeAndChildren(prevState.nodes, nodeId, prevState.rootNodes);
      return result;
    });
  }, []);

  const updateNodeNameAction = useCallback((nodeId: string, name: string) => {
    setState(prevState => ({
      ...prevState,
      nodes: updateNodeName(prevState.nodes, nodeId, name),
    }));
  }, []);

  const moveNodeAction = useCallback((nodeId: string, newParentId: string, index?: number) => {
    setState(prevState => ({
      ...prevState,
      nodes: moveNode(prevState.nodes, nodeId, newParentId, index),
    }));
  }, []);

  const loadChildren = useCallback(async (nodeId: string) => {
    setState(prevState => ({
      ...prevState,
      nodes: setNodeLoading(prevState.nodes, nodeId, true),
    }));

    try {
      await new Promise(resolve => setTimeout(resolve, 800));

      
      const mockChildren = [
        { name: 'Child Node 1', level: 0 },
        { name: 'Child Node 2', level: 0 },
        { name: 'Child Node 3', level: 0 },
      ];

      setState(prevState => {
        let newNodes = setNodeLoading(prevState.nodes, nodeId, false);

        mockChildren.forEach(child => {
          const node = prevState.nodes.get(nodeId);
          if (node) {
            child.level = node.level + 1;
            newNodes = addNodeToParent(newNodes, nodeId, child.name);
          }
        });

        return {
          ...prevState,
          nodes: newNodes,
        };
      });
    } catch (error) {
      setState(prevState => ({
        ...prevState,
        nodes: setNodeLoading(prevState.nodes, nodeId, false),
      }));
    }
  }, []);

  return {
    nodes,
    rootNodes,
    toggleExpand,
    addNode,
    removeNode,
    updateNodeName: updateNodeNameAction,
    moveNode: moveNodeAction,
    loadChildren,
  };
};
