import React from 'react';
import { TreeNode } from './TreeNode';
import { useTreeState } from './hooks/useTreeState';
import type { TreeNode as TreeNodeType } from './types';

interface TreeViewProps {
  data?: TreeNodeType[];
  className?: string;
}

export const TreeView: React.FC<TreeViewProps> = ({
  data = [],
  className = '',
}) => {
  const treeState = useTreeState(data);

  const renderNode = (nodeId: string) => {
    const node = treeState.nodes.get(nodeId);
    if (!node) return null;

    return (
      <TreeNode
        key={node.id}
        node={node}
        treeState={treeState}
      />
    );
  };

  return (
    <div className={`tree-view ${className}`}>
      <div className="tree-container">
        {treeState.rootNodes.map(renderNode)}
      </div>
    </div>
  );
};
