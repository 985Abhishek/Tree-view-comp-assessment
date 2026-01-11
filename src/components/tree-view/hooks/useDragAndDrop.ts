import { useState, useCallback, useRef } from 'react';
import type { DragDropData } from '../types';

interface DragState {
  draggedNode: DragDropData | null;
  dragOverNode: string | null;
}

export const useDragAndDrop = () => {
  const [dragState, setDragState] = useState<DragState>({
    draggedNode: null,
    dragOverNode: null,
  });

  const draggedElementRef = useRef<HTMLElement | null>(null);

  const handleDragStart = useCallback((e: React.DragEvent, nodeId: string, parentId?: string, index: number = 0) => {
    const dragData: DragDropData = {
      nodeId,
      parentId,
      index,
    };

    e.dataTransfer.setData('application/json', JSON.stringify(dragData));
    e.dataTransfer.effectAllowed = 'move';

    setDragState({
      draggedNode: dragData,
      dragOverNode: null,
    });

    // Add visual feedback
    draggedElementRef.current = e.currentTarget as HTMLElement;
    if (draggedElementRef.current) {
      draggedElementRef.current.style.opacity = '0.5';
    }
  }, []);

  const handleDragEnd = useCallback(() => {
    setDragState({
      draggedNode: null,
      dragOverNode: null,
    });

    // Reset visual feedback
    if (draggedElementRef.current) {
      draggedElementRef.current.style.opacity = '1';
      draggedElementRef.current = null;
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent, nodeId: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';

    setDragState(prev => ({
      ...prev,
      dragOverNode: nodeId,
    }));
  }, []);

  const handleDragLeave = useCallback(() => {
    setDragState(prev => ({
      ...prev,
      dragOverNode: null,
    }));
  }, []);

  const handleDrop = useCallback((
    e: React.DragEvent,
    targetNodeId: string,
    onMoveNode: (nodeId: string, newParentId: string, index?: number) => void
  ) => {
    e.preventDefault();

    try {
      const dragData: DragDropData = JSON.parse(e.dataTransfer.getData('application/json'));

      // Prevent dropping on itself or its children
      if (dragData.nodeId === targetNodeId) {
        return;
      }

      // Move the node
      onMoveNode(dragData.nodeId, targetNodeId);

      setDragState({
        draggedNode: null,
        dragOverNode: null,
      });
    } catch (error) {
      console.error('Error parsing drag data:', error);
    }
  }, []);

  const isDragging = dragState.draggedNode !== null;
  const isDragOver = (nodeId: string) => dragState.dragOverNode === nodeId;
  const isDraggedNode = (nodeId: string) => dragState.draggedNode?.nodeId === nodeId;

  return {
    isDragging,
    isDragOver,
    isDraggedNode,
    handleDragStart,
    handleDragEnd,
    handleDragOver,
    handleDragLeave,
    handleDrop,
  };
};
