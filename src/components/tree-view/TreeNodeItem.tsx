import React, { useRef, useEffect } from 'react';
import type { TreeNode as TreeNodeType } from './types';
import { Button } from '../common/Button';
import { Input } from '../common/Input';

interface TreeNodeItemProps {
  node: TreeNodeType;
  isEditing: boolean;
  editValue: string;
  onEditValueChange: (value: string) => void;
  onEditSubmit: () => void;
  onKeyPress: (e: React.KeyboardEvent) => void;
  onToggleExpand: () => void;
  onAddChild: () => void;
  onRemove: () => void;
  onEdit: () => void;
  hasChildren: boolean;
  isExpanded: boolean;
  isLoading: boolean;
  isDragOver: boolean;
  isDragged: boolean;
  onDragStart: (e: React.DragEvent) => void;
  onDragEnd: () => void;
  onDragOver: (e: React.DragEvent) => void;
  onDragLeave: () => void;
  onDrop: (e: React.DragEvent) => void;
}

export const TreeNodeItem: React.FC<TreeNodeItemProps> = ({
  node,
  isEditing,
  editValue,
  onEditValueChange,
  onEditSubmit,
  onKeyPress,
  onToggleExpand,
  onAddChild,
  onRemove,
  onEdit,
  hasChildren,
  isExpanded,
  isLoading,
  isDragOver,
  isDragged,
  onDragStart,
  onDragEnd,
  onDragOver,
  onDragLeave,
  onDrop,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const getIndentStyle = () => ({
    paddingLeft: `${node.level * 20}px`,
  });

  const nodeClasses = `
    tree-node-item group
    flex items-center gap-2 py-1 px-2 rounded-md transition-all duration-200
    hover:bg-gray-100
    ${isDragOver ? 'bg-blue-50 border border-blue-200' : ''}
    ${isDragged ? 'opacity-50' : ''}
    ${isEditing ? 'bg-yellow-50' : ''}
  `.trim();

  return (
    <div
      className={nodeClasses}
      style={getIndentStyle()}
      draggable={!isEditing}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <div className="flex-shrink-0 w-4 h-4 flex items-center justify-center">
        {hasChildren || isLoading ? (
          <button
            onClick={onToggleExpand}
            className="expand-btn relative w-4 h-4 flex items-center justify-center rounded transition-colors"
            disabled={isLoading}
            title={isExpanded ? 'Collapse' : 'Expand'}
          >
            {isLoading ? (
              <div className="w-3 h-3 border border-gray-300 border-t-gray-600 rounded-full animate-spin"></div>
            ) : (
              <svg
                className={`w-3 h-3 transition-transform duration-200 text-white ${isExpanded ? 'rotate-90' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            )}
            <span className="expand-label">{isExpanded ? 'Collapse' : 'Expand'}</span>
          </button>
        ) : (
          <div className="w-4 h-4" />
        )}
      </div>

      <div className="flex-shrink-0 w-4 h-4 flex items-center justify-center text-gray-500">
        {hasChildren ? (
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5a2 2 0 012-2h2a2 2 0 012 2v2H8V5z" />
          </svg>
        ) : (
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        )}
      </div>

      <div className="flex-1 min-w-0">
        {isEditing ? (
          <Input
            ref={inputRef}
            value={editValue}
            onChange={(e) => onEditValueChange(e.target.value)}
            onKeyDown={onKeyPress}
            className="h-7 text-sm"
            onBlur={onEditSubmit}
          />
        ) : (
          <span
            className="block truncate cursor-pointer text-gray-900 hover:text-blue-600 transition-colors"
            onDoubleClick={onEdit}
            title={node.name}
          >
            {node.name}
          </span>
        )}
      </div>

      {!isEditing && (
        <div className="tree-node-actions flex items-center gap-1 opacity-0 transition-opacity">
          <Button
            size="sm"
            variant="secondary"
            onClick={onAddChild}
            title="Add child node"
            aria-label="Add child node"
            className="w-6 h-6 p-0 flex items-center justify-center rounded-full bg-black text-green-400 border border-green-400 hover:text-green-300"
          >
            <svg
              className="w-3 h-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </Button>

          <Button
            size="sm"
            variant="secondary"
            onClick={onEdit}
            title="Edit node name"
            aria-label="Edit node name"
            className="w-6 h-6 p-0 flex items-center justify-center rounded-full bg-black text-blue-400 border border-blue-400 hover:text-blue-300"
          >
            <svg
              className="w-3 h-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </Button>

          <Button
            size="sm"
            variant="danger"
            onClick={onRemove}
            title="Delete node"
            aria-label="Delete node"
            className="w-6 h-6 p-0 flex items-center justify-center rounded-full bg-black text-red-400 border border-red-400 hover:text-red-300"
          >
            <svg
              className="w-3 h-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </Button>
        </div>
      )}
    </div>
  );
};
