import React, { useState } from 'react';
import type { TreeNode as TreeNodeType, TreeState } from './types';
import { TreeNodeItem } from './TreeNodeItem';
import { useDragAndDrop } from './hooks/useDragAndDrop';

interface TreeNodeProps {
  node: TreeNodeType;
  treeState: TreeState & {
    toggleExpand: (nodeId: string) => void;
    addNode: (parentId: string, name: string) => void;
    removeNode: (nodeId: string) => void;
    updateNodeName: (nodeId: string, name: string) => void;
    moveNode: (nodeId: string, newParentId: string, index?: number) => void;
    loadChildren: (nodeId: string) => Promise<void>;
  };
}

export const TreeNode: React.FC<TreeNodeProps> = ({ node, treeState }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(node.name);

  const dragAndDrop = useDragAndDrop();

  const handleToggleExpand = async () => {
    if (!node.isExpanded && node.children && node.children.length === 0) {
      // Load children if not loaded yet
      await treeState.loadChildren(node.id);
    }
    treeState.toggleExpand(node.id);
  };

  const handleAddChild = () => {
    const childName = prompt('Enter child node name:');
    if (childName && childName.trim()) {
      treeState.addNode(node.id, childName.trim());
    }
  };

  const handleRemove = () => {
    if (window.confirm(`Are you sure you want to delete "${node.name}" and all its children?`)) {
      treeState.removeNode(node.id);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditValue(node.name);
  };

  const handleEditSubmit = () => {
    if (editValue.trim() && editValue.trim() !== node.name) {
      treeState.updateNodeName(node.id, editValue.trim());
    }
    setIsEditing(false);
  };

  const handleEditCancel = () => {
    setEditValue(node.name);
    setIsEditing(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleEditSubmit();
    } else if (e.key === 'Escape') {
      handleEditCancel();
    }
  };

  const handleDragStart = (e: React.DragEvent) => {
    dragAndDrop.handleDragStart(e, node.id, node.parentId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    dragAndDrop.handleDragOver(e, node.id);
  };

  const handleDragLeave = () => {
    dragAndDrop.handleDragLeave();
  };

  const handleDrop = (e: React.DragEvent) => {
    dragAndDrop.handleDrop(e, node.id, treeState.moveNode);
  };

  const hasChildren = Boolean(node.children && node.children.length > 0);
  const isExpanded = node.isExpanded ?? false;
  const isLoading = node.isLoading ?? false;

  return (
    <div className="tree-node">
      <TreeNodeItem
        node={node}
        isEditing={isEditing}
        editValue={editValue}
        onEditValueChange={setEditValue}
        onEditSubmit={handleEditSubmit}
        onKeyPress={handleKeyPress}
        onToggleExpand={handleToggleExpand}
        onAddChild={handleAddChild}
        onRemove={handleRemove}
        onEdit={handleEdit}
        hasChildren={hasChildren}
        isExpanded={isExpanded}
        isLoading={isLoading}
        isDragOver={dragAndDrop.isDragOver(node.id)}
        isDragged={dragAndDrop.isDraggedNode(node.id)}
        onDragStart={handleDragStart}
        onDragEnd={dragAndDrop.handleDragEnd}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      />

      {isExpanded && hasChildren && (
        <div className="tree-node-children">
          {node.children!.map((child) => (
            <TreeNode key={child.id} node={child} treeState={treeState} />
          ))}
        </div>
      )}
    </div>
  );
};
