import { useState, useCallback } from 'react';

interface LazyLoadingState {
  loadingNodes: Set<string>;
  loadedNodes: Set<string>;
}

export const useLazyLoading = () => {
  const [state, setState] = useState<LazyLoadingState>({
    loadingNodes: new Set(),
    loadedNodes: new Set(),
  });

  const startLoading = useCallback((nodeId: string) => {
    setState(prev => ({
      ...prev,
      loadingNodes: new Set([...prev.loadingNodes, nodeId]),
    }));
  }, []);

  const finishLoading = useCallback((nodeId: string) => {
    setState(prev => {
      const newLoadingNodes = new Set(prev.loadingNodes);
      const newLoadedNodes = new Set(prev.loadedNodes);

      newLoadingNodes.delete(nodeId);
      newLoadedNodes.add(nodeId);

      return {
        loadingNodes: newLoadingNodes,
        loadedNodes: newLoadedNodes,
      };
    });
  }, []);

  const isLoading = useCallback((nodeId: string) => {
    return state.loadingNodes.has(nodeId);
  }, [state.loadingNodes]);

  const isLoaded = useCallback((nodeId: string) => {
    return state.loadedNodes.has(nodeId);
  }, [state.loadedNodes]);

  return {
    isLoading,
    isLoaded,
    startLoading,
    finishLoading,
  };
};
